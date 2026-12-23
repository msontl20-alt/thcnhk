import type { Grade, Question, Subject } from '../types/curriculum';
import { questionsGrade3 } from './questionsGrade3';
import { questionsGrade4 } from './questionsGrade4';
import { questionsGrade5 } from './questionsGrade5';

export const questionBank: Record<Grade, Record<Subject, Question[]>> = {
  3: questionsGrade3,
  4: questionsGrade4,
  5: questionsGrade5,
};
