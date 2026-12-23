export type Grade = 3 | 4 | 5;
export type Subject = 'tinhoc' | 'congnghe';
export type Semester = 1 | 2;
export type SemesterFilter = 'all' | 1 | 2;
export type Difficulty = 'easy' | 'medium' | 'hard';
export type QuestionType = 'mcq' | 'tf' | 'text' | 'match';

export interface KnowledgeLesson {
  id: string;
  title: string;
  points: string[];
  remember: string;
}

export interface KnowledgeTopic {
  id: string;
  semester: Semester;
  title: string;
  lessons: KnowledgeLesson[];
}

export interface QuickTip {
  label: string;
  detail: string;
}

export interface SubjectKnowledge {
  bookTitle: string;
  summary: string;
  quickTips: QuickTip[];
  topics: KnowledgeTopic[];
}

export interface QuestionOptionObject {
  text: string;
  visual?: string;
}

export type QuestionOption = string | QuestionOptionObject;

export interface BaseQuestion {
  id: number;
  semester: Semester;
  lesson: string;
  difficulty: Difficulty;
  type: QuestionType;
  question: string;
  questionVisual?: string;
  explanation: string;
}

export interface McqQuestion extends BaseQuestion {
  type: 'mcq';
  options: QuestionOption[];
  correct: number;
}

export interface TfQuestion extends BaseQuestion {
  type: 'tf';
  correct: boolean;
}

export interface TextQuestion extends BaseQuestion {
  type: 'text';
  correct: string;
  acceptedAnswers?: string[];
}

export interface MatchQuestion extends BaseQuestion {
  type: 'match';
  leftItems: string[];
  rightItems: string[];
  correct: Record<number, number>;
}

export type Question = McqQuestion | TfQuestion | TextQuestion | MatchQuestion;
