import { CURRICULUM } from '../curriculum/index.js';
import { PHRASEBOOK_CATEGORIES, VANCOUVER_PHRASES } from '../data/phrasebook.js';
import { ENGLISH_VOCAB, VOCAB_LEVELS } from '../data/vocab.js';
import { getDaysUntilTrip } from '../core/storage.js';
import {
  estimateLevelProgress,
  getDueReviewQuestions,
  getRecommendedNextLesson,
  getVancouverTrackLessons,
  getWeakQuestions
} from '../core/srs.js';
import { speech } from '../core/speech.js';

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderTopBar(state, canInstallPwa) {
  const days = getDaysUntilTrip(state.vancouverTripDate);
  let ddayText = '밴쿠버 D-Day 설정';
  if (days !== null) {
    if (days > 0) ddayText = `🍁 밴쿠버 D-${days}`;
    else if (days === 0) ddayText = '🍁 밴쿠버 출발 D-DAY!';
    else ddayText = `🍁 밴쿠버 +${Math.abs(days)}일`;
  }

  const heartsDisplay = state.settings.unlimitedHearts ? '❤️ ∞' : `❤️ ${state.hearts}`;

  return `
    <div class="top-bar-inner">
      <div class="brand">
        <div class="brand-logo" aria-hidden="true">S</div>
        <span>StepUp English</span>
      </div>
      <div class="stat-pills">
        ${canInstallPwa ? `<button class="pill" data-action="install-pwa">📲 앱 설치</button>` : ''}
        <button class="pill vancouver" data-action="go-tab" data-tab="progress" title="출발일 변경">${escapeHtml(ddayText)}</button>
        <span class="pill streak" title="연속 학습일">🔥 ${state.streak}일</span>
        <span class="pill xp" title="오늘 XP / 목표">⚡ ${state.dailyXp}/${state.dailyGoal} XP</span>
        <span class="pill" title="하트">${heartsDisplay}</span>
      </div>
    </div>
  `;
}

export function renderBottomNav(activeTab, dueCount) {
  const tabs = [
    { id: 'learn', icon: '🗺️', label: '학습' },
    { id: 'vocab', icon: '📇', label: '단어장' },
    { id: 'review', icon: '🔁', label: '복습', badge: dueCount > 0 ? dueCount : 0 },
    { id: 'phrasebook', icon: '🍁', label: '회화집' },
    { id: 'progress', icon: '📊', label: '설정' }
  ];

  return `
    <div class="bottom-nav-inner">
      ${tabs
        .map(
          (t) => `
          <button class="nav-btn ${activeTab === t.id ? 'active' : ''}" data-action="go-tab" data-tab="${t.id}">
            ${t.badge ? `<span class="nav-badge">${t.badge > 99 ? '99+' : t.badge}</span>` : ''}
            <span class="nav-icon">${t.icon}</span>
            <span>${t.label}</span>
          </button>
        `
        )
        .join('')}
    </div>
  `;
}

export function renderLearnView(state, selectedStageNumber) {
  const levelInfo = estimateLevelProgress(state);
  const nextLesson = getRecommendedNextLesson(state);
  const vancouverTrack = getVancouverTrackLessons(state);
  const dailyPct = Math.min(100, Math.round((state.dailyXp / Math.max(1, state.dailyGoal)) * 100));
  const activeStage = CURRICULUM.find((s) => s.number === selectedStageNumber) || CURRICULUM[0];

  return `
    <section class="card hero-card">
      <div class="hero-top">
        <div>
          <span class="hero-badge">🎯 현재 추정 레벨: ${escapeHtml(levelInfo.rankLabel)} (약 ${levelInfo.estimatedToeic}점대)</span>
          <h1 class="hero-title">오늘의 목표: ${state.dailyXp} / ${state.dailyGoal} XP</h1>
          <p class="muted-light" style="margin:0;">
            밴쿠버 필수 생존 레슨 ${vancouverTrack.completedCount}/${vancouverTrack.totalCount} 완료
            · 추천 다음 레슨: <strong>${escapeHtml(nextLesson.title)}</strong>
          </p>
        </div>
      </div>
      <div style="margin-top:12px;">
        <div class="progress-track"><div class="progress-fill" style="width:${dailyPct}%"></div></div>
      </div>
      <div class="hero-actions">
        <button class="btn btn-white" data-action="start-lesson" data-lesson-id="${escapeHtml(nextLesson.id)}">
          ▶ 추천 레슨 바로 시작
        </button>
        ${
          vancouverTrack.nextLesson && vancouverTrack.nextLesson.id !== nextLesson.id
            ? `<button class="btn btn-ghost" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.35);" data-action="start-lesson" data-lesson-id="${escapeHtml(vancouverTrack.nextLesson.id)}">
                🍁 밴쿠버 회화 바로가기
              </button>`
            : ''
        }
      </div>
    </section>

    <section class="stage-tabs" aria-label="단계 선택">
      ${CURRICULUM.map((stage) => {
        const b = levelInfo.stageBreakdown.find((x) => x.stageNumber === stage.number);
        return `
          <button class="stage-tab ${stage.number === activeStage.number ? 'active' : ''}" data-action="select-stage" data-stage="${stage.number}">
            <div class="stage-tab-top">
              <span>${stage.badge} Stage ${stage.number}</span>
              <span>${b?.percent ?? 0}%</span>
            </div>
            <div class="stage-tab-sub">${escapeHtml(stage.toeicBand)}</div>
          </button>
        `;
      }).join('')}
    </section>

    <section class="card" style="padding:14px 16px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
        <div>
          <strong style="font-size:1.05rem;">${activeStage.badge} ${escapeHtml(activeStage.title)}</strong>
          <div style="font-size:0.86rem;color:var(--text-muted);">${escapeHtml(activeStage.subtitle)}</div>
        </div>
        <span class="tag tag-xp">${escapeHtml(activeStage.toeicBand)}</span>
      </div>
    </section>

    ${activeStage.units
      .map((unit) => {
        const completedInUnit = unit.lessons.filter((l) => state.completedLessons?.[l.id]).length;
        return `
          <article class="card unit-card">
            <div class="unit-header">
              <div class="unit-title-wrap">
                <div class="unit-icon">${unit.icon}</div>
                <div>
                  <h2 class="unit-title">${escapeHtml(unit.title)}</h2>
                  <p class="unit-desc">${escapeHtml(unit.description)}</p>
                </div>
              </div>
              <span class="tag tag-xp">${completedInUnit}/${unit.lessons.length} 완료</span>
            </div>
            <div class="lesson-list">
              ${unit.lessons
                .map((lesson, idx) => {
                  const done = state.completedLessons?.[lesson.id];
                  const isRec = nextLesson?.id === lesson.id;
                  const cls = done ? 'completed' : isRec ? 'recommended' : '';
                  const acc = done ? `${Math.round((done.bestAccuracy ?? 1) * 100)}%` : '';
                  return `
                    <button class="lesson-node ${cls}" data-action="start-lesson" data-lesson-id="${escapeHtml(lesson.id)}">
                      <div class="lesson-node-left">
                        <div class="lesson-circle">${done ? '✓' : idx + 1}</div>
                        <div class="lesson-info">
                          <div class="lesson-title">
                            <span>${escapeHtml(lesson.title)}</span>
                            ${lesson.vancouverTag ? `<span class="tag tag-vancouver">🍁 밴쿠버</span>` : ''}
                          </div>
                          <div class="lesson-sub">${escapeHtml(lesson.subtitle)}</div>
                        </div>
                      </div>
                      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;flex-shrink:0;">
                        <span class="tag tag-xp">+${lesson.xp} XP</span>
                        ${acc ? `<span style="font-size:0.75rem;color:var(--primary-dark);font-weight:800;">최고 ${acc}</span>` : ''}
                      </div>
                    </button>
                  `;
                })
                .join('')}
            </div>
          </article>
        `;
      })
      .join('')}
  `;
}

export function renderVocabListItems(state, vocabFilter) {
  const { level = 'all', status = 'all', query = '' } = vocabFilter;
  const q = query.trim().toLowerCase();
  const masteredSet = new Set(state.vocabMastered || []);
  const customList = (state.customVocab || []).map((v) => ({ ...v, level: 'custom', isCustom: true }));
  const allVocab = [...ENGLISH_VOCAB, ...customList];

  const filtered = allVocab.filter((v) => {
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

  if (filtered.length === 0) {
    return `<div class="card"><p style="margin:0;color:var(--text-muted);">조건에 맞는 단어가 없습니다.</p></div>`;
  }

  return filtered
    .map((v) => {
      const isDone = masteredSet.has(v.id);
      return `
        <div class="phrase-card ${isDone ? 'vocab-mastered' : ''}">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
            <div>
              <span style="font-size:1.15rem;font-weight:900;">${escapeHtml(v.word)}</span>
              ${v.pos ? `<span class="tag tag-xp" style="margin-left:6px;">${escapeHtml(v.pos)}</span>` : ''}
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0;">
              <button class="btn ${isDone ? 'btn-primary' : 'btn-ghost'} btn-sm" data-action="toggle-vocab-mastered" data-id="${escapeHtml(v.id)}">
                ${isDone ? '✓ 암기완료' : '암기 체크'}
              </button>
              ${
                v.isCustom
                  ? `<button class="btn btn-ghost btn-sm" data-action="delete-custom-vocab" data-id="${escapeHtml(v.id)}" title="삭제">🗑️</button>`
                  : ''
              }
            </div>
          </div>
          ${state.settings.showKoreanPronunciation && v.pron ? `<div class="pron-hint">[${escapeHtml(v.pron)}]</div>` : ''}
          <div class="phrase-ko" style="font-size:1rem;">${escapeHtml(v.meaning)}</div>
          ${
            v.example
              ? `<div class="phrase-note">
                  예문: ${escapeHtml(v.example)}
                  ${v.exampleKo ? `<br/>해석: ${escapeHtml(v.exampleKo)}` : ''}
                </div>`
              : ''
          }
          <div style="display:flex;gap:8px;margin-top:4px;flex-wrap:wrap;">
            <button class="btn btn-secondary btn-sm" data-action="speak" data-text="${escapeHtml(v.word)}" data-rate="1">🔊 단어</button>
            <button class="btn btn-ghost btn-sm" data-action="speak" data-text="${escapeHtml(v.word)}" data-rate="0.7">🐢 천천히</button>
            ${v.example ? `<button class="btn btn-ghost btn-sm" data-action="speak" data-text="${escapeHtml(v.example)}" data-rate="1">🔊 예문</button>` : ''}
          </div>
        </div>
      `;
    })
    .join('');
}

export function renderVocabView(state, vocabFilter) {
  const { level = 'all', status = 'all', query = '' } = vocabFilter;
  const masteredSet = new Set(state.vocabMastered || []);
  const customList = (state.customVocab || []).map((v) => ({ ...v, level: 'custom', isCustom: true }));
  const allVocab = [...ENGLISH_VOCAB, ...customList];

  const masteredCount = allVocab.filter((v) => masteredSet.has(v.id)).length;
  const pct = allVocab.length > 0 ? Math.round((masteredCount / allVocab.length) * 100) : 0;

  const levelChips = [
    ...VOCAB_LEVELS,
    { id: 'custom', label: `내 단어 (${customList.length})`, icon: '✍️' }
  ];

  return `
    <section class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
        <div>
          <h2 style="margin:0 0 4px;font-size:1.2rem;">📇 영어 핵심 단어장 (기초 → 밴쿠버 → 토익 700+)</h2>
          <div style="font-size:0.86rem;color:var(--text-muted);">
            암기 완료 <strong>${masteredCount} / ${allVocab.length}개</strong> (${pct}%)
          </div>
        </div>
      </div>
      <div class="progress-track" style="margin:10px 0 14px;height:10px;">
        <div class="progress-fill" style="width:${pct}%"></div>
      </div>
      <div class="grid-2">
        <button class="btn btn-primary btn-sm" data-action="start-flashcards" ${allVocab.length === 0 ? 'disabled' : ''}>
          📇 플래시카드 암기 시작
        </button>
        <button class="btn btn-secondary btn-sm" data-action="start-vocab-quiz" ${allVocab.length < 4 ? 'disabled' : ''}>
          ⚡ 단어 스피드 퀴즈
        </button>
      </div>
    </section>

    <section class="card">
      <input
        type="search"
        class="text-input"
        id="vocab-search"
        placeholder="영단어·발음·뜻 검색 (예: deadline, 화장실, 예약)"
        value="${escapeHtml(query)}"
      />
      <div class="chips-row" style="margin-top:10px;">
        ${levelChips
          .map(
            (c) => `
            <button class="chip ${level === c.id ? 'active' : ''}" data-action="filter-vocab-level" data-level="${c.id}">
              ${c.icon} ${escapeHtml(c.label)}
            </button>
          `
          )
          .join('')}
      </div>
      <div class="chips-row" style="margin-top:8px;">
        <button class="chip ${status === 'all' ? 'active' : ''}" data-action="filter-vocab-status" data-status="all">전체 보기</button>
        <button class="chip ${status === 'unmastered' ? 'active' : ''}" data-action="filter-vocab-status" data-status="unmastered">미암기만</button>
        <button class="chip ${status === 'mastered' ? 'active' : ''}" data-action="filter-vocab-status" data-status="mastered">암기완료만</button>
      </div>
    </section>

    <section class="card">
      <details>
        <summary style="font-weight:800;cursor:pointer;">➕ 나만의 단어 직접 추가하기</summary>
        <form id="custom-vocab-form" style="display:flex;flex-direction:column;gap:8px;margin-top:12px;">
          <input name="word" class="text-input" placeholder="영단어/숙어 (예: complimentary)" required />
          <input name="pron" class="text-input" placeholder="한글 발음 메모 (선택: 컴플리멘터리)" />
          <input name="meaning" class="text-input" placeholder="뜻 (예: 무료로 제공되는)" required />
          <input name="example" class="text-input" placeholder="예문 (선택: Wi-Fi is complimentary.)" />
          <button type="submit" class="btn btn-primary btn-sm">단어장에 추가</button>
        </form>
      </details>
    </section>

    <section id="vocab-list" style="display:flex;flex-direction:column;gap:10px;">
      ${renderVocabListItems(state, vocabFilter)}
    </section>
  `;
}

export function renderReviewView(state) {
  const due = getDueReviewQuestions(state.questionStats);
  const weak = getWeakQuestions(state.questionStats);

  return `
    <section class="card">
      <h2 style="margin:0 0 6px;font-size:1.2rem;">🔁 오늘의 간격 반복(SRS) 복습</h2>
      <p style="margin:0 0 14px;color:var(--text-muted);font-size:0.9rem;">
        이전에 풀었던 문제 중 기억이 희미해질 시점(1일·3일·7일...)이 된 문제와 틀렸던 문제를 우선 복습합니다.
      </p>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
        <div>
          <strong style="font-size:1.1rem;">복습 대기 문제: ${due.length}개</strong>
          <div style="font-size:0.84rem;color:var(--text-muted);">한 번에 최대 10문제씩 가볍게 복습할 수 있어요.</div>
        </div>
        <button class="btn btn-primary" data-action="start-review" ${due.length === 0 ? 'disabled' : ''}>
          ${due.length > 0 ? `🔥 복습 퀴즈 시작 (${Math.min(10, due.length)}문제)` : '✅ 오늘 복습 완료!'}
        </button>
      </div>
    </section>

    <section class="card">
      <h3 style="margin:0 0 12px;font-size:1.05rem;">📌 오답 노트 (${weak.length}개)</h3>
      ${
        weak.length === 0
          ? `<p style="margin:0;color:var(--text-muted);font-size:0.9rem;">아직 틀린 문제가 없습니다! 레슨을 풀다가 틀린 문제가 생기면 이곳에 자동으로 모입니다.</p>`
          : `<div class="lesson-list">
              ${weak
                .slice(0, 25)
                .map(({ question, stat }) => `
                  <div class="phrase-card">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                      <span class="tag tag-vancouver">오답 ${stat.wrongCount}회 · Box ${stat.box}/5</span>
                      <span style="font-size:0.78rem;color:var(--text-muted);">${escapeHtml(question.lessonTitle)}</span>
                    </div>
                    <div class="phrase-en">${escapeHtml(question.audioText || question.stem)}</div>
                    <div class="phrase-note">${escapeHtml(question.explanation)}</div>
                    <div style="display:flex;gap:8px;margin-top:4px;">
                      ${
                        question.audioText
                          ? `<button class="btn btn-ghost btn-sm" data-action="speak" data-text="${escapeHtml(question.audioText)}" data-rate="1">🔊 발음 듣기</button>
                             <button class="btn btn-ghost btn-sm" data-action="speak" data-text="${escapeHtml(question.audioText)}" data-rate="0.7">🐢 천천히</button>`
                          : ''
                      }
                    </div>
                  </div>
                `)
                .join('')}
            </div>`
      }
    </section>
  `;
}

export function renderPhraseListItems(state, filter) {
  const { category = 'all', query = '' } = filter;
  const q = query.trim().toLowerCase();
  const favSet = new Set(state.favoritePhrases || []);
  const customList = (state.customPhrases || []).map((p) => ({ ...p, category: 'custom', isCustom: true }));
  const allItems = [...VANCOUVER_PHRASES, ...customList];

  const filtered = allItems.filter((item) => {
    if (category === 'favorites' && !favSet.has(item.id)) return false;
    if (category === 'custom' && !item.isCustom) return false;
    if (category !== 'all' && category !== 'favorites' && category !== 'custom' && item.category !== category) {
      return false;
    }
    if (!q) return true;
    return (
      item.en.toLowerCase().includes(q) ||
      item.ko.toLowerCase().includes(q) ||
      (item.note || '').toLowerCase().includes(q)
    );
  });

  if (filtered.length === 0) {
    return `<div class="card"><p style="margin:0;color:var(--text-muted);">검색 조건에 맞는 표현이 없습니다.</p></div>`;
  }

  return filtered
    .map(
      (p) => `
      <div class="phrase-card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
          <div class="phrase-en">${escapeHtml(p.en)}</div>
          <div style="display:flex;gap:6px;flex-shrink:0;">
            <button class="btn btn-ghost btn-sm" data-action="toggle-fav" data-id="${escapeHtml(p.id)}" title="즐겨찾기">
              ${favSet.has(p.id) ? '⭐' : '☆'}
            </button>
            ${
              p.isCustom
                ? `<button class="btn btn-ghost btn-sm" data-action="delete-custom-phrase" data-id="${escapeHtml(p.id)}" title="삭제">🗑️</button>`
                : ''
            }
          </div>
        </div>
        ${
          state.settings.showKoreanPronunciation && p.pron
            ? `<div class="pron-hint">[${escapeHtml(p.pron)}]</div>`
            : ''
        }
        <div class="phrase-ko">${escapeHtml(p.ko)}</div>
        ${p.note ? `<div class="phrase-note">💡 ${escapeHtml(p.note)}</div>` : ''}
        <div style="display:flex;gap:8px;margin-top:4px;">
          <button class="btn btn-secondary btn-sm" data-action="speak" data-text="${escapeHtml(p.en)}" data-rate="1">🔊 듣기</button>
          <button class="btn btn-ghost btn-sm" data-action="speak" data-text="${escapeHtml(p.en)}" data-rate="0.7">🐢 천천히</button>
        </div>
      </div>
    `
    )
    .join('');
}

export function renderPhrasebookView(state, filter) {
  const { category = 'all', query = '' } = filter;
  const favSet = new Set(state.favoritePhrases || []);
  const customList = (state.customPhrases || []).map((p) => ({ ...p, category: 'custom', isCustom: true }));

  const cats = [
    ...PHRASEBOOK_CATEGORIES,
    { id: 'favorites', label: `즐겨찾기 (${favSet.size})`, icon: '⭐' },
    { id: 'custom', label: `내 표현장 (${customList.length})`, icon: '✍️' }
  ];

  return `
    <section class="card">
      <h2 style="margin:0 0 6px;font-size:1.2rem;">🍁 밴쿠버 오프라인 생존 회화집</h2>
      <p style="margin:0 0 12px;color:var(--text-muted);font-size:0.88rem;">
        비행기 안이나 인터넷이 끊긴 곳에서도 바로 열어서 원어민 발음으로 들 수 있습니다. 나만의 표현도 추가해 보세요!
      </p>
      <input
        type="search"
        class="text-input"
        id="phrase-search"
        placeholder="상황이나 단어 검색 (예: 팁, 컴패스, 화장실, coffee)"
        value="${escapeHtml(query)}"
      />
      <div class="chips-row" style="margin-top:10px;">
        ${cats
          .map(
            (c) => `
            <button class="chip ${category === c.id ? 'active' : ''}" data-action="filter-phrase-cat" data-cat="${c.id}">
              ${c.icon} ${escapeHtml(c.label)}
            </button>
          `
          )
          .join('')}
      </div>
    </section>

    <section class="card">
      <details>
        <summary style="font-weight:800;cursor:pointer;">➕ 나만의 단어/문장 직접 추가하기</summary>
        <form id="custom-phrase-form" style="display:flex;flex-direction:column;gap:8px;margin-top:12px;">
          <input name="en" class="text-input" placeholder="영어 표현 (예: Can I get oat milk instead?)" required />
          <input name="ko" class="text-input" placeholder="한국어 뜻 (예: 귀리 우유로 바꿀 수 있나요?)" required />
          <input name="pron" class="text-input" placeholder="한글 발음 메모 (선택: 캔 아이 겟 오트 밀크 인스테드)" />
          <input name="note" class="text-input" placeholder="상황 메모 (선택: 밴쿠버 카페 옵션 변경)" />
          <button type="submit" class="btn btn-primary btn-sm">내 표현장에 저장</button>
        </form>
      </details>
    </section>

    <section id="phrase-list" style="display:flex;flex-direction:column;gap:10px;">
      ${renderPhraseListItems(state, filter)}
    </section>
  `;
}

export function renderProgressView(state) {
  const levelInfo = estimateLevelProgress(state);
  const scorePct = Math.round(((levelInfo.estimatedToeic - 150) / (765 - 150)) * 100);
  const days = getDaysUntilTrip(state.vancouverTripDate);

  return `
    <section class="card">
      <h2 style="margin:0 0 6px;font-size:1.2rem;">📊 나의 성장 리포트 (노베이스 → 토익 700+)</h2>
      <div style="display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin:10px 0;">
        <div>
          <div style="font-size:1.8rem;font-weight:900;color:var(--secondary-dark);">약 ${levelInfo.estimatedToeic}점 수준</div>
          <div style="font-weight:700;color:var(--primary-dark);">${escapeHtml(levelInfo.rankLabel)}</div>
        </div>
        <div style="text-align:right;font-size:0.86rem;color:var(--text-muted);">
          총 누적 <strong>${state.xp} XP</strong><br/>
          연속 학습 <strong>${state.streak}일</strong>
        </div>
      </div>
      <div class="progress-track" style="height:14px;">
        <div class="progress-fill" style="width:${Math.max(4, scorePct)}%"></div>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:0.75rem;color:var(--text-muted);margin-top:6px;">
        <span>노베이스 (150)</span>
        <span>밴쿠버 생존 (450)</span>
        <span>토익 700+</span>
      </div>
      <p style="margin:10px 0 0;font-size:0.78rem;color:var(--text-muted);">
        ※ 위 점수는 커리큘럼 이수율과 정답률 기반의 자체 추정 지표이며, 실제 ETS 공인 토익 점수와 다를 수 있습니다.
      </p>

      <div style="display:flex;flex-direction:column;gap:10px;margin-top:16px;">
        ${levelInfo.stageBreakdown
          .map(
            (s) => `
            <div>
              <div style="display:flex;justify-content:space-between;font-size:0.86rem;font-weight:700;margin-bottom:4px;">
                <span>${escapeHtml(s.title)}</span>
                <span>${s.completed}/${s.total} 레슨 (${s.percent}%)</span>
              </div>
              <div class="progress-track" style="height:9px;">
                <div class="progress-fill" style="width:${s.percent}%"></div>
              </div>
            </div>
          `
          )
          .join('')}
      </div>
    </section>

    <section class="card">
      <h3 style="margin:0 0 12px;font-size:1.05rem;">🍁 목표 & 학습 설정</h3>
      <div class="setting-row">
        <div>
          <strong>밴쿠버 출발 예정일</strong>
          <div style="font-size:0.82rem;color:var(--text-muted);">
            ${days !== null && days >= 0 ? `출발까지 ${days}일 남았습니다.` : '날짜를 선택하면 D-Day가 계산됩니다.'}
          </div>
        </div>
        <input type="date" id="trip-date-input" class="text-input" style="width:auto;padding:8px 10px;" value="${escapeHtml(state.vancouverTripDate || '')}" />
      </div>

      <div class="setting-row">
        <div>
          <strong>하루 학습 목표 (XP)</strong>
          <div style="font-size:0.82rem;color:var(--text-muted);">하루 1~2레슨 = 20~30 XP</div>
        </div>
        <select id="daily-goal-select" class="text-input" style="width:auto;padding:8px 12px;">
          ${[15, 30, 50, 80]
            .map((g) => `<option value="${g}" ${state.dailyGoal === g ? 'selected' : ''}>${g} XP</option>`)
            .join('')}
        </select>
      </div>

      <div class="setting-row">
        <div>
          <strong>한글 발음 보조 표시</strong>
          <div style="font-size:0.82rem;color:var(--text-muted);">노베이스 입문용 [아이 엠 ~] 읽기 힌트 표시</div>
        </div>
        <label class="switch">
          <input type="checkbox" data-setting="showKoreanPronunciation" ${state.settings.showKoreanPronunciation ? 'checked' : ''} />
          <span class="slider"></span>
        </label>
      </div>

      <div class="setting-row">
        <div>
          <strong>무한 하트 (부담 없는 연습 모드)</strong>
          <div style="font-size:0.82rem;color:var(--text-muted);">끄면 듀오링고처럼 오답 시 하트(5개)가 줄어듭니다</div>
        </div>
        <label class="switch">
          <input type="checkbox" data-setting="unlimitedHearts" ${state.settings.unlimitedHearts ? 'checked' : ''} />
          <span class="slider"></span>
        </label>
      </div>

      <div class="setting-row">
        <div>
          <strong>정답/오답 효과음</strong>
          <div style="font-size:0.82rem;color:var(--text-muted);">퀴즈 풀이 시 짧은 효과음 재생</div>
        </div>
        <label class="switch">
          <input type="checkbox" data-setting="soundEffects" ${state.settings.soundEffects ? 'checked' : ''} />
          <span class="slider"></span>
        </label>
      </div>

      <div class="setting-row">
        <div>
          <strong>다크 모드</strong>
          <div style="font-size:0.82rem;color:var(--text-muted);">밤에 눈이 편한 어두운 화면</div>
        </div>
        <label class="switch">
          <input type="checkbox" data-setting="darkMode" ${state.settings.darkMode ? 'checked' : ''} />
          <span class="slider"></span>
        </label>
      </div>
    </section>

    <section class="card">
      <h3 style="margin:0 0 8px;font-size:1.05rem;">💾 PC ↔ 휴대폰 진도 백업 및 앱 설치</h3>
      <p style="margin:0 0 12px;color:var(--text-muted);font-size:0.86rem;">
        이 앱은 로그인 없이 기기 안에 안전하게 저장됩니다. PC에서 공부한 진도를 휴대폰으로 옮기려면 JSON 백업 파일을 내보낸 뒤 가져오기 하세요.
      </p>
      <div class="grid-2">
        <button class="btn btn-secondary btn-sm" data-action="export-data">⬇️ 학습 기록 내보내기 (JSON)</button>
        <label class="btn btn-ghost btn-sm" style="cursor:pointer;">
          ⬆️ 백업 파일 불러오기
          <input type="file" id="import-file-input" accept="application/json,.json" style="display:none;" />
        </label>
      </div>
      <div class="culture-box" style="margin-top:12px;">
        <strong>📱 휴대폰 홈 화면에 앱처럼 설치하는 법</strong><br/>
        • <strong>아이폰 (Safari):</strong> 하단 [공유] 아이콘(□↑) → <strong>"홈 화면에 추가"</strong><br/>
        • <strong>안드로이드 (Chrome):</strong> 우측 상단 [⋮] 메뉴 → <strong>"앱 설치"</strong> 또는 <strong>"홈 화면에 추가"</strong>
      </div>
      <div style="margin-top:12px;text-align:right;">
        <button class="btn btn-ghost btn-sm" style="color:var(--danger);" data-action="reset-data">전체 기록 초기화</button>
      </div>
    </section>
  `;
}

export function renderLessonOverlay(session, state) {
  if (!session) return '';

  if (session.mode === 'flashcard') {
    const card = session.cards[session.index];
    const pct = Math.round(((session.index + (session.flipped ? 1 : 0)) / session.cards.length) * 100);
    const isDone = (state.vocabMastered || []).includes(card.id);
    return `
      <div class="lesson-shell">
        <div class="lesson-topbar">
          <button class="icon-btn" data-action="close-lesson" aria-label="닫기">✕</button>
          <div class="progress-track" style="flex:1;"><div class="progress-fill" style="width:${pct}%"></div></div>
          <span style="font-weight:800;font-size:0.9rem;">${session.index + 1} / ${session.cards.length}</span>
        </div>
        <div class="lesson-body" style="justify-content:center;">
          <div class="flashcard" data-action="flip-flashcard">
            <span class="tag tag-xp">${escapeHtml(card.pos || '핵심 어휘')} · 탭해서 뒤집기</span>
            <div class="flashcard-word">${escapeHtml(card.word)}</div>
            ${
              state.settings.showKoreanPronunciation && card.pron
                ? `<div class="pron-hint">[${escapeHtml(card.pron)}]</div>`
                : ''
            }
            ${
              session.flipped
                ? `<div class="flashcard-meaning">${escapeHtml(card.meaning)}</div>
                   ${
                     card.example
                       ? `<div class="flashcard-example">
                            <div><strong>${escapeHtml(card.example)}</strong></div>
                            ${card.exampleKo ? `<div style="color:var(--text-muted);margin-top:4px;">${escapeHtml(card.exampleKo)}</div>` : ''}
                          </div>`
                       : ''
                   }`
                : `<div style="color:var(--text-muted);font-size:0.9rem;">카드를 터치하면 뜻과 예문이 보입니다</div>`
            }
          </div>

          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
            <button class="btn btn-secondary btn-sm" data-action="speak" data-text="${escapeHtml(card.word)}" data-rate="1">🔊 단어 듣기</button>
            <button class="btn btn-ghost btn-sm" data-action="speak" data-text="${escapeHtml(card.word)}" data-rate="0.7">🐢 천천히</button>
            ${card.example ? `<button class="btn btn-ghost btn-sm" data-action="speak" data-text="${escapeHtml(card.example)}" data-rate="1">🔊 예문 듣기</button>` : ''}
          </div>

          <div class="grid-2">
            <button class="btn btn-ghost" data-action="flashcard-answer" data-mastered="false">
              🔁 아직 헷갈려요
            </button>
            <button class="btn btn-primary" data-action="flashcard-answer" data-mastered="true">
              ${isDone ? '✓ 계속 암기완료' : '✅ 외웠어요!'}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  if (session.mode === 'guide') {
    const g = session.lesson.guide;
    return `
      <div class="lesson-shell">
        <div class="lesson-topbar">
          <button class="icon-btn" data-action="close-lesson" aria-label="닫기">✕</button>
          <div style="font-weight:800;font-size:1rem;">${escapeHtml(session.lesson.title)} — 핵심 노트</div>
        </div>
        <div class="lesson-body">
          <div class="card">
            <span class="tag tag-xp" style="margin-bottom:8px;">📖 20초 예습</span>
            <p style="margin:0 0 14px;font-weight:600;">${escapeHtml(g.summary)}</p>
            <div style="display:flex;flex-direction:column;gap:10px;">
              ${g.patterns
                .map(
                  (pt) => `
                  <div class="pattern-item">
                    <div>
                      <div style="font-weight:800;">${escapeHtml(pt.en)}</div>
                      ${
                        state.settings.showKoreanPronunciation && pt.pron
                          ? `<div class="pron-hint">[${escapeHtml(pt.pron)}]</div>`
                          : ''
                      }
                      <div style="font-size:0.9rem;">${escapeHtml(pt.ko)}</div>
                      ${pt.tip ? `<div style="font-size:0.8rem;color:var(--text-muted);margin-top:2px;">💡 ${escapeHtml(pt.tip)}</div>` : ''}
                    </div>
                    <button class="audio-btn" data-action="speak" data-text="${escapeHtml(pt.en)}" data-rate="1">🔊</button>
                  </div>
                `
                )
                .join('')}
            </div>
            ${g.cultureTip ? `<div class="culture-box" style="margin-top:14px;">🍁 <strong>밴쿠버 현지 팁:</strong> ${escapeHtml(g.cultureTip)}</div>` : ''}
          </div>
          <button class="btn btn-primary btn-full" data-action="begin-quiz">퀴즈 시작하기 (${session.queue.length}문제) →</button>
        </div>
      </div>
    `;
  }

  if (session.mode === 'summary') {
    const acc = session.totalInitial > 0 ? Math.round((session.firstTryCorrect / session.totalInitial) * 100) : 100;
    return `
      <div class="lesson-shell" style="justify-content:center;">
        <div class="card" style="text-align:center;padding:28px 20px;">
          <div style="font-size:3.2rem;">🎉</div>
          <h2 style="margin:8px 0 6px;">${session.isReview ? '복습 완료!' : '레슨 완료!'}</h2>
          <p style="color:var(--text-muted);margin:0 0 18px;">${escapeHtml(session.lesson.title)}</p>
          <div class="grid-2" style="margin-bottom:20px;">
            <div class="stem-card" style="align-items:center;">
              <span style="font-size:0.8rem;color:var(--text-muted);">획득 경험치</span>
              <strong style="font-size:1.4rem;color:var(--secondary-dark);">+${session.earnedXp} XP</strong>
            </div>
            <div class="stem-card" style="align-items:center;">
              <span style="font-size:0.8rem;color:var(--text-muted);">정확도</span>
              <strong style="font-size:1.4rem;color:var(--primary-dark);">${acc}%</strong>
            </div>
          </div>
          <button class="btn btn-primary btn-full" data-action="finish-lesson">계속하기</button>
        </div>
      </div>
    `;
  }

  if (session.mode === 'out_of_hearts') {
    return `
      <div class="lesson-shell" style="justify-content:center;">
        <div class="card" style="text-align:center;padding:28px 20px;">
          <div style="font-size:3rem;">💔</div>
          <h2 style="margin:8px 0 6px;">하트를 모두 사용했어요</h2>
          <p style="color:var(--text-muted);margin:0 0 18px;">
            부담 없이 연습하고 싶다면 [진도·설정]에서 <strong>무한 하트</strong>를 켤 수 있어요!
          </p>
          <div style="display:flex;flex-direction:column;gap:10px;">
            <button class="btn btn-primary btn-full" data-action="enable-unlimited-and-continue">❤️ 무한 하트 켜고 바로 이어서 풀기</button>
            <button class="btn btn-ghost btn-full" data-action="close-lesson">홈으로 돌아가기</button>
          </div>
        </div>
      </div>
    `;
  }

  // Active quiz question
  const q = session.queue[session.index];
  const progressPct = Math.round(((session.index + (session.checked ? 1 : 0)) / session.queue.length) * 100);
  const heartsText = state.settings.unlimitedHearts ? '❤️ ∞' : `❤️ ${state.hearts}`;
  const isRetryItem = session.index >= session.totalInitial;

  return `
    <div class="lesson-shell">
      <div class="lesson-topbar">
        <button class="icon-btn" data-action="close-lesson" aria-label="레슨 나가기">✕</button>
        <div class="progress-track" style="flex:1;"><div class="progress-fill" style="width:${progressPct}%"></div></div>
        ${
          session.lesson.guide
            ? `<button class="icon-btn" data-action="toggle-mid-guide" title="핵심 노트 보기">💡</button>`
            : ''
        }
        <span style="font-weight:800;font-size:0.9rem;">${heartsText}</span>
      </div>

      ${
        session.showMidGuide && session.lesson.guide
          ? `<div class="card" style="padding:12px 14px;background:var(--surface-alt);">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                <strong>💡 핵심 팁</strong>
                <button class="btn btn-ghost btn-sm" data-action="toggle-mid-guide">닫기</button>
              </div>
              <div style="font-size:0.86rem;">${escapeHtml(session.lesson.guide.summary)}</div>
            </div>`
          : ''
      }

      <div class="lesson-body">
        <div class="question-meta">
          <span class="tag tag-xp">${escapeHtml(q.grammarTag || '실전 퀴즈')}${isRetryItem ? ' · 오답 재도전' : ''}</span>
          <span style="font-size:0.82rem;color:var(--text-muted);font-weight:700;">${session.index + 1} / ${session.queue.length}</span>
        </div>

        <h2 class="question-prompt">${escapeHtml(q.prompt)}</h2>

        ${q.passage ? `<div class="passage-box">${escapeHtml(q.passage)}</div>` : ''}

        ${renderQuestionBody(q, session, state)}

        ${
          session.checked
            ? `<div class="feedback-banner ${session.isCorrect ? 'correct' : 'wrong'}">
                <div class="feedback-title">
                  <span>${session.isCorrect ? '✅ 정답입니다!' : '❌ 아쉽네요! 다시 확인해요'}</span>
                </div>
                ${
                  !session.isCorrect
                    ? `<div style="font-weight:700;">정답: ${escapeHtml(getCorrectAnswerLabel(q))}</div>`
                    : ''
                }
                <div style="font-size:0.92rem;">${escapeHtml(q.explanation)}</div>
                ${
                  q.audioText
                    ? `<div><button class="btn btn-ghost btn-sm" data-action="speak" data-text="${escapeHtml(q.audioText)}" data-rate="1">🔊 문장 다시 듣기</button></div>`
                    : ''
                }
                <button class="btn ${session.isCorrect ? 'btn-primary' : 'btn-danger'} btn-full" data-action="next-question">
                  ${session.index + 1 >= session.queue.length ? '결과 보기 →' : '다음 문제 →'}
                </button>
              </div>`
            : `<button class="btn btn-primary btn-full" data-action="check-answer" ${canCheckAnswer(q, session) ? '' : 'disabled'}>
                정답 확인하기
              </button>`
        }
      </div>
    </div>
  `;
}

function renderQuestionBody(q, session, state) {
  const showPron = state.settings.showKoreanPronunciation && q.pronunciation;

  if (q.type === 'choice' || q.type === 'listening') {
    return `
      <div class="stem-card">
        <div class="stem-row">
          <div>
            <div class="stem-text">${escapeHtml(q.stem || '')}</div>
            ${showPron && q.type !== 'listening' ? `<div class="pron-hint">[${escapeHtml(q.pronunciation)}]</div>` : ''}
          </div>
          ${
            q.audioText
              ? `<div class="audio-controls">
                  <button class="audio-btn ${q.type === 'listening' ? 'primary' : ''}" data-action="speak" data-text="${escapeHtml(q.audioText)}" data-rate="1">🔊 듣기</button>
                  <button class="audio-btn" data-action="speak" data-text="${escapeHtml(q.audioText)}" data-rate="0.7" title="천천히 듣기">🐢</button>
                </div>`
              : ''
          }
        </div>
      </div>
      <div class="options-grid">
        ${q.options
          .map((opt, idx) => {
            let cls = '';
            if (session.checked) {
              if (idx === q.answerIndex) cls = 'correct';
              else if (session.selectedOption === idx) cls = 'wrong';
            } else if (session.selectedOption === idx) {
              cls = 'selected';
            }
            return `
              <button class="option-btn ${cls}" data-action="select-option" data-index="${idx}" ${session.checked ? 'disabled' : ''}>
                <span class="option-key">${idx + 1}</span>
                <span>${escapeHtml(opt)}</span>
              </button>
            `;
          })
          .join('')}
      </div>
    `;
  }

  if (q.type === 'tile_order') {
    const selectedIndices = session.selectedTileIndices || [];
    const bank = session.currentTileBank || [];
    return `
      <div class="stem-card">
        <div class="stem-row">
          <div>
            <div class="stem-text">${escapeHtml(q.stem)}</div>
            ${showPron ? `<div class="pron-hint">[${escapeHtml(q.pronunciation)}]</div>` : ''}
          </div>
          ${
            q.audioText
              ? `<div class="audio-controls">
                  <button class="audio-btn" data-action="speak" data-text="${escapeHtml(q.audioText)}" data-rate="1">🔊</button>
                </div>`
              : ''
          }
        </div>
      </div>
      <div class="tile-tray" aria-label="조합한 문장">
        ${
          selectedIndices.length === 0
            ? `<span style="color:var(--text-muted);font-size:0.9rem;">아래 단어 블록을 순서대로 눌러 문장을 만드세요.</span>`
            : selectedIndices
                .map(
                  (bankIdx, pos) => `
                  <button class="word-tile" data-action="remove-tile" data-pos="${pos}" ${session.checked ? 'disabled' : ''}>
                    ${escapeHtml(bank[bankIdx])}
                  </button>
                `
                )
                .join('')
        }
      </div>
      <div class="tile-bank" aria-label="단어 선택지">
        ${bank
          .map((word, idx) => {
            const isUsed = selectedIndices.includes(idx);
            return `
              <button class="word-tile ${isUsed ? 'used' : ''}" data-action="pick-tile" data-index="${idx}" ${session.checked || isUsed ? 'disabled' : ''}>
                ${escapeHtml(word)}
              </button>
            `;
          })
          .join('')}
      </div>
    `;
  }

  if (q.type === 'type_input') {
    return `
      <div class="stem-card">
        <div class="stem-row">
          <div>
            <div class="stem-text">${escapeHtml(q.stem)}</div>
            ${showPron ? `<div class="pron-hint">[${escapeHtml(q.pronunciation)}]</div>` : ''}
          </div>
          ${
            q.audioText
              ? `<div class="audio-controls">
                  <button class="audio-btn" data-action="speak" data-text="${escapeHtml(q.audioText)}" data-rate="1">🔊</button>
                  <button class="audio-btn" data-action="speak" data-text="${escapeHtml(q.audioText)}" data-rate="0.7">🐢</button>
                </div>`
              : ''
          }
        </div>
        ${q.hint ? `<div style="font-size:0.84rem;color:var(--text-muted);">힌트: <strong>${escapeHtml(q.hint)}</strong></div>` : ''}
      </div>
      <input
        type="text"
        id="quiz-text-input"
        class="text-input"
        placeholder="영어 단어를 입력하세요"
        autocomplete="off"
        autocapitalize="off"
        spellcheck="false"
        value="${escapeHtml(session.typedText || '')}"
        ${session.checked ? 'disabled' : ''}
      />
    `;
  }

  if (q.type === 'speaking') {
    const recSupported = speech.isRecognitionSupported();
    return `
      <div class="stem-card">
        <div class="stem-text" style="font-size:1.25rem;">${escapeHtml(q.stem)}</div>
        ${showPron ? `<div class="pron-hint">[${escapeHtml(q.pronunciation)}]</div>` : ''}
        <div style="color:var(--text-muted);font-weight:600;">${escapeHtml(q.meaning || '')}</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;">
          <button class="audio-btn primary" data-action="speak" data-text="${escapeHtml(q.audioText || q.stem)}" data-rate="1">🔊 원어민 발음 듣기</button>
          <button class="audio-btn" data-action="speak" data-text="${escapeHtml(q.audioText || q.stem)}" data-rate="0.7">🐢 천천히 듣기</button>
        </div>
      </div>

      <div class="card" style="display:flex;flex-direction:column;gap:10px;">
        ${
          recSupported
            ? `<button class="btn btn-secondary" data-action="start-mic" ${session.checked || session.listeningMic ? 'disabled' : ''}>
                ${session.listeningMic ? '🎙️ 듣는 중... 영어로 말해 보세요' : '🎙️ 마이크 켜고 따라 말하기'}
              </button>`
            : `<div style="font-size:0.85rem;color:var(--text-muted);">현재 브라우저는 마이크 자동 채점을 지원하지 않아 아래 자가 체크 버튼을 이용해 주세요.</div>`
        }
        ${
          session.heardTranscript
            ? `<div style="font-size:0.88rem;color:var(--text-muted);">인식된 발음: "<strong>${escapeHtml(session.heardTranscript)}</strong>"</div>`
            : ''
        }
        <button class="btn ${session.selfSpoke ? 'btn-primary' : 'btn-ghost'}" data-action="self-spoke" ${session.checked ? 'disabled' : ''}>
          ${session.selfSpoke ? '✓ 소리 내어 따라 말했어요!' : '🗣️ 소리 내어 읽었어요 (자가 체크)'}
        </button>
      </div>
    `;
  }

  return '';
}

function canCheckAnswer(q, session) {
  if (q.type === 'choice' || q.type === 'listening') {
    return session.selectedOption !== null && session.selectedOption !== undefined;
  }
  if (q.type === 'tile_order') {
    return (session.selectedTileIndices || []).length > 0;
  }
  if (q.type === 'type_input') {
    return Boolean((session.typedText || '').trim());
  }
  if (q.type === 'speaking') {
    return Boolean(session.selfSpoke || session.micPassed);
  }
  return false;
}

function getCorrectAnswerLabel(q) {
  if (q.type === 'choice' || q.type === 'listening') return q.options[q.answerIndex];
  if (q.type === 'tile_order') return q.answer.join(' ');
  if (q.type === 'type_input') return q.acceptedAnswers[0];
  if (q.type === 'speaking') return q.stem;
  return '';
}
