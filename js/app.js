import { getLessonById } from './curriculum/index.js';
import { ENGLISH_VOCAB } from './data/vocab.js';
import {
  createInitialState,
  exportStateJson,
  loadState,
  parseImportedState,
  recordStudySession,
  saveState
} from './core/storage.js';
import { getDueReviewQuestions, updateQuestionSRS } from './core/srs.js';
import { normalizeEnglishText, speech } from './core/speech.js';
import {
  renderBottomNav,
  renderLearnView,
  renderLessonOverlay,
  renderPhrasebookView,
  renderProgressView,
  renderReviewView,
  renderTopBar,
  renderVocabView
} from './ui/views.js';

const appState = {
  data: loadState(),
  activeTab: 'learn',
  selectedStage: 1,
  vocabFilter: { level: 'all', status: 'all', query: '' },
  phraseFilter: { category: 'all', query: '' },
  session: null,
  deferredPrompt: null
};

const topBarEl = document.getElementById('top-bar');
const mainEl = document.getElementById('main-content');
const navEl = document.getElementById('bottom-nav');
const overlayEl = document.getElementById('lesson-overlay');
const toastEl = document.getElementById('toast');

let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add('hidden'), 2600);
}

function syncTheme() {
  document.body.classList.toggle('dark', Boolean(appState.data.settings.darkMode));
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function prepareTileBankForQuestion(q) {
  if (!q || q.type !== 'tile_order') return [];
  const combined = [...q.answer, ...(q.distractors || [])];
  return shuffleArray(combined);
}

function resetQuestionInputs(session) {
  const q = session.queue[session.index];
  session.selectedOption = null;
  session.selectedTileIndices = [];
  session.currentTileBank = prepareTileBankForQuestion(q);
  session.typedText = '';
  session.checked = false;
  session.isCorrect = false;
  session.selfSpoke = false;
  session.micPassed = false;
  session.listeningMic = false;
  session.heardTranscript = '';
}

function startLesson(lessonId) {
  const lesson = getLessonById(lessonId);
  if (!lesson) return;
  const hasGuide = Boolean(lesson.guide);
  const session = {
    lesson,
    isReview: false,
    mode: hasGuide ? 'guide' : 'quiz',
    queue: [...lesson.questions],
    totalInitial: lesson.questions.length,
    index: 0,
    firstTryCorrect: 0,
    attemptedInitial: new Set(),
    earnedXp: 0,
    showMidGuide: false
  };
  resetQuestionInputs(session);
  appState.session = session;
  render();
}

function getCombinedVocab() {
  const customList = (appState.data.customVocab || []).map((v) => ({ ...v, level: 'custom', isCustom: true }));
  return [...ENGLISH_VOCAB, ...customList];
}

function getFilteredVocab() {
  const { level = 'all', status = 'all', query = '' } = appState.vocabFilter;
  const q = query.trim().toLowerCase();
  const masteredSet = new Set(appState.data.vocabMastered || []);
  return getCombinedVocab().filter((v) => {
    if (level === 'custom' && !v.isCustom) return false;
    if (level !== 'all' && level !== 'custom' && v.level !== level) return false;
    if (status === 'unmastered' && masteredSet.has(v.id)) return false;
    if (status === 'mastered' && !masteredSet.has(v.id)) return false;
    if (!q) return true;
    return (
      v.word.toLowerCase().includes(q) ||
      (v.pron || '').toLowerCase().includes(q) ||
      v.meaning.toLowerCase().includes(q)
    );
  });
}

function startFlashcards() {
  const list = getFilteredVocab();
  if (!list.length) return;
  const masteredSet = new Set(appState.data.vocabMastered || []);
  const ordered = [
    ...shuffleArray(list.filter((v) => !masteredSet.has(v.id))),
    ...shuffleArray(list.filter((v) => masteredSet.has(v.id)))
  ];
  appState.session = {
    mode: 'flashcard',
    cards: ordered,
    index: 0,
    flipped: false,
    masteredThisRun: 0
  };
  render();
  speech.speak(ordered[0].word, appState.data.settings.speechRate);
}

function startVocabQuiz() {
  const all = getCombinedVocab();
  if (all.length < 4) return;
  const pool = getFilteredVocab();
  const source = pool.length >= 4 ? pool : all;
  const picked = shuffleArray(source).slice(0, 8);

  const questions = picked.map((v, idx) => {
    const distractors = shuffleArray(all.filter((o) => o.id !== v.id && o.meaning !== v.meaning))
      .slice(0, 3)
      .map((o) => o.meaning);
    const options = shuffleArray([v.meaning, ...distractors]);
    return {
      id: `vq-${v.id}-${idx}`,
      type: 'choice',
      grammarTag: '단어 퀴즈',
      prompt: '다음 영어 단어/표현의 알맞은 뜻은?',
      stem: v.word,
      audioText: v.word,
      pronunciation: v.pron || '',
      options,
      answerIndex: options.indexOf(v.meaning),
      explanation: `${v.word}: ${v.meaning}${v.example ? ` — 예: ${v.example}` : ''}`,
      isEphemeralVocab: true
    };
  });

  const session = {
    lesson: {
      id: 'vocab-quiz',
      title: '단어장 스피드 퀴즈',
      xp: questions.length * 3
    },
    isReview: true,
    mode: 'quiz',
    queue: questions,
    totalInitial: questions.length,
    index: 0,
    firstTryCorrect: 0,
    attemptedInitial: new Set(),
    earnedXp: 0,
    showMidGuide: false
  };
  resetQuestionInputs(session);
  appState.session = session;
  render();
}

function startReviewSession() {
  const due = getDueReviewQuestions(appState.data.questionStats).slice(0, 10);
  if (!due.length) return;
  const questions = due.map((item) => item.question);
  const session = {
    lesson: {
      id: 'srs-review',
      title: '오늘의 간격 반복(SRS) 복습',
      xp: questions.length * 4
    },
    isReview: true,
    mode: 'quiz',
    queue: questions,
    totalInitial: questions.length,
    index: 0,
    firstTryCorrect: 0,
    attemptedInitial: new Set(),
    earnedXp: 0,
    showMidGuide: false
  };
  resetQuestionInputs(session);
  appState.session = session;
  render();

  const first = session.queue[0];
  if (first?.type === 'listening' && first.audioText) {
    speech.speak(first.audioText, appState.data.settings.speechRate);
  }
}

function checkCurrentAnswer() {
  const s = appState.session;
  if (!s || s.checked) return;
  const q = s.queue[s.index];

  let correct = false;
  if (q.type === 'choice' || q.type === 'listening') {
    correct = s.selectedOption === q.answerIndex;
  } else if (q.type === 'tile_order') {
    const built = (s.selectedTileIndices || []).map((idx) => s.currentTileBank[idx]);
    correct = built.join(' ') === q.answer.join(' ');
  } else if (q.type === 'type_input') {
    const userNorm = normalizeEnglishText(s.typedText);
    correct = q.acceptedAnswers.some((ans) => normalizeEnglishText(ans) === userNorm);
  } else if (q.type === 'speaking') {
    correct = Boolean(s.micPassed || s.selfSpoke);
  }

  s.checked = true;
  s.isCorrect = correct;

  if (s.index < s.totalInitial && !s.attemptedInitial.has(q.id)) {
    s.attemptedInitial.add(q.id);
    if (correct) s.firstTryCorrect += 1;
  }

  if (!q.isEphemeralVocab) {
    appState.data.questionStats = updateQuestionSRS(appState.data.questionStats, q.id, correct);
  }

  if (correct) {
    speech.playTone('correct', appState.data.settings.soundEffects);
  } else {
    speech.playTone('wrong', appState.data.settings.soundEffects);
    // Re-queue missed question at end of session so user masters it!
    s.queue.push(q);
    if (!appState.data.settings.unlimitedHearts) {
      appState.data.hearts = Math.max(0, appState.data.hearts - 1);
      if (appState.data.hearts === 0) {
        s.mode = 'out_of_hearts';
      }
    }
  }

  saveState(appState.data);
  render();
}

function advanceQuestion() {
  const s = appState.session;
  if (!s) return;
  if (s.index + 1 >= s.queue.length) {
    const acc = s.totalInitial > 0 ? s.firstTryCorrect / s.totalInitial : 1;
    const xpEarned = Math.max(10, Math.round(s.lesson.xp * (0.6 + 0.4 * acc)));
    s.earnedXp = xpEarned;

    appState.data = recordStudySession(appState.data, xpEarned);
    if (!s.isReview) {
      const prev = appState.data.completedLessons[s.lesson.id];
      appState.data.completedLessons[s.lesson.id] = {
        completedAt: new Date().toISOString(),
        bestAccuracy: prev ? Math.max(prev.bestAccuracy, acc) : acc,
        attempts: (prev?.attempts || 0) + 1
      };
    }
    saveState(appState.data);
    speech.playTone('complete', appState.data.settings.soundEffects);
    s.mode = 'summary';
    render();
    return;
  }

  s.index += 1;
  resetQuestionInputs(s);
  render();

  const nextQ = s.queue[s.index];
  if (nextQ?.type === 'listening' && nextQ.audioText) {
    speech.speak(nextQ.audioText, appState.data.settings.speechRate);
  }
}

function render() {
  syncTheme();
  const dueCount = getDueReviewQuestions(appState.data.questionStats).length;

  topBarEl.innerHTML = renderTopBar(appState.data, Boolean(appState.deferredPrompt));
  navEl.innerHTML = renderBottomNav(appState.activeTab, dueCount);

  if (appState.activeTab === 'learn') {
    mainEl.innerHTML = renderLearnView(appState.data, appState.selectedStage);
  } else if (appState.activeTab === 'vocab') {
    mainEl.innerHTML = renderVocabView(appState.data, appState.vocabFilter);
  } else if (appState.activeTab === 'review') {
    mainEl.innerHTML = renderReviewView(appState.data);
  } else if (appState.activeTab === 'phrasebook') {
    mainEl.innerHTML = renderPhrasebookView(appState.data, appState.phraseFilter);
  } else if (appState.activeTab === 'progress') {
    mainEl.innerHTML = renderProgressView(appState.data);
  }

  if (appState.session) {
    overlayEl.classList.remove('hidden');
    overlayEl.innerHTML = renderLessonOverlay(appState.session, appState.data);
    const input = document.getElementById('quiz-text-input');
    if (input && !appState.session.checked) {
      input.focus();
    }
  } else {
    overlayEl.classList.add('hidden');
    overlayEl.innerHTML = '';
  }
}

// Global click delegation
document.addEventListener('click', (e) => {
  const target = e.target.closest('[data-action]');
  if (!target) return;
  const action = target.dataset.action;

  if (action === 'go-tab') {
    appState.activeTab = target.dataset.tab;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else if (action === 'select-stage') {
    appState.selectedStage = Number(target.dataset.stage);
    render();
  } else if (action === 'start-lesson') {
    startLesson(target.dataset.lessonId);
  } else if (action === 'start-review') {
    startReviewSession();
  } else if (action === 'start-flashcards') {
    startFlashcards();
  } else if (action === 'start-vocab-quiz') {
    startVocabQuiz();
  } else if (action === 'flip-flashcard') {
    if (appState.session?.mode === 'flashcard') {
      appState.session.flipped = !appState.session.flipped;
      render();
    }
  } else if (action === 'flashcard-answer') {
    const s = appState.session;
    if (!s || s.mode !== 'flashcard') return;
    const card = s.cards[s.index];
    const mastered = target.dataset.mastered === 'true';
    const list = new Set(appState.data.vocabMastered || []);
    if (mastered) {
      list.add(card.id);
      s.masteredThisRun += 1;
      speech.playTone('correct', appState.data.settings.soundEffects);
    } else {
      list.delete(card.id);
    }
    appState.data.vocabMastered = [...list];
    saveState(appState.data);

    if (s.index + 1 >= s.cards.length) {
      const xpEarned = Math.max(10, s.masteredThisRun * 2 + 5);
      appState.data = recordStudySession(appState.data, xpEarned);
      saveState(appState.data);
      speech.playTone('complete', appState.data.settings.soundEffects);
      appState.session = {
        mode: 'summary',
        isReview: true,
        lesson: { title: `플래시카드 ${s.cards.length}개 학습` },
        totalInitial: s.cards.length,
        firstTryCorrect: s.masteredThisRun,
        earnedXp: xpEarned
      };
      render();
    } else {
      s.index += 1;
      s.flipped = false;
      render();
      speech.speak(s.cards[s.index].word, appState.data.settings.speechRate);
    }
  } else if (action === 'filter-vocab-level') {
    appState.vocabFilter.level = target.dataset.level;
    render();
  } else if (action === 'filter-vocab-status') {
    appState.vocabFilter.status = target.dataset.status;
    render();
  } else if (action === 'toggle-vocab-mastered') {
    const id = target.dataset.id;
    const list = appState.data.vocabMastered || [];
    const idx = list.indexOf(id);
    if (idx >= 0) list.splice(idx, 1);
    else list.push(id);
    appState.data.vocabMastered = list;
    saveState(appState.data);
    render();
  } else if (action === 'delete-custom-vocab') {
    const id = target.dataset.id;
    appState.data.customVocab = (appState.data.customVocab || []).filter((v) => v.id !== id);
    appState.data.vocabMastered = (appState.data.vocabMastered || []).filter((mid) => mid !== id);
    saveState(appState.data);
    showToast('단어를 삭제했습니다.');
    render();
  } else if (action === 'close-lesson' || action === 'finish-lesson') {
    appState.session = null;
    render();
  } else if (action === 'begin-quiz') {
    if (appState.session) {
      appState.session.mode = 'quiz';
      render();
      const first = appState.session.queue[0];
      if (first?.type === 'listening' && first.audioText) {
        speech.speak(first.audioText, appState.data.settings.speechRate);
      }
    }
  } else if (action === 'toggle-mid-guide') {
    if (appState.session) {
      appState.session.showMidGuide = !appState.session.showMidGuide;
      render();
    }
  } else if (action === 'speak') {
    const rate = Number(target.dataset.rate || 1) * (appState.data.settings.speechRate || 1);
    const ok = speech.speak(target.dataset.text, Math.max(0.55, Math.min(1.2, rate)));
    if (!ok) showToast('이 기기에서는 음성 합성을 사용할 수 없습니다.');
  } else if (action === 'select-option') {
    if (appState.session && !appState.session.checked) {
      appState.session.selectedOption = Number(target.dataset.index);
      render();
    }
  } else if (action === 'pick-tile') {
    if (appState.session && !appState.session.checked) {
      const idx = Number(target.dataset.index);
      if (!appState.session.selectedTileIndices.includes(idx)) {
        appState.session.selectedTileIndices.push(idx);
        render();
      }
    }
  } else if (action === 'remove-tile') {
    if (appState.session && !appState.session.checked) {
      const pos = Number(target.dataset.pos);
      appState.session.selectedTileIndices.splice(pos, 1);
      render();
    }
  } else if (action === 'self-spoke') {
    if (appState.session && !appState.session.checked) {
      appState.session.selfSpoke = !appState.session.selfSpoke;
      render();
    }
  } else if (action === 'start-mic') {
    const s = appState.session;
    if (!s || s.checked) return;
    const q = s.queue[s.index];
    s.listeningMic = true;
    render();
    speech.listenOnce({
      onResult: (transcripts) => {
        s.listeningMic = false;
        s.heardTranscript = transcripts[0] || '';
        const targetNorm = normalizeEnglishText(q.targetPhrase || q.stem);
        const targetWords = targetNorm.split(' ');
        const matched = transcripts.some((t) => {
          const norm = normalizeEnglishText(t);
          if (norm === targetNorm) return true;
          const hits = targetWords.filter((w) => norm.includes(w)).length;
          return hits >= Math.ceil(targetWords.length * 0.65);
        });
        s.micPassed = matched;
        if (matched) {
          s.selfSpoke = true;
          checkCurrentAnswer();
        } else {
          showToast('조금 다르게 인식되었어요. 다시 말하거나 자가 체크를 눌러주세요.');
          render();
        }
      },
      onError: (err) => {
        s.listeningMic = false;
        showToast(`마이크 안내: ${err}`);
        render();
      },
      onEnd: () => {
        if (s.listeningMic) {
          s.listeningMic = false;
          render();
        }
      }
    });
  } else if (action === 'check-answer') {
    checkCurrentAnswer();
  } else if (action === 'next-question') {
    advanceQuestion();
  } else if (action === 'enable-unlimited-and-continue') {
    appState.data.settings.unlimitedHearts = true;
    appState.data.hearts = appState.data.maxHearts;
    saveState(appState.data);
    if (appState.session) {
      appState.session.mode = 'quiz';
      advanceQuestion();
    }
  } else if (action === 'filter-phrase-cat') {
    appState.phraseFilter.category = target.dataset.cat;
    render();
  } else if (action === 'toggle-fav') {
    const id = target.dataset.id;
    const list = appState.data.favoritePhrases || [];
    const idx = list.indexOf(id);
    if (idx >= 0) list.splice(idx, 1);
    else list.push(id);
    appState.data.favoritePhrases = list;
    saveState(appState.data);
    render();
  } else if (action === 'delete-custom-phrase') {
    const id = target.dataset.id;
    appState.data.customPhrases = (appState.data.customPhrases || []).filter((p) => p.id !== id);
    saveState(appState.data);
    showToast('표현을 삭제했습니다.');
    render();
  } else if (action === 'export-data') {
    const json = exportStateJson(appState.data);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `stepup-english-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('학습 기록 백업 파일을 저장했습니다!');
  } else if (action === 'reset-data') {
    if (window.confirm('정말 모든 학습 기록과 오답 노트를 초기화할까요?')) {
      appState.data = createInitialState();
      saveState(appState.data);
      showToast('학습 기록을 초기화했습니다.');
      render();
    }
  } else if (action === 'install-pwa' && appState.deferredPrompt) {
    appState.deferredPrompt.prompt();
    appState.deferredPrompt.userChoice.finally(() => {
      appState.deferredPrompt = null;
      render();
    });
  }
});

// Input & Change listeners
document.addEventListener('input', (e) => {
  if (e.target.id === 'quiz-text-input' && appState.session) {
    appState.session.typedText = e.target.value;
    const checkBtn = overlayEl.querySelector('[data-action="check-answer"]');
    if (checkBtn) checkBtn.disabled = !e.target.value.trim();
  } else if (e.target.id === 'phrase-search') {
    appState.phraseFilter.query = e.target.value;
    const caretPos = e.target.selectionStart;
    render();
    const restored = document.getElementById('phrase-search');
    if (restored) {
      restored.focus();
      restored.setSelectionRange(caretPos, caretPos);
    }
  } else if (e.target.id === 'vocab-search') {
    appState.vocabFilter.query = e.target.value;
    const caretPos = e.target.selectionStart;
    render();
    const restored = document.getElementById('vocab-search');
    if (restored) {
      restored.focus();
      restored.setSelectionRange(caretPos, caretPos);
    }
  }
});

document.addEventListener('change', (e) => {
  const setting = e.target.dataset.setting;
  if (setting) {
    appState.data.settings[setting] = e.target.checked;
    if (setting === 'unlimitedHearts' && e.target.checked) {
      appState.data.hearts = appState.data.maxHearts;
    }
    saveState(appState.data);
    render();
    return;
  }

  if (e.target.id === 'trip-date-input') {
    appState.data.vancouverTripDate = e.target.value;
    saveState(appState.data);
    showToast('밴쿠버 출발일을 업데이트했습니다!');
    render();
  } else if (e.target.id === 'daily-goal-select') {
    appState.data.dailyGoal = Number(e.target.value);
    saveState(appState.data);
    showToast('하루 학습 목표를 변경했습니다!');
    render();
  } else if (e.target.id === 'import-file-input' && e.target.files?.[0]) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        appState.data = parseImportedState(String(reader.result));
        saveState(appState.data);
        showToast('백업 파일을 성공적으로 불러왔습니다!');
        render();
      } catch (err) {
        showToast(err.message || '백업 파일을 읽지 못했습니다.');
      }
    };
    reader.readAsText(e.target.files[0]);
  }
});

document.addEventListener('submit', (e) => {
  if (e.target.id === 'custom-phrase-form') {
    e.preventDefault();
    const fd = new FormData(e.target);
    const en = String(fd.get('en') || '').trim();
    const ko = String(fd.get('ko') || '').trim();
    const pron = String(fd.get('pron') || '').trim();
    const note = String(fd.get('note') || '').trim();
    if (!en || !ko) return;

    appState.data.customPhrases = [
      { id: `custom-${Date.now()}`, en, ko, pron, note },
      ...(appState.data.customPhrases || [])
    ];
    saveState(appState.data);
    appState.phraseFilter.category = 'custom';
    showToast('나만의 표현장에 저장했습니다!');
    render();
  } else if (e.target.id === 'custom-vocab-form') {
    e.preventDefault();
    const fd = new FormData(e.target);
    const word = String(fd.get('word') || '').trim();
    const pron = String(fd.get('pron') || '').trim();
    const meaning = String(fd.get('meaning') || '').trim();
    const example = String(fd.get('example') || '').trim();
    if (!word || !meaning) return;

    appState.data.customVocab = [
      { id: `cv-${Date.now()}`, word, pron, pos: '내 단어', meaning, example, exampleKo: '' },
      ...(appState.data.customVocab || [])
    ];
    saveState(appState.data);
    appState.vocabFilter.level = 'custom';
    showToast('단어장에 새 단어를 추가했습니다!');
    render();
  }
});

// Keyboard shortcuts for desktop comfort (Enter to submit/next, 1-4 for options)
document.addEventListener('keydown', (e) => {
  const s = appState.session;
  if (!s || s.mode !== 'quiz') return;
  const q = s.queue[s.index];

  if (e.key === 'Enter') {
    e.preventDefault();
    if (s.checked) advanceQuestion();
    else checkCurrentAnswer();
  } else if (!s.checked && (q.type === 'choice' || q.type === 'listening') && ['1', '2', '3', '4'].includes(e.key)) {
    const idx = Number(e.key) - 1;
    if (idx < q.options.length) {
      s.selectedOption = idx;
      render();
    }
  }
});

// PWA install prompt & Service Worker registration
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  appState.deferredPrompt = e;
  render();
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

render();
