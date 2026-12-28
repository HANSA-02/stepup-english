import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { CURRICULUM, getAllLessons, getAllQuestions, getLessonById } from '../js/curriculum/index.js';
import {
  createInitialState,
  exportStateJson,
  getDaysUntilTrip,
  loadState,
  parseImportedState,
  recordStudySession,
  saveState
} from '../js/core/storage.js';
import {
  estimateLevelProgress,
  getDueReviewQuestions,
  getRecommendedNextLesson,
  getVancouverTrackLessons,
  updateQuestionSRS
} from '../js/core/srs.js';
import { normalizeEnglishText } from '../js/core/speech.js';
import { VANCOUVER_PHRASES } from '../js/data/phrasebook.js';
import { ENGLISH_VOCAB } from '../js/data/vocab.js';

// 1. Verify curriculum structure & integrity
assert.equal(CURRICULUM.length, 4, 'Should have 4 progressive stages');
const lessons = getAllLessons();
assert.ok(lessons.length >= 20, `Expected >=20 lessons, got ${lessons.length}`);

const lessonIds = new Set();
const questionIds = new Set();

for (const lesson of lessons) {
  assert.ok(!lessonIds.has(lesson.id), `Duplicate lesson id: ${lesson.id}`);
  lessonIds.add(lesson.id);
  assert.ok(lesson.questions.length >= 3, `Lesson ${lesson.id} should have at least 3 questions`);
  assert.ok(lesson.guide?.patterns?.length >= 2, `Lesson ${lesson.id} should have guide patterns`);

  for (const q of lesson.questions) {
    assert.ok(!questionIds.has(q.id), `Duplicate question id: ${q.id}`);
    questionIds.add(q.id);
    assert.ok(['choice', 'tile_order', 'listening', 'type_input', 'speaking'].includes(q.type), `Invalid type ${q.type}`);
    assert.ok(q.prompt && q.explanation, `Missing prompt/explanation in ${q.id}`);

    if (q.type === 'choice' || q.type === 'listening') {
      assert.ok(Array.isArray(q.options) && q.options.length >= 3, `Invalid options in ${q.id}`);
      assert.ok(Number.isInteger(q.answerIndex) && q.answerIndex >= 0 && q.answerIndex < q.options.length, `Invalid answerIndex in ${q.id}`);
    } else if (q.type === 'tile_order') {
      assert.ok(Array.isArray(q.answer) && q.answer.length >= 2, `Invalid answer array in ${q.id}`);
    } else if (q.type === 'type_input') {
      assert.ok(Array.isArray(q.acceptedAnswers) && q.acceptedAnswers.length >= 1, `Invalid acceptedAnswers in ${q.id}`);
    } else if (q.type === 'speaking') {
      assert.ok(q.stem && q.targetPhrase, `Missing stem/targetPhrase in ${q.id}`);
    }
  }
}

assert.equal(getAllQuestions().size, questionIds.size);
assert.ok(getLessonById('u1-l1'), 'Lookup u1-l1 works');
assert.ok(VANCOUVER_PHRASES.length >= 20, 'Phrasebook has >= 20 phrases');
assert.ok(ENGLISH_VOCAB.length >= 35, 'Vocab deck has >= 35 entries');
const vocabIds = new Set();
for (const v of ENGLISH_VOCAB) {
  assert.ok(!vocabIds.has(v.id), `Duplicate vocab id: ${v.id}`);
  vocabIds.add(v.id);
  assert.ok(v.word && v.meaning, `Missing word/meaning in ${v.id}`);
}

// 2. Verify storage, streak, D-Day, and JSON export/import
class MemoryStorage {
  constructor() { this.map = new Map(); }
  getItem(k) { return this.map.has(k) ? this.map.get(k) : null; }
  setItem(k, v) { this.map.set(k, String(v)); }
}

const mem = new MemoryStorage();
const day1 = new Date('2026-12-27T10:00:00+09:00');
let st = loadState(mem, day1);
assert.equal(st.xp, 0);
assert.equal(getDaysUntilTrip(st.vancouverTripDate, day1), 30);

st = recordStudySession(st, 20, day1);
assert.equal(st.xp, 20);
assert.equal(st.dailyXp, 20);
assert.equal(st.streak, 1);
saveState(st, mem);

const day2 = new Date('2026-12-28T11:00:00+09:00');
let stDay2 = loadState(mem, day2);
assert.equal(stDay2.dailyXp, 0);
assert.equal(stDay2.streak, 1);
stDay2 = recordStudySession(stDay2, 15, day2);
assert.equal(stDay2.streak, 2);
assert.equal(stDay2.xp, 35);

stDay2.vocabMastered = ['ev-1'];
const exported = exportStateJson(stDay2);
const imported = parseImportedState(exported, day2);
assert.equal(imported.xp, 35);
assert.equal(imported.streak, 2);
assert.deepEqual(imported.vocabMastered, ['ev-1']);

// 3. Verify SRS & Level / TOEIC estimation
let qStats = {};
qStats = updateQuestionSRS(qStats, 'u1-l1-q1', false, day1);
assert.equal(qStats['u1-l1-q1'].box, 1);
assert.equal(qStats['u1-l1-q1'].wrongCount, 1);

const dueNow = getDueReviewQuestions(qStats, day1);
assert.equal(dueNow.length, 1);

qStats = updateQuestionSRS(qStats, 'u1-l1-q1', true, day1);
assert.equal(qStats['u1-l1-q1'].box, 2);
assert.equal(getDueReviewQuestions(qStats, day1).length, 0);
assert.equal(getDueReviewQuestions(qStats, new Date('2026-12-29T10:00:00+09:00')).length, 1);

const emptyLevel = estimateLevelProgress(createInitialState(day1));
assert.equal(emptyLevel.estimatedToeic, 150);

const fullState = createInitialState(day1);
for (const l of lessons) {
  fullState.completedLessons[l.id] = { bestAccuracy: 1, attempts: 1 };
}
const fullLevel = estimateLevelProgress(fullState);
assert.ok(fullLevel.estimatedToeic >= 700, `Full curriculum should reach >=700, got ${fullLevel.estimatedToeic}`);

assert.ok(getRecommendedNextLesson(stDay2).id === 'u1-l1');
assert.ok(getVancouverTrackLessons(stDay2).totalCount >= 10);
assert.equal(normalizeEnglishText("I don't know!"), 'i dont know');

// 4. Verify Service Worker asset list points to real files
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const swSource = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
const matches = [...swSource.matchAll(/'(\.\/[^']+)'/g)].map((m) => m[1]);
for (const rel of matches) {
  if (rel === './') continue;
  const fullPath = path.join(root, rel.slice(2));
  assert.ok(fs.existsSync(fullPath), `Missing SW cached asset: ${rel}`);
}

console.log(`ALL CHECKS PASSED: ${lessons.length} lessons, ${questionIds.size} questions, ${VANCOUVER_PHRASES.length} phrases, ${matches.length} SW assets verified.`);
