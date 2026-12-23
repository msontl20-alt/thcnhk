import type { Question } from '../types/curriculum';

const LESSON_PREFIX_REGEX = /^Bài\s+(\d+[AB]?)\s*:/i;

export function getLessonKey(lessonTitle: string): string | null {
  const match = lessonTitle.trim().match(LESSON_PREFIX_REGEX);
  if (!match) return null;
  return `BÀI ${match[1].toUpperCase()}`;
}

export function getQuestionsForLesson(allQuestions: Question[], lessonTitle: string): Question[] {
  const targetKey = getLessonKey(lessonTitle);
  if (targetKey) {
    return allQuestions.filter((q) => getLessonKey(q.lesson) === targetKey);
  }
  const normalized = lessonTitle.trim().toLowerCase();
  return allQuestions.filter((q) => q.lesson.trim().toLowerCase() === normalized);
}
