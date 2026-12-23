import type { Grade, Subject, SubjectKnowledge } from '../types/curriculum';
import { knowledgeGrade3 } from './knowledgeGrade3';
import { knowledgeGrade4 } from './knowledgeGrade4';
import { knowledgeGrade5 } from './knowledgeGrade5';

export const knowledgeBank: Record<Grade, Record<Subject, SubjectKnowledge>> = {
  3: knowledgeGrade3,
  4: knowledgeGrade4,
  5: knowledgeGrade5,
};
