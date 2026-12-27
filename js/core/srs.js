import { CURRICULUM, getAllLessons, getAllQuestions } from '../curriculum/index.js';
import { getTodayStr } from './storage.js';

const BOX_INTERVAL_DAYS = [0, 0, 1, 3, 7, 14];

export function addDays(dateStr, days) {
  const d = new Date(`${dateStr}T00:00:00`);
  d.setDate(d.getDate() + days);
  return getTodayStr(d);
}

export function updateQuestionSRS(questionStats, questionId, isCorrect, now = new Date()) {
  const today = getTodayStr(now);
  const prev = questionStats[questionId] || {
    box: 1,
    nextReviewDate: today,
    wrongCount: 0,
    rightCount: 0,
    lastAnsweredAt: null
  };

  let nextBox;
  if (isCorrect) {
    nextBox = Math.min(5, (prev.box || 1) + 1);
  } else {
    nextBox = 1;
  }

  const interval = isCorrect ? BOX_INTERVAL_DAYS[nextBox] : 0;
  return {
    ...questionStats,
    [questionId]: {
      box: nextBox,
      nextReviewDate: addDays(today, interval),
      wrongCount: prev.wrongCount + (isCorrect ? 0 : 1),
      rightCount: prev.rightCount + (isCorrect ? 1 : 0),
      lastAnsweredAt: now.toISOString()
    }
  };
}

export function getDueReviewQuestions(questionStats, now = new Date()) {
  const today = getTodayStr(now);
  const questionMap = getAllQuestions();
  const due = [];

  for (const [qId, stat] of Object.entries(questionStats || {})) {
    const q = questionMap.get(qId);
    if (!q) continue;
    const isDue = !stat.nextReviewDate || stat.nextReviewDate <= today;
    if (stat.wrongCount > 0 || isDue) {
      if (isDue) {
        due.push({ question: q, stat });
      }
    }
  }

  // Prioritize items with more mistakes and lower SRS box
  due.sort((a, b) => {
    if (a.stat.box !== b.stat.box) return a.stat.box - b.stat.box;
    return b.stat.wrongCount - a.stat.wrongCount;
  });

  return due;
}

export function getWeakQuestions(questionStats) {
  const questionMap = getAllQuestions();
  const list = [];
  for (const [qId, stat] of Object.entries(questionStats || {})) {
    if (stat.wrongCount > 0 && questionMap.has(qId)) {
      list.push({ question: questionMap.get(qId), stat });
    }
  }
  list.sort((a, b) => b.stat.wrongCount - a.stat.wrongCount || a.stat.box - b.stat.box);
  return list;
}

export function estimateLevelProgress(state) {
  const stageWeights = [
    { stageNumber: 1, baseMin: 150, gain: 130, label: '노베이스 탈출' },
    { stageNumber: 2, baseMin: 280, gain: 170, label: '밴쿠버 생존 회화' },
    { stageNumber: 3, baseMin: 450, gain: 150, label: '초중급 문법·회화' },
    { stageNumber: 4, baseMin: 600, gain: 165, label: '토익 700+ 실전' }
  ];

  let totalScore = 150;
  const stageBreakdown = [];

  for (const stage of CURRICULUM) {
    const lessons = stage.units.flatMap((u) => u.lessons);
    const total = lessons.length || 1;
    let completed = 0;
    let accuracySum = 0;

    for (const lesson of lessons) {
      const record = state.completedLessons?.[lesson.id];
      if (record) {
        completed += 1;
        accuracySum += record.bestAccuracy ?? 0.8;
      }
    }

    const ratio = completed / total;
    const avgAcc = completed > 0 ? accuracySum / completed : 0;
    const meta = stageWeights.find((w) => w.stageNumber === stage.number);
    const qualityFactor = completed > 0 ? 0.65 + 0.35 * avgAcc : 0;
    const earned = Math.round(meta.gain * ratio * qualityFactor);
    totalScore += earned;

    stageBreakdown.push({
      stageNumber: stage.number,
      title: stage.title,
      completed,
      total,
      percent: Math.round(ratio * 100)
    });
  }

  const estimatedToeic = Math.min(765, Math.max(150, totalScore));
  let rankLabel = '노베이스 입문';
  if (estimatedToeic >= 700) rankLabel = '토익 700+ 목표 달성권';
  else if (estimatedToeic >= 600) rankLabel = '토익 600점대 도약 중';
  else if (estimatedToeic >= 450) rankLabel = '초중급 회화·문법';
  else if (estimatedToeic >= 280) rankLabel = '밴쿠버 여행 생존 가능';

  return {
    estimatedToeic,
    rankLabel,
    stageBreakdown
  };
}

export function getRecommendedNextLesson(state) {
  const all = getAllLessons();
  // First recommend incomplete Stage 1/2 Vancouver-tagged lessons if user is just starting
  const nextIncomplete = all.find((l) => !state.completedLessons?.[l.id]);
  if (nextIncomplete) return nextIncomplete;
  return all[0];
}

export function getVancouverTrackLessons(state) {
  const all = getAllLessons().filter((l) => l.vancouverTag);
  const completedCount = all.filter((l) => state.completedLessons?.[l.id]).length;
  const nextLesson = all.find((l) => !state.completedLessons?.[l.id]) || all[0];
  return {
    lessons: all,
    completedCount,
    totalCount: all.length,
    nextLesson
  };
}
