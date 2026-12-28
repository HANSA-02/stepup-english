const STORAGE_KEY = 'stepup_english_v1';

export function getTodayStr(now = new Date()) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDefaultTripDate(now = new Date()) {
  const target = new Date(now);
  target.setDate(target.getDate() + 30);
  return getTodayStr(target);
}

export function createInitialState(now = new Date()) {
  return {
    version: 1,
    xp: 0,
    dailyXp: 0,
    dailyGoal: 30,
    lastStudyDate: null,
    streak: 0,
    hearts: 5,
    maxHearts: 5,
    vancouverTripDate: getDefaultTripDate(now),
    completedLessons: {}, // { [lessonId]: { completedAt, bestAccuracy, attempts } }
    questionStats: {}, // { [questionId]: { box, nextReviewDate, wrongCount, rightCount, lastAnsweredAt } }
    favoritePhrases: [],
    customPhrases: [], // { id, en, pron, ko, note }
    vocabMastered: [],
    customVocab: [],
    settings: {
      showKoreanPronunciation: true,
      unlimitedHearts: true, // Friendly default for zero-base learners, toggleable!
      soundEffects: true,
      speechRate: 1.0,
      darkMode: false
    }
  };
}

export function loadState(storage = globalThis.localStorage, now = new Date()) {
  const defaults = createInitialState(now);
  try {
    const raw = storage?.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    const merged = {
      ...defaults,
      ...parsed,
      settings: {
        ...defaults.settings,
        ...(parsed.settings || {})
      },
      completedLessons: parsed.completedLessons || {},
      questionStats: parsed.questionStats || {},
      favoritePhrases: Array.isArray(parsed.favoritePhrases) ? parsed.favoritePhrases : [],
      customPhrases: Array.isArray(parsed.customPhrases) ? parsed.customPhrases : [],
      vocabMastered: Array.isArray(parsed.vocabMastered) ? parsed.vocabMastered : [],
      customVocab: Array.isArray(parsed.customVocab) ? parsed.customVocab : []
    };
    return refreshDailyCounters(merged, now);
  } catch {
    return defaults;
  }
}

export function saveState(state, storage = globalThis.localStorage) {
  try {
    storage?.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function refreshDailyCounters(state, now = new Date()) {
  const today = getTodayStr(now);
  if (!state.lastStudyDate) return state;

  const last = new Date(`${state.lastStudyDate}T00:00:00`);
  const curr = new Date(`${today}T00:00:00`);
  const diffDays = Math.round((curr - last) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    return state;
  }

  return {
    ...state,
    dailyXp: 0,
    hearts: state.maxHearts,
    streak: diffDays > 1 ? 0 : state.streak
  };
}

export function recordStudySession(state, xpEarned, now = new Date()) {
  const refreshed = refreshDailyCounters(state, now);
  const today = getTodayStr(now);
  let nextStreak = refreshed.streak;

  if (refreshed.lastStudyDate !== today) {
    if (!refreshed.lastStudyDate) {
      nextStreak = 1;
    } else {
      const last = new Date(`${refreshed.lastStudyDate}T00:00:00`);
      const curr = new Date(`${today}T00:00:00`);
      const diffDays = Math.round((curr - last) / (1000 * 60 * 60 * 24));
      nextStreak = diffDays === 1 ? refreshed.streak + 1 : 1;
    }
  }

  return {
    ...refreshed,
    xp: refreshed.xp + xpEarned,
    dailyXp: refreshed.dailyXp + xpEarned,
    lastStudyDate: today,
    streak: nextStreak
  };
}

export function getDaysUntilTrip(tripDateStr, now = new Date()) {
  if (!tripDateStr) return null;
  const today = new Date(`${getTodayStr(now)}T00:00:00`);
  const target = new Date(`${tripDateStr}T00:00:00`);
  if (Number.isNaN(target.getTime())) return null;
  return Math.round((target - today) / (1000 * 60 * 60 * 24));
}

export function exportStateJson(state) {
  return JSON.stringify(
    {
      app: 'StepUp English',
      exportedAt: new Date().toISOString(),
      data: state
    },
    null,
    2
  );
}

export function parseImportedState(jsonText, now = new Date()) {
  const parsed = JSON.parse(jsonText);
  const payload = parsed?.data && typeof parsed.data === 'object' ? parsed.data : parsed;
  if (!payload || typeof payload !== 'object' || typeof payload.xp !== 'number') {
    throw new Error('올바른 StepUp English 백업 파일이 아닙니다.');
  }
  const defaults = createInitialState(now);
  return refreshDailyCounters(
    {
      ...defaults,
      ...payload,
      settings: {
        ...defaults.settings,
        ...(payload.settings || {})
      },
      completedLessons: payload.completedLessons || {},
      questionStats: payload.questionStats || {},
      favoritePhrases: Array.isArray(payload.favoritePhrases) ? payload.favoritePhrases : [],
      customPhrases: Array.isArray(payload.customPhrases) ? payload.customPhrases : [],
      vocabMastered: Array.isArray(payload.vocabMastered) ? payload.vocabMastered : [],
      customVocab: Array.isArray(payload.customVocab) ? payload.customVocab : []
    },
    now
  );
}
