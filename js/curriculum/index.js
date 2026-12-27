import { STAGE_1 } from './stage1-basics.js';
import { STAGE_2 } from './stage2-vancouver.js';
import { STAGE_3 } from './stage3-intermediate.js';
import { STAGE_4 } from './stage4-toeic700.js';

export const CURRICULUM = [STAGE_1, STAGE_2, STAGE_3, STAGE_4];

export function getAllLessons() {
  const list = [];
  for (const stage of CURRICULUM) {
    for (const unit of stage.units) {
      for (const lesson of unit.lessons) {
        list.push({
          ...lesson,
          stageId: stage.id,
          stageNumber: stage.number,
          stageTitle: stage.title,
          unitId: unit.id,
          unitTitle: unit.title,
          unitIcon: unit.icon
        });
      }
    }
  }
  return list;
}

export function getLessonById(lessonId) {
  return getAllLessons().find((l) => l.id === lessonId) || null;
}

export function getAllQuestions() {
  const map = new Map();
  for (const lesson of getAllLessons()) {
    for (const q of lesson.questions) {
      map.set(q.id, {
        ...q,
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        stageNumber: lesson.stageNumber,
        unitTitle: lesson.unitTitle
      });
    }
  }
  return map;
}
