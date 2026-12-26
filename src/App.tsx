/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Monitor,
  Cpu,
  ArrowLeft,
  Star,
  Award,
  ChevronRight,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Edit3,
  Link2,
  Zap,
  BarChart,
  Trophy,
  GraduationCap,
  Bookmark,
  Clock,
  Volume2,
  VolumeX,
  Play,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  Maximize2,
  Minimize2,
  User,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { questionBank } from './data/questions';
import { knowledgeBank } from './data/knowledge';
import { VisualElement } from './components/VisualElement';
import { KnowledgeView } from './components/KnowledgeView';
import { ResultProgressChart, type QuizAttemptRecord } from './components/ResultProgressChart';
import { Badges } from './components/Badges';
import { sounds } from './utils/audio';
import { getQuestionsForLesson } from './utils/lessonMatch';
import { SHOW_ONLY_SEMESTER_1 } from './config';
import type { Difficulty, Grade, Question, SemesterFilter, Subject } from './types/curriculum';

const RECENT_ATTEMPTS_KEY = 'kntt_recent_quiz_attempts';
const INCORRECT_QUESTIONS_KEY = 'kntt_incorrect_questions';
const STUDENT_PROFILE_KEY = 'kntt_student_profile';

interface StudentProfile {
  name: string;
  grade: Grade;
}

const loadSavedProfile = (): StudentProfile | null => {
  try {
    const saved = window.localStorage.getItem(STUDENT_PROFILE_KEY);
    if (!saved) return null;
    const parsed = JSON.parse(saved) as Partial<StudentProfile>;
    if (
      typeof parsed?.name === 'string' &&
      parsed.name.trim().length > 0 &&
      (parsed.grade === 3 || parsed.grade === 4 || parsed.grade === 5)
    ) {
      return { name: parsed.name.trim(), grade: parsed.grade };
    }
    return null;
  } catch {
    return null;
  }
};

const matchColors = [
  'bg-pink-100 border-pink-400 text-pink-800',
  'bg-cyan-100 border-cyan-400 text-cyan-800',
  'bg-lime-100 border-lime-400 text-lime-800',
  'bg-amber-100 border-amber-400 text-amber-800',
  'bg-fuchsia-100 border-fuchsia-400 text-fuchsia-800',
];

const subjectsInfo: Record<
  Subject,
  { title: string; subtitle: string; icon: React.ReactNode; color: string; shadow: string }
> = {
  tinhoc: {
    title: 'Tin Học',
    subtitle: 'Máy tính, Internet, Soạn thảo, Trình chiếu & Lập trình',
    icon: <Monitor size={32} />,
    color: 'bg-blue-600',
    shadow: 'shadow-blue-500/40',
  },
  congnghe: {
    title: 'Công Nghệ',
    subtitle: 'Công nghệ đời sống, An toàn, Trồng cây, Lắp ghép & Mô hình',
    icon: <Cpu size={32} />,
    color: 'bg-orange-600',
    shadow: 'shadow-orange-500/40',
  },
};

const screenVariants = {
  initial: { opacity: 0, y: 10, scale: 0.99 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -10, scale: 0.99 },
  transition: { duration: 0.35, ease: [0.23, 1, 0.32, 1] as const },
};

const containerVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
};

const questionVariants = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
  transition: { duration: 0.28, ease: 'easeInOut' as const },
};

type Screen = 'home' | 'subjects' | 'difficulty' | 'knowledge' | 'quiz' | 'result';
type QuizMode = 'difficulty' | 'lesson' | 'bookmarked' | 'incorrect_review';

const getQuestionTimeLimit = (question?: Question): number => {
  if (!question) return 30;
  switch (question.type) {
    case 'tf':
      return 20;
    case 'mcq':
      return 30;
    case 'text':
      return 40;
    case 'match':
      return 45;
    default:
      return 30;
  }
};

const formatCountdown = (seconds: number): string => {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

const formatAnswerDuration = (seconds?: number): string => {
  if (seconds === undefined) return '';
  if (seconds < 1) return `${seconds.toFixed(1)} giây`;
  return Number.isInteger(seconds) ? `${seconds} giây` : `${seconds.toFixed(1)} giây`;
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [selectedGrade, setSelectedGrade] = useState<Grade | null>(() => loadSavedProfile()?.grade ?? null);
  const [studentName, setStudentName] = useState<string>(() => loadSavedProfile()?.name ?? '');
  const [nameInput, setNameInput] = useState<string>(() => loadSavedProfile()?.name ?? '');
  const [draftGrade, setDraftGrade] = useState<Grade | null>(() => loadSavedProfile()?.grade ?? null);
  const [profileError, setProfileError] = useState<string>('');
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | null>(null);
  const [selectedLessonTitle, setSelectedLessonTitle] = useState<string | null>(null);
  const [quizMode, setQuizMode] = useState<QuizMode>('difficulty');
  const [focusedKnowledgeLesson, setFocusedKnowledgeLesson] = useState<string | null>(null);
  const [expandedDifficultyLessons, setExpandedDifficultyLessons] = useState<Record<string, boolean>>({});
  const [semesterFilter, setSemesterFilter] = useState<SemesterFilter>(SHOW_ONLY_SEMESTER_1 ? 1 : 'all');

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, unknown>>({});
  const [questions, setQuestions] = useState<Question[]>([]);

  const [activeMatchLeft, setActiveMatchLeft] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [bookmarkedIds, setBookmarkedIds] = useState<number[]>([]);
  const [resultFilter, setResultFilter] = useState<'all' | 'bookmarked' | 'incorrect'>('all');

  const [timeLeft, setTimeLeft] = useState(30);
  const [answerTimes, setAnswerTimes] = useState<Record<number, number>>({});
  const [timedOutQuestions, setTimedOutQuestions] = useState<Record<number, boolean>>({});
  const questionStartRef = useRef<number>(Date.now());
  const [recentAttempts, setRecentAttempts] = useState<QuizAttemptRecord[]>(() => {
    try {
      const saved = window.localStorage.getItem(RECENT_ATTEMPTS_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [incorrectQuestionIds, setIncorrectQuestionIds] = useState<number[]>(() => {
    try {
      const saved = window.localStorage.getItem(INCORRECT_QUESTIONS_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed)
        ? parsed.filter((id): id is number => typeof id === 'number' && Number.isFinite(id))
        : [];
    } catch {
      return [];
    }
  });
  const [currentAttemptId, setCurrentAttemptId] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState<boolean>(() => sounds.isMuted());
  const [isFullscreen, setIsFullscreen] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    const doc = document as Document & { webkitFullscreenElement?: Element | null };
    return Boolean(document.fullscreenElement || doc.webkitFullscreenElement);
  });

  const toggleSound = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    sounds.setMuted(nextMuted);
  };

  useEffect(() => {
    const syncFullscreenState = () => {
      const doc = document as Document & { webkitFullscreenElement?: Element | null };
      setIsFullscreen(Boolean(document.fullscreenElement || doc.webkitFullscreenElement));
    };

    document.addEventListener('fullscreenchange', syncFullscreenState);
    document.addEventListener('webkitfullscreenchange', syncFullscreenState);
    return () => {
      document.removeEventListener('fullscreenchange', syncFullscreenState);
      document.removeEventListener('webkitfullscreenchange', syncFullscreenState);
    };
  }, []);

  const toggleFullscreen = async () => {
    const doc = document as Document & {
      webkitFullscreenElement?: Element | null;
      webkitExitFullscreen?: () => Promise<void> | void;
    };
    const root = document.documentElement as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void> | void;
    };

    try {
      const activeElement = document.fullscreenElement || doc.webkitFullscreenElement;
      if (activeElement) {
        if (typeof document.exitFullscreen === 'function') {
          await document.exitFullscreen();
        } else if (typeof doc.webkitExitFullscreen === 'function') {
          await doc.webkitExitFullscreen();
        }
      } else {
        if (typeof root.requestFullscreen === 'function') {
          await root.requestFullscreen();
        } else if (typeof root.webkitRequestFullscreen === 'function') {
          await root.webkitRequestFullscreen();
        }
      }
    } catch {
      // Ignore fullscreen rejection if blocked by browser or embedded iframe permissions
    }
  };

  useEffect(() => {
    if (currentScreen !== 'quiz' || showFeedback || questions.length === 0) return;

    const intervalId = window.setInterval(() => {
      setTimeLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [currentScreen, showFeedback, currentQuestionIndex, questions.length]);

  useEffect(() => {
    if (currentScreen !== 'quiz' || showFeedback || questions.length === 0 || timeLeft !== 0) {
      return;
    }
    const currentQ = questions[currentQuestionIndex];
    if (!currentQ) return;

    const limit = getQuestionTimeLimit(currentQ);
    setTimedOutQuestions((prev) => ({ ...prev, [currentQuestionIndex]: true }));
    setAnswerTimes((prev) => ({ ...prev, [currentQuestionIndex]: limit }));
    updateIncorrectHistory(currentQ.id, false);
    setShowFeedback(true);
    sounds.playTimeUp();
  }, [timeLeft, currentScreen, showFeedback, currentQuestionIndex, questions]);

  useEffect(() => {
    if (currentScreen !== 'result') {
      try {
        confetti.reset();
      } catch {
        // Ignore cleanup errors
      }
      return;
    }

    const total = questions.length;
    const isPerfect = total > 0 && questions.every((_, idx) => checkAnswer(idx));
    if (!isPerfect) return;

    const colors = ['#4f46e5', '#10b981', '#f59e0b', '#ec4899', '#06b6d4'];
    const timers: number[] = [];

    try {
      void confetti({
        particleCount: 80,
        spread: 75,
        origin: { y: 0.55 },
        colors,
        disableForReducedMotion: true,
      });

      timers.push(
        window.setTimeout(() => {
          void confetti({
            particleCount: 55,
            angle: 60,
            spread: 60,
            origin: { x: 0.1, y: 0.65 },
            colors,
            disableForReducedMotion: true,
          });
          void confetti({
            particleCount: 55,
            angle: 120,
            spread: 60,
            origin: { x: 0.9, y: 0.65 },
            colors,
            disableForReducedMotion: true,
          });
        }, 250)
      );
    } catch {
      // Ignore confetti canvas errors in restricted environments
    }

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [currentScreen, currentAttemptId]);

  const updateIncorrectHistory = (questionId: number, isCorrect: boolean) => {
    setIncorrectQuestionIds((prev) => {
      const exists = prev.includes(questionId);
      if (isCorrect && !exists) return prev;
      if (!isCorrect && exists) return prev;
      const next = isCorrect
        ? prev.filter((id) => id !== questionId)
        : [...prev, questionId];
      try {
        window.localStorage.setItem(INCORRECT_QUESTIONS_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota or private mode errors
      }
      return next;
    });
  };

  const goHome = () => {
    setCurrentScreen('home');
    setNameInput(studentName);
    setDraftGrade(selectedGrade);
    setProfileError('');
    setSelectedSubject(null);
    setSelectedDifficulty(null);
    setSelectedLessonTitle(null);
    setQuizMode('difficulty');
    setFocusedKnowledgeLesson(null);
    setExpandedDifficultyLessons({});
    setSemesterFilter(SHOW_ONLY_SEMESTER_1 ? 1 : 'all');
  };

  const handleStartReview = (e?: React.FormEvent) => {
    e?.preventDefault();
    const trimmedName = nameInput.trim();
    if (!trimmedName) {
      setProfileError('Em hãy nhập tên của mình trước khi bắt đầu nhé!');
      return;
    }
    if (!draftGrade) {
      setProfileError('Em hãy chọn khối lớp (Lớp 3, 4 hoặc 5) nhé!');
      return;
    }
    setProfileError('');
    setStudentName(trimmedName);
    try {
      window.localStorage.setItem(
        STUDENT_PROFILE_KEY,
        JSON.stringify({ name: trimmedName, grade: draftGrade })
      );
    } catch {
      // Ignore storage quota or private mode errors
    }
    goToSubjects(draftGrade);
  };

  const goToSubjects = (grade: Grade) => {
    setSelectedGrade(grade);
    setSelectedLessonTitle(null);
    setQuizMode('difficulty');
    setFocusedKnowledgeLesson(null);
    setExpandedDifficultyLessons({});
    setCurrentScreen('subjects');
  };

  const goToDifficulty = (subject: Subject) => {
    setSelectedSubject(subject);
    setSelectedLessonTitle(null);
    setQuizMode('difficulty');
    setFocusedKnowledgeLesson(null);
    setExpandedDifficultyLessons({});
    setCurrentScreen('difficulty');
  };

  const getFilteredPool = (
    grade: Grade | null = selectedGrade,
    subject: Subject | null = selectedSubject,
    sem: SemesterFilter = semesterFilter
  ): Question[] => {
    if (!grade || !subject) return [];
    const all = questionBank[grade]?.[subject] ?? [];
    if (SHOW_ONLY_SEMESTER_1) return all.filter((q) => q.semester === 1);
    if (sem === 'all') return all;
    return all.filter((q) => q.semester === sem);
  };

  const startQuiz = (difficulty: Difficulty) => {
    setQuizMode('difficulty');
    setSelectedDifficulty(difficulty);
    setSelectedLessonTitle(null);
    const pool = [...getFilteredPool()];

    // Shuffle randomly first
    pool.sort(() => Math.random() - 0.5);

    let chosen: Question[] = [];
    if (difficulty === 'easy') {
      const easyFirst = pool.filter((q) => q.difficulty === 'easy');
      const rest = pool.filter((q) => q.difficulty !== 'easy');
      chosen = [...easyFirst, ...rest].slice(0, Math.min(10, pool.length));
    } else if (difficulty === 'medium') {
      const medOrEasy = pool.filter((q) => q.difficulty === 'medium' || q.difficulty === 'easy');
      const hard = pool.filter((q) => q.difficulty === 'hard');
      chosen = [...medOrEasy, ...hard].slice(0, Math.min(20, pool.length));
    } else {
      // Hard mode: include all questions in the selected scope, putting hard questions upfront mixed naturally
      const hard = pool.filter((q) => q.difficulty === 'hard');
      const others = pool.filter((q) => q.difficulty !== 'hard');
      chosen = [...hard, ...others].slice(0, Math.min(30, pool.length));
      chosen.sort(() => Math.random() - 0.5);
    }

    setQuestions(chosen);
    setCurrentQuestionIndex(0);
    setUserAnswers({});
    setActiveMatchLeft(null);
    setShowFeedback(false);
    setBookmarkedIds([]);
    setResultFilter('all');
    setTimeLeft(getQuestionTimeLimit(chosen[0]));
    setAnswerTimes({});
    setTimedOutQuestions({});
    questionStartRef.current = Date.now();
    setCurrentScreen('quiz');
  };

  const startLessonQuiz = (lessonTitle: string) => {
    if (!selectedGrade || !selectedSubject) return;
    const allSubjectQuestions = SHOW_ONLY_SEMESTER_1
      ? (questionBank[selectedGrade]?.[selectedSubject] ?? []).filter((q) => q.semester === 1)
      : questionBank[selectedGrade]?.[selectedSubject] ?? [];
    const lessonQuestions = [...getQuestionsForLesson(allSubjectQuestions, lessonTitle)];
    if (lessonQuestions.length === 0) return;

    lessonQuestions.sort(() => Math.random() - 0.5);

    setQuizMode('lesson');
    setSelectedLessonTitle(lessonTitle);
    setSelectedDifficulty(null);
    setQuestions(lessonQuestions);
    setCurrentQuestionIndex(0);
    setUserAnswers({});
    setActiveMatchLeft(null);
    setShowFeedback(false);
    setBookmarkedIds([]);
    setResultFilter('all');
    setTimeLeft(getQuestionTimeLimit(lessonQuestions[0]));
    setAnswerTimes({});
    setTimedOutQuestions({});
    questionStartRef.current = Date.now();
    setCurrentScreen('quiz');
  };

  const startIncorrectReviewQuiz = () => {
    const wrongQuestions = [...getFilteredPool().filter((q) => incorrectQuestionIds.includes(q.id))];
    if (wrongQuestions.length === 0) return;

    wrongQuestions.sort(() => Math.random() - 0.5);

    setQuizMode('incorrect_review');
    setSelectedLessonTitle(null);
    setSelectedDifficulty(null);
    setQuestions(wrongQuestions);
    setCurrentQuestionIndex(0);
    setUserAnswers({});
    setActiveMatchLeft(null);
    setShowFeedback(false);
    setBookmarkedIds([]);
    setResultFilter('all');
    setTimeLeft(getQuestionTimeLimit(wrongQuestions[0]));
    setAnswerTimes({});
    setTimedOutQuestions({});
    questionStartRef.current = Date.now();
    setCurrentScreen('quiz');
  };

  const toggleBookmark = (questionId: number) => {
    setBookmarkedIds((prev) =>
      prev.includes(questionId) ? prev.filter((id) => id !== questionId) : [...prev, questionId]
    );
  };

  const startBookmarkedQuiz = () => {
    const bookmarkedQuestions = questions.filter((q) => bookmarkedIds.includes(q.id));
    if (bookmarkedQuestions.length === 0) return;
    setQuizMode('bookmarked');
    setQuestions(bookmarkedQuestions);
    setCurrentQuestionIndex(0);
    setUserAnswers({});
    setActiveMatchLeft(null);
    setShowFeedback(false);
    setResultFilter('all');
    setTimeLeft(getQuestionTimeLimit(bookmarkedQuestions[0]));
    setAnswerTimes({});
    setTimedOutQuestions({});
    questionStartRef.current = Date.now();
    setCurrentScreen('quiz');
  };

  const retryCurrentSession = () => {
    if (selectedLessonTitle) {
      startLessonQuiz(selectedLessonTitle);
      return;
    }
    if (quizMode === 'incorrect_review') {
      const remainingWrong = getFilteredPool().filter((q) => incorrectQuestionIds.includes(q.id));
      if (remainingWrong.length > 0) {
        startIncorrectReviewQuiz();
        return;
      }
      const replaySet = [...questions].sort(() => Math.random() - 0.5);
      if (replaySet.length === 0) return;
      setQuestions(replaySet);
      setCurrentQuestionIndex(0);
      setUserAnswers({});
      setActiveMatchLeft(null);
      setShowFeedback(false);
      setResultFilter('all');
      setTimeLeft(getQuestionTimeLimit(replaySet[0]));
      setAnswerTimes({});
      setTimedOutQuestions({});
      questionStartRef.current = Date.now();
      setCurrentScreen('quiz');
      return;
    }
    if (quizMode === 'bookmarked') {
      startBookmarkedQuiz();
      return;
    }
    startQuiz(selectedDifficulty || 'easy');
  };

  const checkAnswer = (index: number, answerOverride?: unknown): boolean => {
    const q = questions[index];
    if (answerOverride === undefined && timedOutQuestions[index]) return false;
    const answer = answerOverride !== undefined ? answerOverride : userAnswers[index];
    if (!q || answer === undefined) return false;

    if (q.type === 'mcq' || q.type === 'tf') {
      return answer === q.correct;
    }

    if (q.type === 'text') {
      const normalizedUser = String(answer).trim().toLowerCase();
      if (!normalizedUser) return false;
      if (normalizedUser === q.correct.trim().toLowerCase()) return true;
      if (q.acceptedAnswers) {
        return q.acceptedAnswers.some((acc) => acc.trim().toLowerCase() === normalizedUser);
      }
      return false;
    }

    if (q.type === 'match') {
      const userMap = answer as Record<number, number>;
      const correctKeys = Object.keys(q.correct);
      if (!userMap || Object.keys(userMap).length !== correctKeys.length) {
        return false;
      }
      return correctKeys.every((k) => {
        const keyNum = Number(k);
        return userMap[keyNum] === q.correct[keyNum];
      });
    }

    return false;
  };

  const recordCurrentAnswerTime = (q: Question) => {
    const limit = getQuestionTimeLimit(q);
    const elapsedSec = Math.min(limit, Math.max(0.1, Math.round((Date.now() - questionStartRef.current) / 100) / 10));
    setAnswerTimes((prev) => ({ ...prev, [currentQuestionIndex]: elapsedSec }));
  };

  const handleAnswer = (answerValue: unknown) => {
    const currentQ = questions[currentQuestionIndex];
    if (!currentQ) return;
    if (showFeedback) return;

    const newAnswers = {
      ...userAnswers,
      [currentQuestionIndex]: answerValue,
    };
    setUserAnswers(newAnswers);

    if (currentQ.type === 'mcq' || currentQ.type === 'tf') {
      recordCurrentAnswerTime(currentQ);
      const isCorrect = checkAnswer(currentQuestionIndex, answerValue);
      updateIncorrectHistory(currentQ.id, isCorrect);
      if (isCorrect) sounds.playCorrect();
      else sounds.playIncorrect();
      setShowFeedback(true);
    }
  };

  const handleMatchRightClick = (rightIdx: number) => {
    if (activeMatchLeft !== null) {
      const currentAnswerObj = (userAnswers[currentQuestionIndex] as Record<number, number>) || {};
      const newMatch: Record<number, number> = { ...currentAnswerObj };

      Object.keys(newMatch).forEach((key) => {
        const keyNum = Number(key);
        if (newMatch[keyNum] === rightIdx) delete newMatch[keyNum];
      });

      newMatch[activeMatchLeft] = rightIdx;
      handleAnswer(newMatch);
      setActiveMatchLeft(null);
    }
  };

  const handleNext = () => {
    const currentQ = questions[currentQuestionIndex];
    if (!showFeedback) {
      if (currentQ) recordCurrentAnswerTime(currentQ);
      const isCorrect = checkAnswer(currentQuestionIndex);
      if (currentQ) updateIncorrectHistory(currentQ.id, isCorrect);
      if (isCorrect) sounds.playCorrect();
      else sounds.playIncorrect();
      setShowFeedback(true);
      return;
    }

    if (currentQuestionIndex < questions.length - 1) {
      const nextIdx = currentQuestionIndex + 1;
      setCurrentQuestionIndex(nextIdx);
      setTimeLeft(getQuestionTimeLimit(questions[nextIdx]));
      questionStartRef.current = Date.now();
      setActiveMatchLeft(null);
      setShowFeedback(false);
    } else {
      if (selectedGrade && selectedSubject && questions.length > 0) {
        const finalScore = questions.reduce((acc, _, idx) => acc + (checkAnswer(idx) ? 1 : 0), 0);
        const totalTime = questions.reduce((sum, _, idx) => sum + (answerTimes[idx] ?? 0), 0);
        const avgTime = totalTime / questions.length;
        const attemptId = `attempt-${Date.now()}`;
        const newAttempt: QuizAttemptRecord = {
          id: attemptId,
          studentName: studentName || undefined,
          grade: selectedGrade,
          subject: selectedSubject,
          score: finalScore,
          total: questions.length,
          avgTime: Number(avgTime.toFixed(1)),
          totalTime: Math.round(totalTime),
          createdAt: Date.now(),
        };
        setCurrentAttemptId(attemptId);
        setRecentAttempts((prev) => {
          const next = [...prev, newAttempt].slice(-6);
          try {
            window.localStorage.setItem(RECENT_ATTEMPTS_KEY, JSON.stringify(next));
          } catch {
            // Ignore localStorage quota/privacy errors
          }
          return next;
        });
      }
      setCurrentScreen('result');
    }
  };

  const quizHotkeysRef = useRef<{
    onSelectMcqOption: (idx: number) => boolean;
    onConfirmOrNext: () => boolean;
  }>({
    onSelectMcqOption: () => false,
    onConfirmOrNext: () => false,
  });

  quizHotkeysRef.current = {
    onSelectMcqOption: (idx: number) => {
      const currentQ = questions[currentQuestionIndex];
      if (!currentQ || currentQ.type !== 'mcq' || showFeedback) return false;
      if (idx < 0 || idx >= currentQ.options.length) return false;
      handleAnswer(idx);
      return true;
    },
    onConfirmOrNext: () => {
      const currentQ = questions[currentQuestionIndex];
      if (!currentQ) return false;
      const currentAnswer = userAnswers[currentQuestionIndex];
      let answered = false;
      if (currentQ.type === 'mcq' || currentQ.type === 'tf') {
        answered = currentAnswer !== undefined;
      } else if (currentQ.type === 'text') {
        answered = typeof currentAnswer === 'string' && currentAnswer.trim().length > 0;
      } else if (currentQ.type === 'match') {
        const map = currentAnswer as Record<number, number> | undefined;
        answered = !!map && Object.keys(map).length === currentQ.leftItems.length;
      }
      if (!answered && !showFeedback) return false;
      handleNext();
      return true;
    },
  };

  useEffect(() => {
    if (currentScreen !== 'quiz') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;

      const target = e.target as HTMLElement | null;
      const tagName = target?.tagName;
      const isEditable =
        tagName === 'INPUT' ||
        tagName === 'TEXTAREA' ||
        tagName === 'SELECT' ||
        Boolean(target?.isContentEditable);

      if (e.key === '1' || e.key === '2' || e.key === '3' || e.key === '4') {
        if (isEditable) return;
        const optionIdx = Number(e.key) - 1;
        if (quizHotkeysRef.current.onSelectMcqOption(optionIdx)) {
          e.preventDefault();
        }
        return;
      }

      if (e.key === 'Enter') {
        const focusedButton = target?.closest('button');
        if (focusedButton && focusedButton.id !== 'next-btn') return;
        if (quizHotkeysRef.current.onConfirmOrNext()) {
          e.preventDefault();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentScreen]);

  const calculateScore = () => {
    let score = 0;
    questions.forEach((_, index) => {
      if (checkAnswer(index)) score++;
    });
    return score;
  };

  const semesterLabel =
    semesterFilter === 'all' ? 'Cả năm' : semesterFilter === 1 ? 'Học kì 1' : 'Học kì 2';

  const renderHome = () => (
    <motion.div
      key="home"
      initial="initial"
      animate="animate"
      exit="exit"
      variants={screenVariants}
      className="flex flex-col items-center justify-center min-h-[80vh] space-y-8 px-4 py-10"
    >
      <div className="text-center space-y-4 max-w-2xl">
        <p className="text-sm font-bold text-indigo-600 tracking-wide">
          {SHOW_ONLY_SEMESTER_1
            ? 'Bộ sách Kết nối tri thức với cuộc sống · Học kì 1'
            : 'Bộ sách Kết nối tri thức với cuộc sống · Học kì 1 & Học kì 2'}
        </p>
        <h1 className="text-4xl md:text-5xl font-extrabold text-indigo-900 tracking-tight text-balance">
          {SHOW_ONLY_SEMESTER_1
            ? 'Ôn Tập Học Kì 1 Tin Học & Công Nghệ'
            : 'Ôn Tập Cả Năm Tin Học & Công Nghệ'}
        </h1>
        <p className="text-lg text-slate-600 font-medium">
          {studentName
            ? `Chào mừng ${studentName} quay lại! Kiểm tra tên, chọn khối lớp và bắt đầu ôn tập nhé.`
            : 'Tổng hợp đầy đủ kiến thức trọng tâm và bộ câu hỏi luyện tập theo từng bài học. Nhập tên và chọn khối lớp của em nhé!'}
        </p>
      </div>

      <motion.form
        onSubmit={handleStartReview}
        variants={itemVariants}
        initial="initial"
        animate="animate"
        className="w-full max-w-4xl bg-white/95 rounded-3xl p-6 md:p-8 shadow-xl border border-indigo-100 space-y-6"
      >
        <div className="space-y-2">
          <label
            htmlFor="student-name-input"
            className="flex items-center gap-2 text-sm font-extrabold text-indigo-900"
          >
            <User size={18} className="text-indigo-600" />
            <span>1. Nhập tên của em</span>
          </label>
          <input
            id="student-name-input"
            type="text"
            value={nameInput}
            maxLength={40}
            autoComplete="name"
            onChange={(e) => {
              setNameInput(e.target.value);
              if (profileError) setProfileError('');
            }}
            placeholder="Ví dụ: Nguyễn Minh An"
            className="w-full px-4 py-3.5 text-base md:text-lg font-semibold text-slate-800 bg-indigo-50/40 border-2 border-indigo-100 rounded-2xl focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all placeholder:text-slate-400 placeholder:font-normal"
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-extrabold text-indigo-900">
            <GraduationCap size={18} className="text-indigo-600" />
            <span>2. Chọn khối lớp ôn tập</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {([3, 4, 5] as Grade[]).map((grade) => {
              const isSelected = draftGrade === grade;
              const tinCount = questionBank[grade].tinhoc.filter((q) => !SHOW_ONLY_SEMESTER_1 || q.semester === 1).length;
              const cnCount = questionBank[grade].congnghe.filter((q) => !SHOW_ONLY_SEMESTER_1 || q.semester === 1).length;
              const tinLessons = knowledgeBank[grade].tinhoc.topics
                .filter((t) => !SHOW_ONLY_SEMESTER_1 || t.semester === 1)
                .reduce((a, t) => a + t.lessons.length, 0);
              const cnLessons = knowledgeBank[grade].congnghe.topics
                .filter((t) => !SHOW_ONLY_SEMESTER_1 || t.semester === 1)
                .reduce((a, t) => a + t.lessons.length, 0);

              return (
                <motion.button
                  type="button"
                  id={`grade-${grade}`}
                  key={grade}
                  aria-pressed={isSelected}
                  onClick={() => {
                    setDraftGrade(grade);
                    if (profileError) setProfileError('');
                  }}
                  whileHover={{ scale: 1.02, translateY: -3 }}
                  whileTap={{ scale: 0.98 }}
                  className={`group relative rounded-2xl p-6 transition-all duration-200 border-2 text-left cursor-pointer ${
                    isSelected
                      ? 'bg-indigo-50/80 border-indigo-600 border-b-4 shadow-md ring-4 ring-indigo-100'
                      : 'bg-white border-indigo-100 border-b-4 border-b-indigo-200 hover:border-indigo-400 shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-indigo-600">Tiểu học KNTT</span>
                    {isSelected ? (
                      <CheckCircle2 size={22} className="text-indigo-600" />
                    ) : (
                      <Star
                        size={20}
                        className="text-amber-400 opacity-60 group-hover:opacity-100 transition-opacity"
                        fill="currentColor"
                      />
                    )}
                  </div>
                  <h2 className="text-3xl font-black text-indigo-800 mb-1.5">Lớp {grade}</h2>
                  <p className="text-slate-600 font-medium text-xs sm:text-sm tabular-nums">
                    {tinLessons + cnLessons} bài kiến thức · {tinCount + cnCount} câu hỏi {SHOW_ONLY_SEMESTER_1 ? 'Học kì 1' : 'cả năm'}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>

        {profileError && (
          <p
            id="profile-error"
            role="alert"
            className="text-sm font-bold text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2.5 text-center"
          >
            {profileError}
          </p>
        )}

        <div className="flex justify-center pt-1">
          <motion.button
            id="start-review-btn"
            type="submit"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white text-lg font-extrabold rounded-full shadow-lg hover:shadow-indigo-500/40 transition-all cursor-pointer whitespace-nowrap"
          >
            <span>Bắt đầu ôn tập</span>
            <ChevronRight size={20} />
          </motion.button>
        </div>
      </motion.form>
    </motion.div>
  );

  const renderSubjects = () => (
    <motion.div
      key="subjects"
      initial="initial"
      animate="animate"
      exit="exit"
      variants={screenVariants}
      className="flex flex-col items-center min-h-[80vh] pt-10 px-4 pb-12"
    >
      <div className="w-full max-w-4xl flex justify-between items-center mb-10 gap-4">
        <button
          id="back-btn"
          onClick={goHome}
          className="flex items-center text-indigo-700 hover:text-indigo-900 bg-white/80 hover:bg-white px-4 py-2.5 rounded-xl font-bold border border-indigo-100 shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="mr-2" size={18} /> Quay lại
        </button>
        <h2 className="text-2xl md:text-3xl font-extrabold text-indigo-900">
          Khối Lớp {selectedGrade}
        </h2>
      </div>

      <h3 className="text-2xl font-bold text-center text-indigo-900 mb-8">
        {studentName ? `${studentName} ơi, hôm nay em muốn ôn môn gì?` : 'Hôm nay em muốn ôn môn gì?'}
      </h3>

      <motion.div
        variants={containerVariants}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl"
      >
        {(Object.entries(subjectsInfo) as [Subject, (typeof subjectsInfo)[Subject]][]).map(([key, subject]) => {
          const qCount = selectedGrade
            ? questionBank[selectedGrade][key].filter((q) => !SHOW_ONLY_SEMESTER_1 || q.semester === 1).length
            : 0;
          const lCount = selectedGrade
            ? knowledgeBank[selectedGrade][key].topics
                .filter((t) => !SHOW_ONLY_SEMESTER_1 || t.semester === 1)
                .reduce((a, t) => a + t.lessons.length, 0)
            : 0;

          return (
            <motion.button
              variants={itemVariants}
              id={`subject-${key}`}
              key={key}
              onClick={() => goToDifficulty(key)}
              whileHover={{ scale: 1.02, translateY: -6 }}
              className={`${subject.color} text-white rounded-3xl p-8 shadow-lg hover:${subject.shadow} transition-all duration-300 flex flex-col items-center text-center space-y-4 cursor-pointer`}
            >
              <div className="bg-white/20 p-4 rounded-2xl">{subject.icon}</div>
              <span className="text-3xl font-bold">{subject.title}</span>
              <p className="text-sm text-white/90 leading-relaxed max-w-xs">{subject.subtitle}</p>
              <div className="text-xs font-semibold text-white/85 pt-1 tabular-nums">
                {lCount} bài học · {qCount} câu hỏi {SHOW_ONLY_SEMESTER_1 ? 'Học kì 1' : 'cả năm'}
              </div>
            </motion.button>
          );
        })}
      </motion.div>
    </motion.div>
  );

  const renderDifficulty = () => {
    if (!selectedGrade || !selectedSubject) return null;
    const pool = getFilteredPool();
    const allSubjectQuestions = questionBank[selectedGrade]?.[selectedSubject] ?? [];
    const incorrectPool = pool.filter((q) => incorrectQuestionIds.includes(q.id));
    const allSubjectIncorrectCount = allSubjectQuestions.filter((q) =>
      incorrectQuestionIds.includes(q.id)
    ).length;
    const easyCount = Math.min(10, pool.length);
    const mediumCount = Math.min(20, pool.length);
    const hardCount = Math.min(30, pool.length);
    const visibleTopics = knowledgeBank[selectedGrade][selectedSubject].topics.filter((topic) =>
      SHOW_ONLY_SEMESTER_1 ? topic.semester === 1 : semesterFilter === 'all' || topic.semester === semesterFilter
    );
    const lessonTotal = knowledgeBank[selectedGrade][selectedSubject].topics
      .filter((topic) => !SHOW_ONLY_SEMESTER_1 || topic.semester === 1)
      .reduce((a, t) => a + t.lessons.length, 0);

    return (
      <motion.div
        key="difficulty"
        initial="initial"
        animate="animate"
        exit="exit"
        variants={screenVariants}
        className="flex flex-col items-center min-h-[80vh] pt-8 px-4 pb-14"
      >
        <div className="w-full max-w-4xl flex justify-between items-center mb-8 gap-4">
          <button
            id="back-to-subjects"
            onClick={() => setCurrentScreen('subjects')}
            className="flex items-center text-indigo-700 hover:text-indigo-900 bg-white/80 hover:bg-white px-4 py-2.5 rounded-xl font-bold border border-indigo-100 shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="mr-2" size={18} /> Quay lại
          </button>
          <div className="text-right">
            <div className="text-xs font-semibold text-slate-500">Khối Lớp {selectedGrade}</div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-indigo-900">
              {subjectsInfo[selectedSubject].title}
            </h2>
          </div>
        </div>

        {/* Full-Year Knowledge Review Banner */}
        <div className="w-full max-w-4xl bg-white rounded-3xl p-6 md:p-7 border border-indigo-100 shadow-sm mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
              <GraduationCap size={26} />
            </div>
            <div>
              <div className="text-xs font-semibold text-indigo-600 mb-1">
                Kiến thức trọng tâm · {lessonTotal} bài học {SHOW_ONLY_SEMESTER_1 ? 'Học kì 1' : 'cả năm'}
              </div>
              <h3 className="text-xl font-extrabold text-slate-900">
                Ôn tập lý thuyết theo sách giáo khoa KNTT
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                {SHOW_ONLY_SEMESTER_1
                  ? 'Xem tóm tắt từng bài học và phần ghi nhớ Học kì 1 trước khi làm bài tập.'
                  : 'Xem tóm tắt từng bài học và phần ghi nhớ Học kì 1 & Học kì 2 trước khi làm bài tập.'}
              </p>
            </div>
          </div>

          <button
            id="open-knowledge-btn"
            onClick={() => {
              setFocusedKnowledgeLesson(null);
              setCurrentScreen('knowledge');
            }}
            className="px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-sm transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookOpen size={18} />
            <span>Xem toàn bộ SGK</span>
          </button>
        </div>

        {/* Semester Filter & Quiz Challenges */}
        <div className="w-full max-w-4xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-2xl font-bold text-indigo-900">Thử thách trắc nghiệm</h3>
            <p className="text-sm text-slate-600">
              Đang chọn phạm vi: <span className="font-bold text-indigo-700">{semesterLabel}</span> ({pool.length} câu hỏi)
            </p>
          </div>

          {!SHOW_ONLY_SEMESTER_1 && (
            <div className="inline-flex items-center p-1 bg-white border border-indigo-100 rounded-xl shadow-sm self-start">
              {(
                [
                  { value: 'all', label: 'Cả năm' },
                  { value: 1, label: 'Học kì 1' },
                  { value: 2, label: 'Học kì 2' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.value}
                  onClick={() => setSemesterFilter(tab.value)}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    semesterFilter === tab.value
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-indigo-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <motion.div
          variants={containerVariants}
          initial="initial"
          animate="animate"
          className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl"
        >
          <motion.button
            variants={itemVariants}
            whileHover={{ scale: 1.03, translateY: -6 }}
            onClick={() => startQuiz('easy')}
            className="bg-emerald-600 text-white rounded-3xl p-8 shadow-lg hover:shadow-emerald-500/40 transition-all duration-300 flex flex-col items-center space-y-4 cursor-pointer"
          >
            <div className="bg-white/20 p-4 rounded-2xl">
              <Zap size={32} />
            </div>
            <span className="text-2xl font-bold">Dễ</span>
            <p className="text-center text-emerald-50 font-medium tabular-nums">
              {easyCount} câu hỏi ngẫu nhiên
            </p>
          </motion.button>

          <motion.button
            variants={itemVariants}
            whileHover={{ scale: 1.03, translateY: -6 }}
            onClick={() => startQuiz('medium')}
            className="bg-amber-500 text-white rounded-3xl p-8 shadow-lg hover:shadow-amber-500/40 transition-all duration-300 flex flex-col items-center space-y-4 cursor-pointer"
          >
            <div className="bg-white/20 p-4 rounded-2xl">
              <BarChart size={32} />
            </div>
            <span className="text-2xl font-bold">Trung bình</span>
            <p className="text-center text-amber-50 font-medium tabular-nums">
              {mediumCount} câu hỏi ngẫu nhiên
            </p>
          </motion.button>

          <motion.button
            variants={itemVariants}
            whileHover={{ scale: 1.03, translateY: -6 }}
            onClick={() => startQuiz('hard')}
            className="bg-rose-600 text-white rounded-3xl p-8 shadow-lg hover:shadow-rose-500/40 transition-all duration-300 flex flex-col items-center space-y-4 cursor-pointer"
          >
            <div className="bg-white/20 p-4 rounded-2xl">
              <Trophy size={32} />
            </div>
            <span className="text-2xl font-bold">Khó &amp; Vận dụng</span>
            <p className="text-center text-rose-50 font-medium tabular-nums">
              {hardCount === pool.length ? `Tất cả (${hardCount} câu hỏi)` : `${hardCount} câu hỏi tổng hợp`}
            </p>
          </motion.button>
        </motion.div>

        {/* Review Incorrect Answers Mode */}
        <div
          className={`w-full max-w-4xl mt-6 rounded-3xl p-5 md:p-6 border shadow-sm transition-colors flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
            incorrectPool.length > 0
              ? 'bg-white border-rose-200'
              : 'bg-slate-50/90 border-slate-200'
          }`}
        >
          <div className="flex items-start gap-4">
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                incorrectPool.length > 0
                  ? 'bg-rose-50 text-rose-600'
                  : 'bg-slate-200/80 text-slate-400'
              }`}
            >
              <RotateCcw size={24} />
            </div>
            <div>
              <h4 className="text-lg font-extrabold text-slate-900">
                Ôn tập câu trả lời sai
              </h4>
              <p className="text-sm text-slate-600 mt-1 leading-relaxed tabular-nums">
                {incorrectPool.length > 0
                  ? `Có ${incorrectPool.length} câu hỏi em từng làm sai hoặc hết giờ (${semesterLabel}). Trả lời đúng lại sẽ tự động gỡ khỏi danh sách cần ôn.`
                  : !SHOW_ONLY_SEMESTER_1 && allSubjectIncorrectCount > 0
                  ? `Không có câu sai nào trong phạm vi ${semesterLabel}. Em có ${allSubjectIncorrectCount} câu sai ở học kì khác — chọn "Cả năm" để ôn tập.`
                  : 'Chưa có câu trả lời sai nào được lưu. Khi em làm sai hoặc hết giờ, câu hỏi sẽ xuất hiện tại đây để ôn lại.'}
              </p>
            </div>
          </div>

          <button
            id="review-incorrect-btn"
            type="button"
            disabled={incorrectPool.length === 0}
            onClick={startIncorrectReviewQuiz}
            className={`px-5 py-3 font-bold rounded-xl transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 tabular-nums ${
              incorrectPool.length > 0
                ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-sm cursor-pointer'
                : 'bg-slate-200 text-slate-500 cursor-not-allowed'
            }`}
          >
            <RotateCcw size={18} />
            <span>
              {incorrectPool.length > 0
                ? `Ôn tập câu sai (${incorrectPool.length})`
                : 'Ôn tập câu trả lời sai'}
            </span>
          </button>
        </div>

        {/* Per-lesson Knowledge Review & Practice Section */}
        <section
          aria-labelledby="lesson-sets-heading"
          className="w-full max-w-4xl mt-12 space-y-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h3 id="lesson-sets-heading" className="text-2xl font-bold text-indigo-900">
                Ôn kiến thức &amp; Luyện tập theo từng bài học (SGK)
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Mở xem nhanh kiến thức trọng tâm SGK của từng bài và làm bài tập ngay bên cạnh ({visibleTopics.reduce((acc, t) => acc + t.lessons.length, 0)} bài · {semesterLabel})
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {visibleTopics.map((topic) => (
              <div
                key={topic.id}
                className="bg-white rounded-3xl p-5 md:p-6 border border-indigo-100 shadow-sm space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <h4 className="text-base md:text-lg font-extrabold text-slate-900">{topic.title}</h4>
                  <span className="text-xs font-semibold text-slate-500 tabular-nums">
                    Học kì {topic.semester} · {topic.lessons.length} bài
                  </span>
                </div>

                <div className="space-y-3">
                  {topic.lessons.map((lesson) => {
                    const lessonQuestions = getQuestionsForLesson(allSubjectQuestions, lesson.title);
                    const count = lessonQuestions.length;
                    const isKnowledgeOpen = !!expandedDifficultyLessons[lesson.id];

                    return (
                      <div
                        key={lesson.id}
                        className={`rounded-2xl border transition-colors overflow-hidden ${
                          isKnowledgeOpen
                            ? 'border-indigo-300 bg-indigo-50/25'
                            : 'border-slate-200 bg-slate-50/60 hover:border-indigo-200'
                        }`}
                      >
                        <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="min-w-0 space-y-1">
                            <div className="text-sm md:text-base font-bold text-slate-900 leading-snug">
                              {lesson.title}
                            </div>
                            <div className="text-xs font-medium text-slate-500 tabular-nums">
                              {lesson.points.length} ý trọng tâm SGK · {count} câu hỏi luyện tập
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              id={`lesson-knowledge-toggle-${lesson.id}`}
                              type="button"
                              aria-expanded={isKnowledgeOpen}
                              onClick={() =>
                                setExpandedDifficultyLessons((prev) => ({
                                  ...prev,
                                  [lesson.id]: !prev[lesson.id],
                                }))
                              }
                              className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                isKnowledgeOpen
                                  ? 'bg-indigo-100 text-indigo-900 border-indigo-300'
                                  : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
                              }`}
                            >
                              <BookOpen size={14} />
                              <span>{isKnowledgeOpen ? 'Thu gọn' : 'Ôn kiến thức'}</span>
                              {isKnowledgeOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                            </button>

                            <button
                              id={`lesson-quiz-${lesson.id}`}
                              type="button"
                              disabled={count === 0}
                              onClick={() => startLessonQuiz(lesson.title)}
                              className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 px-3.5 py-2 rounded-xl shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed tabular-nums"
                            >
                              <Play size={13} fill="currentColor" />
                              <span>Luyện tập ({count})</span>
                            </button>
                          </div>
                        </div>

                        <AnimatePresence initial={false}>
                          {isKnowledgeOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.22 }}
                              className="border-t border-indigo-100 bg-white"
                            >
                              <div className="p-4 md:p-5 space-y-3">
                                <ul className="space-y-2 text-slate-700 text-sm leading-relaxed list-disc pl-5">
                                  {lesson.points.map((point, pIdx) => (
                                    <li key={pIdx}>{point}</li>
                                  ))}
                                </ul>

                                <div className="p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 flex items-start gap-2.5">
                                  <Lightbulb size={18} className="text-amber-600 shrink-0 mt-0.5" />
                                  <p className="text-sm text-slate-800 leading-relaxed">
                                    <span className="font-bold text-amber-800">Ghi nhớ: </span>
                                    {lesson.remember}
                                  </p>
                                </div>

                                <div className="flex justify-end pt-1">
                                  <button
                                    type="button"
                                    disabled={count === 0}
                                    onClick={() => startLessonQuiz(lesson.title)}
                                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-indigo-700 hover:text-white bg-indigo-50 hover:bg-indigo-600 border border-indigo-200 hover:border-indigo-600 px-4 py-2 rounded-xl transition-colors whitespace-nowrap cursor-pointer tabular-nums"
                                  >
                                    <Play size={14} fill="currentColor" />
                                    <span>Làm ngay {count} câu hỏi bài này</span>
                                  </button>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      </motion.div>
    );
  };

  const renderQuiz = () => {
    const question = questions[currentQuestionIndex];
    if (!question) return null;

    const qType = question.type;
    const currentAnswer = userAnswers[currentQuestionIndex];

    let isAnswered = false;
    if (qType === 'mcq' || qType === 'tf') {
      isAnswered = currentAnswer !== undefined;
    } else if (qType === 'text') {
      isAnswered = typeof currentAnswer === 'string' && currentAnswer.trim().length > 0;
    } else if (qType === 'match') {
      const map = currentAnswer as Record<number, number> | undefined;
      isAnswered = !!map && Object.keys(map).length === question.leftItems.length;
    }

    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    const ringSize = 58;
    const ringStrokeWidth = 4.5;
    const ringRadius = (ringSize - ringStrokeWidth) / 2;
    const ringCircumference = 2 * Math.PI * ringRadius;
    const ringDashOffset = ringCircumference - (progress / 100) * ringCircumference;
    const isUrgent = !showFeedback && timeLeft > 0 && timeLeft <= 5;
    const isWarning = !showFeedback && timeLeft > 5 && timeLeft <= 10;
    const isTimeOut = !!timedOutQuestions[currentQuestionIndex];
    const currentDuration = answerTimes[currentQuestionIndex];

    return (
      <motion.div
        key="quiz"
        initial="initial"
        animate="animate"
        exit="exit"
        variants={screenVariants}
        className="flex flex-col items-center min-h-[80vh] pt-6 pb-12 px-4 w-full max-w-4xl mx-auto"
      >
        <div className="w-full mb-8">
          <div className="flex flex-wrap sm:flex-nowrap justify-between items-center mb-4 gap-3">
            <button
              onClick={() => setCurrentScreen('difficulty')}
              className="flex items-center gap-2 text-indigo-700 font-bold bg-white/80 hover:bg-white px-3.5 py-2 rounded-xl border border-indigo-100 shadow-sm transition cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft size={18} />
              <span className="text-sm">Thoát</span>
            </button>
            <div className="text-sm font-semibold text-slate-600 hidden md:block truncate">
              Lớp {selectedGrade} · {selectedSubject && subjectsInfo[selectedSubject].title} ·{' '}
              {quizMode === 'incorrect_review'
                ? `Ôn tập câu trả lời sai (${semesterLabel})`
                : selectedLessonTitle || semesterLabel}
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <motion.div
                id="quiz-timer"
                role="timer"
                aria-live="off"
                animate={isUrgent ? { scale: [1, 1.05, 1] } : { scale: 1 }}
                transition={isUrgent ? { duration: 0.7, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.2 }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border font-bold text-sm sm:text-base tabular-nums whitespace-nowrap shrink-0 transition-colors ${
                  isTimeOut
                    ? 'bg-rose-50 text-rose-700 border-rose-300'
                    : showFeedback
                    ? 'bg-slate-100 text-slate-700 border-slate-200'
                    : isUrgent
                    ? 'bg-rose-50 text-rose-700 border-rose-300 shadow-sm'
                    : isWarning
                    ? 'bg-amber-50 text-amber-800 border-amber-300'
                    : 'bg-white text-indigo-800 border-indigo-200 shadow-sm'
                }`}
              >
                <Clock size={16} className="shrink-0" />
                <span>{isTimeOut ? 'Hết giờ' : formatCountdown(timeLeft)}</span>
              </motion.div>

              <div
                id="quiz-question-progress"
                role="progressbar"
                aria-valuenow={currentQuestionIndex + 1}
                aria-valuemin={1}
                aria-valuemax={questions.length}
                aria-label={`Câu ${currentQuestionIndex + 1} trên ${questions.length}`}
                className="relative inline-flex items-center justify-center shrink-0"
                style={{ width: ringSize, height: ringSize }}
              >
                <svg
                  width={ringSize}
                  height={ringSize}
                  viewBox={`0 0 ${ringSize} ${ringSize}`}
                  className="-rotate-90"
                  aria-hidden="true"
                >
                  <circle
                    cx={ringSize / 2}
                    cy={ringSize / 2}
                    r={ringRadius}
                    fill="#ffffff"
                    stroke="#e0e7ff"
                    strokeWidth={ringStrokeWidth}
                  />
                  <motion.circle
                    cx={ringSize / 2}
                    cy={ringSize / 2}
                    r={ringRadius}
                    fill="transparent"
                    stroke="#4f46e5"
                    strokeWidth={ringStrokeWidth}
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    initial={false}
                    animate={{ strokeDashoffset: ringDashOffset }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center leading-none tabular-nums pointer-events-none">
                  <span className="text-[10px] font-bold text-indigo-500">Câu</span>
                  <span className="text-xs font-extrabold text-indigo-900 mt-0.5">
                    {currentQuestionIndex + 1}/{questions.length}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full bg-indigo-200 rounded-full h-3">
            <div
              className="bg-indigo-600 h-3 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestionIndex}
            variants={questionVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="bg-white w-full rounded-3xl shadow-xl p-6 md:p-10 border border-indigo-100 border-t-8 border-t-indigo-500 mb-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
                <span>Học kì {question.semester}</span>
                <span aria-hidden="true">·</span>
                <span className="text-indigo-700">{question.lesson}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {qType === 'mcq' && 'Chọn đáp án đúng nhất'}
                  {qType === 'tf' && 'Phán đoán Đúng hay Sai'}
                  {qType === 'text' && 'Điền từ hoặc số thích hợp'}
                  {qType === 'match' && 'Nối cặp tương ứng'}
                </span>
              </div>

              <button
                id="bookmark-btn"
                type="button"
                onClick={() => toggleBookmark(question.id)}
                aria-pressed={bookmarkedIds.includes(question.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  bookmarkedIds.includes(question.id)
                    ? 'bg-amber-50 text-amber-800 border-amber-300 shadow-sm'
                    : 'bg-slate-50 hover:bg-amber-50 text-slate-600 hover:text-amber-700 border-slate-200 hover:border-amber-200'
                }`}
              >
                <Bookmark
                  size={15}
                  fill={bookmarkedIds.includes(question.id) ? 'currentColor' : 'none'}
                />
                <span>{bookmarkedIds.includes(question.id) ? 'Đã đánh dấu' : 'Đánh dấu'}</span>
              </button>
            </div>

            <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-6 leading-snug">
              {question.question}
            </h3>

            {question.questionVisual && (
              <div className="mb-8 py-6 bg-gray-50 border border-gray-200 rounded-2xl flex justify-center items-center shadow-inner overflow-hidden relative">
                <VisualElement type={question.questionVisual} />
              </div>
            )}

            {question.type === 'mcq' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {question.options.map((opt, idx) => {
                  const isSelected = currentAnswer === idx;
                  const optText = typeof opt === 'string' ? opt : opt.text;
                  const optVisual = typeof opt === 'object' && opt.visual ? opt.visual : null;

                  return (
                    <motion.button
                      id={`opt-${idx}`}
                      key={idx}
                      whileHover={!showFeedback ? { scale: 1.01 } : {}}
                      whileTap={!showFeedback ? { scale: 0.98 } : {}}
                      animate={
                        showFeedback && idx === question.correct
                          ? {
                              scale: [1, 1.03, 1],
                              boxShadow: [
                                '0 0 0px rgba(34, 197, 94, 0)',
                                '0 0 20px rgba(34, 197, 94, 0.4)',
                                '0 0 0px rgba(34, 197, 94, 0)',
                              ],
                            }
                          : {}
                      }
                      transition={
                        showFeedback && idx === question.correct
                          ? { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
                          : { duration: 0.2 }
                      }
                      onClick={() => handleAnswer(idx)}
                      disabled={showFeedback}
                      className={`relative p-5 rounded-2xl text-left text-base md:text-lg font-semibold transition-all duration-200 border-2 flex flex-col justify-center overflow-hidden cursor-pointer
                        ${
                          isSelected && !showFeedback
                            ? 'border-indigo-600 bg-indigo-50 text-indigo-800 shadow-md ring-4 ring-indigo-100'
                            : ''
                        }
                        ${
                          showFeedback && idx === question.correct
                            ? 'border-green-500 bg-green-50 text-green-800 shadow-sm ring-4 ring-green-100'
                            : ''
                        }
                        ${
                          showFeedback && isSelected && idx !== question.correct
                            ? 'border-red-500 bg-red-50 text-red-800 shadow-sm'
                            : ''
                        }
                        ${
                          !isSelected && (!showFeedback || idx !== question.correct)
                            ? 'border-gray-200 bg-white hover:border-indigo-300 hover:bg-gray-50 text-gray-700 hover:shadow-sm'
                            : ''
                        }
                        ${showFeedback ? 'cursor-default' : ''}
                      `}
                    >
                      {showFeedback && idx === question.correct && (
                        <motion.div
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="absolute top-2 right-2 bg-green-500 text-white rounded-full p-1 shadow-sm"
                        >
                          <CheckCircle2 size={16} />
                        </motion.div>
                      )}
                      {showFeedback && isSelected && idx !== question.correct && (
                        <motion.div
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 shadow-sm"
                        >
                          <XCircle size={16} />
                        </motion.div>
                      )}
                      {!showFeedback && isSelected && (
                        <motion.div
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="absolute top-2 right-2 bg-indigo-600 text-white rounded-full p-1 shadow-sm"
                        >
                          <CheckCircle2 size={16} />
                        </motion.div>
                      )}
                      {optVisual && (
                        <div className="mb-4 mt-2 w-full flex justify-center">
                          <VisualElement type={optVisual} />
                        </div>
                      )}
                      <div className="flex items-center w-full">
                        <span
                          className={`inline-block shrink-0 w-8 h-8 text-center leading-8 border-2 rounded-full mr-3 text-sm font-bold transition-colors
                          ${showFeedback && idx === question.correct ? 'bg-green-500 border-green-500 text-white' : ''}
                          ${showFeedback && isSelected && idx !== question.correct ? 'bg-red-500 border-red-500 text-white' : ''}
                          ${!showFeedback && isSelected ? 'bg-indigo-600 border-indigo-600 text-white' : ''}
                          ${
                            (!showFeedback && !isSelected) || (showFeedback && idx !== question.correct && !isSelected)
                              ? 'bg-white border-gray-200 text-gray-500'
                              : ''
                          }
                        `}
                        >
                          {['A', 'B', 'C', 'D'][idx]}
                        </span>
                        <span>{optText}</span>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            )}

            {question.type === 'tf' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.button
                  id="tf-true"
                  whileHover={!showFeedback ? { scale: 1.02 } : {}}
                  whileTap={!showFeedback ? { scale: 0.98 } : {}}
                  animate={
                    showFeedback && question.correct === true
                      ? {
                          scale: [1, 1.03, 1],
                          boxShadow: [
                            '0 0 0px rgba(34, 197, 94, 0)',
                            '0 0 25px rgba(34, 197, 94, 0.4)',
                            '0 0 0px rgba(34, 197, 94, 0)',
                          ],
                        }
                      : {}
                  }
                  transition={
                    showFeedback && question.correct === true
                      ? { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
                      : { duration: 0.2 }
                  }
                  onClick={() => handleAnswer(true)}
                  disabled={showFeedback}
                  className={`group p-6 rounded-2xl text-2xl font-black transition-all border-4 flex items-center justify-center space-x-3 cursor-pointer
                    ${currentAnswer === true && !showFeedback ? 'border-green-500 bg-green-50 text-green-700 shadow-md ring-4 ring-green-100' : ''}
                    ${showFeedback && question.correct === true ? 'border-green-500 bg-green-50 text-green-700 shadow-md ring-4 ring-green-100' : ''}
                    ${showFeedback && currentAnswer === true && question.correct !== true ? 'border-red-500 bg-red-50 text-red-700 shadow-md ring-4 ring-red-100' : ''}
                    ${!showFeedback && currentAnswer !== true ? 'border-gray-200 bg-white hover:border-green-300 hover:bg-green-50 text-gray-600' : ''}
                    ${showFeedback && currentAnswer !== true && question.correct !== true ? 'border-gray-200 bg-white text-gray-400 opacity-60' : ''}
                    ${showFeedback ? 'cursor-default' : ''}
                  `}
                >
                  <CheckCircle2
                    size={32}
                    className={
                      currentAnswer === true || (showFeedback && question.correct === true)
                        ? 'text-green-600'
                        : 'text-gray-400 group-hover:text-green-400 transition-colors'
                    }
                  />
                  <span>ĐÚNG</span>
                </motion.button>
                <motion.button
                  id="tf-false"
                  whileHover={!showFeedback ? { scale: 1.02 } : {}}
                  whileTap={!showFeedback ? { scale: 0.98 } : {}}
                  animate={
                    showFeedback && question.correct === false
                      ? {
                          scale: [1, 1.03, 1],
                          boxShadow: [
                            '0 0 0px rgba(34, 197, 94, 0)',
                            '0 0 25px rgba(34, 197, 94, 0.4)',
                            '0 0 0px rgba(34, 197, 94, 0)',
                          ],
                        }
                      : {}
                  }
                  transition={
                    showFeedback && question.correct === false
                      ? { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
                      : { duration: 0.2 }
                  }
                  onClick={() => handleAnswer(false)}
                  disabled={showFeedback}
                  className={`group p-6 rounded-2xl text-2xl font-black transition-all border-4 flex items-center justify-center space-x-3 cursor-pointer
                    ${currentAnswer === false && !showFeedback ? 'border-red-500 bg-red-50 text-red-700 shadow-md ring-4 ring-red-100' : ''}
                    ${showFeedback && question.correct === false ? 'border-green-500 bg-green-50 text-green-700 shadow-md ring-4 ring-green-100' : ''}
                    ${showFeedback && currentAnswer === false && question.correct !== false ? 'border-red-500 bg-red-50 text-red-700 shadow-md ring-4 ring-red-100' : ''}
                    ${!showFeedback && currentAnswer !== false ? 'border-gray-200 bg-white hover:border-red-300 hover:bg-red-50 text-gray-600' : ''}
                    ${showFeedback && currentAnswer !== false && question.correct !== false ? 'border-gray-200 bg-white text-gray-400 opacity-60' : ''}
                    ${showFeedback ? 'cursor-default' : ''}
                  `}
                >
                  <XCircle
                    size={32}
                    className={
                      currentAnswer === false || (showFeedback && question.correct === false)
                        ? 'text-red-600'
                        : 'text-gray-400 group-hover:text-red-400 transition-colors'
                    }
                  />
                  <span>SAI</span>
                </motion.button>
              </div>
            )}

            {question.type === 'text' && (
              <div className="flex flex-col items-center py-6 w-full">
                <motion.div
                  animate={
                    showFeedback
                      ? checkAnswer(currentQuestionIndex)
                        ? { scale: [1, 1.05, 1], y: [0, -5, 0] }
                        : { x: [-5, 5, -5, 5, 0] }
                      : currentAnswer
                      ? { scale: [1, 1.02, 1] }
                      : {}
                  }
                  transition={{ duration: showFeedback ? 0.4 : 0.3 }}
                  className="relative w-full max-w-lg mb-4"
                >
                  <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                    <Edit3 className="text-indigo-400" />
                  </div>
                  <input
                    id="text-answer"
                    type="text"
                    value={(currentAnswer as string) || ''}
                    onChange={(e) => handleAnswer(e.target.value)}
                    disabled={showFeedback}
                    placeholder="Gõ câu trả lời của em vào đây..."
                    className={`w-full pl-12 pr-4 py-4 text-xl md:text-2xl font-bold text-center border-4 rounded-3xl focus:ring-4 outline-none transition-all shadow-inner
                      ${
                        showFeedback
                          ? checkAnswer(currentQuestionIndex)
                            ? 'border-green-400 bg-green-50 text-green-900'
                            : 'border-red-400 bg-red-50 text-red-900'
                          : 'border-indigo-200 focus:border-indigo-600 focus:ring-indigo-100 bg-indigo-50/30 text-indigo-900'
                      }`}
                    autoComplete="off"
                  />
                </motion.div>
                <div className="flex flex-col items-center">
                  <p className="mb-4 text-sm text-gray-500 italic text-center">
                    * Không cần viết hoa, hệ thống tự động nhận diện chữ và số!
                  </p>
                  {isAnswered && !showFeedback && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center space-x-2 text-indigo-700 font-bold bg-indigo-50 px-4 py-2 rounded-full border border-indigo-200 shadow-sm"
                    >
                      <CheckCircle2 size={18} />
                      <span>Đã nhập câu trả lời — nhấn Kiểm tra!</span>
                    </motion.div>
                  )}
                </div>
              </div>
            )}

            {question.type === 'match' && (
              <div className="flex flex-col">
                <p className="text-gray-500 italic mb-6 text-center">
                  Hướng dẫn: Bấm chọn 1 ô bên TRÁI, sau đó bấm 1 ô bên PHẢI để nối cặp tương ứng.
                </p>
                <div className="flex justify-between gap-4 md:gap-8">
                  <div className="w-1/2 flex flex-col gap-3">
                    {question.leftItems.map((item, idx) => {
                      const matchMap = currentAnswer as Record<number, number> | undefined;
                      const isMatched = matchMap && matchMap[idx] !== undefined;
                      const isActive = activeMatchLeft === idx;
                      const styleClass = isMatched
                        ? matchColors[idx % matchColors.length]
                        : 'bg-white border-gray-200 hover:border-gray-300 text-gray-700';

                      return (
                        <button
                          id={`match-left-${idx}`}
                          key={`left-${idx}`}
                          onClick={() => !showFeedback && setActiveMatchLeft(isActive ? null : idx)}
                          disabled={showFeedback}
                          className={`relative p-4 rounded-xl text-left font-bold transition-all border-2 cursor-pointer
                            ${styleClass}
                            ${isActive ? 'ring-4 ring-indigo-300 transform scale-[1.02] z-10' : ''}
                            ${showFeedback ? 'cursor-default' : ''}
                          `}
                        >
                          <span className="inline-block w-6 h-6 text-center leading-6 bg-white/70 rounded mr-2 text-sm shadow-sm">
                            {idx + 1}
                          </span>
                          {item}
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex flex-col justify-center text-gray-300">
                    <Link2 size={32} />
                  </div>
                  <div className="w-1/2 flex flex-col gap-3">
                    {question.rightItems.map((item, idx) => {
                      const matchMap = currentAnswer as Record<number, number> | undefined;
                      const matchedLeftIndex = matchMap
                        ? Object.keys(matchMap).find((key) => matchMap[Number(key)] === idx)
                        : undefined;
                      const isMatched = matchedLeftIndex !== undefined;
                      const styleClass = isMatched
                        ? matchColors[parseInt(matchedLeftIndex!, 10) % matchColors.length]
                        : 'bg-white border-gray-200 text-gray-700';

                      return (
                        <button
                          id={`match-right-${idx}`}
                          key={`right-${idx}`}
                          onClick={() => !showFeedback && handleMatchRightClick(idx)}
                          disabled={showFeedback}
                          className={`relative p-4 rounded-xl text-left font-bold transition-all border-2
                            ${styleClass}
                            ${activeMatchLeft !== null && !isMatched && !showFeedback ? 'hover:border-indigo-400 hover:bg-indigo-50 cursor-pointer' : ''}
                            ${activeMatchLeft === null && !isMatched ? 'cursor-not-allowed opacity-80' : ''}
                            ${showFeedback ? 'cursor-default' : ''}
                          `}
                        >
                          {isMatched && (
                            <span className="inline-block w-6 h-6 text-center leading-6 bg-white/70 rounded mr-2 text-sm shadow-sm">
                              {parseInt(matchedLeftIndex!, 10) + 1}
                            </span>
                          )}
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {showFeedback && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mt-8 p-6 rounded-2xl border-2 ${
                  checkAnswer(currentQuestionIndex)
                    ? 'bg-green-50 border-green-300'
                    : 'bg-red-50 border-red-300'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="mt-0.5 shrink-0">
                    {checkAnswer(currentQuestionIndex) ? (
                      <CheckCircle2 className="text-green-600" size={30} />
                    ) : (
                      <XCircle className="text-red-600" size={30} />
                    )}
                  </div>
                  <div className="w-full">
                    <h4
                      className={`text-xl font-bold mb-1 flex flex-wrap items-center gap-x-2 ${
                        checkAnswer(currentQuestionIndex) ? 'text-green-800' : 'text-red-800'
                      }`}
                    >
                      <span>
                        {isTimeOut
                          ? studentName
                            ? `Hết giờ rồi, ${studentName} ơi!`
                            : 'Hết giờ rồi em ơi!'
                          : checkAnswer(currentQuestionIndex)
                          ? studentName
                            ? `Chính xác! Giỏi lắm, ${studentName}!`
                            : 'Chính xác! Giỏi lắm!'
                          : studentName
                          ? `Chưa đúng rồi, ${studentName} cố lên nhé!`
                          : 'Chưa đúng rồi em ơi!'}
                      </span>
                      {!isTimeOut && currentDuration !== undefined && (
                        <span className="text-sm font-semibold opacity-80 tabular-nums">
                          · Trả lời trong {formatAnswerDuration(currentDuration)}
                        </span>
                      )}
                    </h4>
                    {!checkAnswer(currentQuestionIndex) && (
                      <div className="text-red-800 font-medium mb-2">
                        {question.type === 'mcq' && (
                          <p>
                            Đáp án đúng là:{' '}
                            <span className="font-bold underline">
                              {typeof question.options[question.correct] === 'string'
                                ? (question.options[question.correct] as string)
                                : (question.options[question.correct] as { text: string }).text}
                            </span>
                          </p>
                        )}
                        {question.type === 'tf' && (
                          <p>
                            Đáp án đúng là:{' '}
                            <span className="font-bold underline">{question.correct ? 'ĐÚNG' : 'SAI'}</span>
                          </p>
                        )}
                        {question.type === 'text' && (
                          <p>
                            Đáp án đúng là: <span className="font-bold underline">{question.correct}</span>
                          </p>
                        )}
                        {question.type === 'match' && (
                          <div className="mt-2 space-y-1 text-sm bg-white/70 p-3 rounded-xl border border-red-200">
                            <p className="font-bold text-red-900">Các cặp nối đúng:</p>
                            {question.leftItems.map((left, idx) => (
                              <div key={idx} className="text-slate-800">
                                <span className="font-bold">{idx + 1}. {left}</span> ➔{' '}
                                <span className="font-semibold text-green-700">
                                  {question.rightItems[question.correct[idx]]}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                    {question.explanation && (
                      <div className="mt-2 text-gray-700 border-t border-gray-200/80 pt-2 text-sm md:text-base">
                        <span className="font-bold text-indigo-800">Giải thích: </span>
                        {question.explanation}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>

        <button
          id="next-btn"
          onClick={handleNext}
          disabled={!isAnswered && !showFeedback}
          className={`flex items-center px-8 py-4 rounded-full text-xl font-bold shadow-lg transition-all whitespace-nowrap
            ${
              isAnswered || showFeedback
                ? (showFeedback ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-green-500 hover:bg-green-600') +
                  ' text-white hover:scale-105 hover:shadow-indigo-500/40 cursor-pointer'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed opacity-70'
            }`}
        >
          {!showFeedback ? 'Kiểm tra' : currentQuestionIndex === questions.length - 1 ? 'Hoàn thành' : 'Tiếp tục'}
          <ChevronRight className="ml-2" />
        </button>
        <p className="hidden sm:flex items-center justify-center gap-3 text-xs font-medium text-slate-500 mt-3">
          {qType === 'mcq' && (
            <>
              <span className="inline-flex items-center gap-1">
                Nhấn{' '}
                <kbd className="px-1.5 py-0.5 bg-white border border-slate-300 rounded text-[11px] font-bold text-slate-700 shadow-2xs">
                  1
                </kbd>
                –
                <kbd className="px-1.5 py-0.5 bg-white border border-slate-300 rounded text-[11px] font-bold text-slate-700 shadow-2xs">
                  {question.options.length}
                </kbd>{' '}
                chọn A–{['A', 'B', 'C', 'D'][question.options.length - 1] || 'D'}
              </span>
              <span aria-hidden="true">·</span>
            </>
          )}
          <span className="inline-flex items-center gap-1">
            Nhấn{' '}
            <kbd className="px-1.5 py-0.5 bg-white border border-slate-300 rounded text-[11px] font-bold text-slate-700 shadow-2xs">
              Enter
            </kbd>{' '}
            để {!showFeedback ? 'kiểm tra' : currentQuestionIndex === questions.length - 1 ? 'hoàn thành' : 'tiếp tục'}
          </span>
        </p>
      </motion.div>
    );
  };

  const renderResult = () => {
    const score = calculateScore();
    const total = questions.length;
    const isPerfect = score === total && total > 0;
    const bookmarkedQuestions = questions.filter((q) => bookmarkedIds.includes(q.id));
    const incorrectCount = total - score;
    const totalTimeSpent = questions.reduce((sum, _, idx) => sum + (answerTimes[idx] ?? 0), 0);
    const avgTimePerQuestion = total > 0 ? totalTimeSpent / total : 0;

    const filteredReviewItems = questions
      .map((q, i) => ({ q, i, isCorrect: checkAnswer(i), isBookmarked: bookmarkedIds.includes(q.id) }))
      .filter((item) => {
        if (resultFilter === 'bookmarked') return item.isBookmarked;
        if (resultFilter === 'incorrect') return !item.isCorrect;
        return true;
      });

    return (
      <motion.div
        key="result"
        initial="initial"
        animate="animate"
        exit="exit"
        variants={screenVariants}
        className="flex flex-col items-center min-h-[80vh] pt-10 px-4 w-full max-w-4xl mx-auto pb-12"
      >
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 w-full text-center relative overflow-hidden mb-8 border border-indigo-100">
          <div className="absolute top-0 left-0 w-full h-28 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"></div>
          <div className="relative z-10 pt-4">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-white rounded-full shadow-xl mb-4 border-4 border-yellow-400">
              {isPerfect ? (
                <Award size={48} className="text-yellow-500" />
              ) : (
                <Star size={48} className="text-yellow-500" />
              )}
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-2">
              {isPerfect
                ? studentName
                  ? `Xuất sắc, ${studentName}! Điểm tối đa!`
                  : 'Xuất sắc! Điểm tối đa!'
                : studentName
                ? `Hoàn thành bài tập, ${studentName}!`
                : 'Hoàn thành bài tập!'}
            </h2>
            <p className="text-lg md:text-xl text-gray-600 mb-2 font-medium tabular-nums">
              {studentName ? `${studentName} đã đúng ` : 'Em đã đúng '}
              <span className="font-extrabold text-indigo-700">{score}</span> trên tổng số{' '}
              <span className="font-extrabold text-indigo-700">{total}</span> câu.
            </p>
            <p className="text-sm text-slate-500 mb-8 tabular-nums">
              Lớp {selectedGrade} · {selectedSubject && subjectsInfo[selectedSubject].title} ·{' '}
              {quizMode === 'incorrect_review'
                ? `Ôn tập câu trả lời sai (${semesterLabel})`
                : selectedLessonTitle || semesterLabel}
              {total > 0 && ` · Trung bình ${avgTimePerQuestion.toFixed(1)} giây/câu`}
              {bookmarkedQuestions.length > 0 && ` · Đã đánh dấu ${bookmarkedQuestions.length} câu`}
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              <motion.button
                id="retry-btn"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={retryCurrentSession}
                className="flex items-center px-6 py-3 bg-indigo-100 text-indigo-800 hover:bg-indigo-200 font-bold rounded-full transition-colors shadow-sm cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="mr-2" size={18} /> Làm lại
              </motion.button>
              {(selectedLessonTitle || quizMode === 'incorrect_review') && (
                <motion.button
                  id="other-lesson-btn"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => {
                    setSelectedLessonTitle(null);
                    setQuizMode('difficulty');
                    setCurrentScreen('difficulty');
                  }}
                  className="flex items-center px-6 py-3 bg-white text-indigo-700 hover:bg-indigo-50 font-bold rounded-full border border-indigo-200 transition-colors shadow-sm cursor-pointer whitespace-nowrap"
                >
                  <BookOpen className="mr-2" size={18} /> {selectedLessonTitle ? 'Chọn bài khác' : 'Chọn chế độ khác'}
                </motion.button>
              )}
              {bookmarkedQuestions.length > 0 && (
                <motion.button
                  id="retry-bookmarked-btn"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={startBookmarkedQuiz}
                  className="flex items-center px-6 py-3 bg-amber-100 text-amber-900 hover:bg-amber-200 font-bold rounded-full transition-colors shadow-sm cursor-pointer whitespace-nowrap"
                >
                  <Bookmark className="mr-2" size={18} fill="currentColor" /> Ôn {bookmarkedQuestions.length} câu đánh dấu
                </motion.button>
              )}
              <motion.button
                id="review-knowledge-btn"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  setFocusedKnowledgeLesson(selectedLessonTitle);
                  setCurrentScreen('knowledge');
                }}
                className="flex items-center px-6 py-3 bg-white text-indigo-700 hover:bg-indigo-50 font-bold rounded-full border border-indigo-200 transition-colors shadow-sm cursor-pointer whitespace-nowrap"
              >
                <GraduationCap className="mr-2" size={18} />{' '}
                {selectedLessonTitle ? 'Ôn kiến thức bài này' : 'Xem kiến thức'}
              </motion.button>
              <motion.button
                id="home-btn"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={goHome}
                className="flex items-center px-6 py-3 bg-indigo-600 text-white hover:bg-indigo-700 font-bold rounded-full shadow-lg hover:shadow-indigo-500/40 transition-all cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="mr-2" size={18} /> Chọn môn khác
              </motion.button>
            </div>
          </div>
        </div>

        <Badges
          attempts={recentAttempts}
          currentAttemptId={currentAttemptId}
        />

        <ResultProgressChart
          attempts={recentAttempts}
          currentAttemptId={currentAttemptId}
        />

        <div className="w-full space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 px-1">
            <h3 className="text-2xl font-bold text-indigo-900">Xem lại bài làm của em:</h3>
            <div className="inline-flex items-center p-1 bg-white border border-indigo-100 rounded-xl shadow-sm self-start">
              {(
                [
                  { value: 'all', label: `Tất cả (${total})` },
                  { value: 'bookmarked', label: `Đã đánh dấu (${bookmarkedQuestions.length})` },
                  { value: 'incorrect', label: `Làm sai (${incorrectCount})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.value}
                  id={`result-filter-${tab.value}`}
                  onClick={() => setResultFilter(tab.value)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                    resultFilter === tab.value
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-indigo-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {filteredReviewItems.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center border border-indigo-100 text-slate-600 font-medium">
              {resultFilter === 'bookmarked'
                ? 'Em chưa đánh dấu câu hỏi nào trong lượt làm bài này. Hãy bấm nút "Đánh dấu" ở góc phải mỗi câu hỏi khi làm bài hoặc bên dưới để lưu lại xem sau nhé!'
                : 'Tuyệt vời! Em không làm sai câu hỏi nào trong lượt này.'}
            </div>
          ) : (
            filteredReviewItems.map(({ q, i, isCorrect, isBookmarked }) => {
              const userAnswer = userAnswers[i];

              return (
                <div
                  key={q.id}
                  className={`bg-white rounded-2xl p-6 shadow-sm border-2 ${
                    isBookmarked
                      ? 'border-amber-300'
                      : isCorrect
                      ? 'border-green-200'
                      : 'border-red-200'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="mt-1 shrink-0">
                      {isCorrect ? (
                        <CheckCircle2 className="text-green-500" size={26} />
                      ) : (
                        <XCircle className="text-red-500" size={26} />
                      )}
                    </div>
                    <div className="w-full overflow-hidden">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <div className="text-xs font-semibold text-slate-500 tabular-nums">
                          Học kì {q.semester} · {q.lesson}
                          {timedOutQuestions[i]
                            ? ' · Hết giờ'
                            : answerTimes[i] !== undefined
                            ? ` · ${formatAnswerDuration(answerTimes[i])}`
                            : ''}
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleBookmark(q.id)}
                          aria-pressed={isBookmarked}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            isBookmarked
                              ? 'bg-amber-50 text-amber-800 border-amber-300'
                              : 'bg-slate-50 hover:bg-amber-50 text-slate-500 hover:text-amber-700 border-slate-200'
                          }`}
                        >
                          <Bookmark size={13} fill={isBookmarked ? 'currentColor' : 'none'} />
                          <span>{isBookmarked ? 'Đã đánh dấu' : 'Đánh dấu'}</span>
                        </button>
                      </div>
                      <h4 className="text-lg font-bold text-gray-800 mb-2">
                        Câu {i + 1}: {q.question}
                      </h4>
                    {q.questionVisual && (
                      <div className="mb-4 mt-2 transform scale-75 origin-left">
                        <VisualElement type={q.questionVisual} />
                      </div>
                    )}
                    {q.type === 'mcq' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm mt-3">
                        {q.options.map((opt, optIdx) => {
                          const optText = typeof opt === 'string' ? opt : opt.text;
                          let bgColor = 'bg-gray-50 text-gray-600 border border-gray-200';
                          if (optIdx === q.correct) {
                            bgColor = 'bg-green-100 text-green-800 border border-green-300 font-bold';
                          } else if (optIdx === userAnswer && !isCorrect) {
                            bgColor = 'bg-red-100 text-red-800 border border-red-300 font-bold';
                          }
                          return (
                            <div key={optIdx} className={`p-3 rounded-lg flex items-center ${bgColor}`}>
                              <span className="mr-2 font-bold">{['A', 'B', 'C', 'D'][optIdx]}.</span> {optText}
                            </div>
                          );
                        })}
                      </div>
                    )}
                    {q.type === 'tf' && (
                      <div className="flex flex-col space-y-2 mt-2 p-3 bg-gray-50 rounded-lg border border-gray-200">
                        <div className="text-gray-700">
                          Câu trả lời của em:{' '}
                          <span className={`font-bold ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                            {userAnswer === true ? 'ĐÚNG' : userAnswer === false ? 'SAI' : 'Chưa trả lời'}
                          </span>
                        </div>
                        {!isCorrect && (
                          <div className="text-gray-700">
                            Đáp án chính xác là:{' '}
                            <span className="font-bold text-green-600">{q.correct ? 'ĐÚNG' : 'SAI'}</span>
                          </div>
                        )}
                      </div>
                    )}
                    {q.type === 'text' && (
                      <div className="flex flex-col space-y-2 mt-2 p-3 bg-gray-50 rounded-lg border border-gray-200">
                        <div className="text-gray-700">
                          Câu trả lời của em:{' '}
                          <span className={`font-bold ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                            &quot;{String(userAnswer || 'Chưa trả lời')}&quot;
                          </span>
                        </div>
                        {!isCorrect && (
                          <div className="text-gray-700">
                            Đáp án chính xác là:{' '}
                            <span className="font-bold text-green-600">&quot;{q.correct}&quot;</span>
                          </div>
                        )}
                      </div>
                    )}
                    {q.type === 'match' && (
                      <div className="flex flex-col space-y-3 mt-4">
                        {q.leftItems.map((leftItem, idx) => {
                          const matchMap = userAnswer as Record<number, number> | undefined;
                          const userRightIdx = matchMap ? matchMap[idx] : undefined;
                          const correctRightIdx = q.correct[idx];
                          const isPairCorrect = userRightIdx === correctRightIdx;
                          return (
                            <div
                              key={idx}
                              className={`p-3 rounded-lg border-2 ${
                                isPairCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                              }`}
                            >
                              <div className="flex items-center text-sm md:text-base">
                                <span className="font-bold text-indigo-900 w-1/2">{leftItem}</span>
                                <span className="mx-2 text-gray-400">➔</span>
                                <span className={userRightIdx !== undefined ? 'text-gray-800' : 'text-gray-400 italic'}>
                                  {userRightIdx !== undefined ? q.rightItems[userRightIdx] : 'Chưa nối'}
                                </span>
                              </div>
                              {!isPairCorrect && (
                                <div className="text-sm font-bold text-green-700 mt-2 pt-2 border-t border-red-100">
                                  Đáp án đúng: ➔ {q.rightItems[correctRightIdx]}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {q.explanation && (
                      <div className="mt-4 p-4 bg-indigo-50 rounded-xl border border-indigo-200">
                        <p className="text-indigo-900 text-sm md:text-base">
                          <span className="font-bold mr-1">Giải thích:</span>
                          {q.explanation}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              );
            })
          )}
        </div>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-50 font-sans">
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob pointer-events-none"></div>
      <div className="fixed top-[-10%] right-[-10%] w-[40%] h-[40%] bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000 pointer-events-none"></div>
      <div className="fixed bottom-[-10%] left-[20%] w-[40%] h-[40%] bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000 pointer-events-none"></div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <header className="w-full px-4 sm:px-6 py-4 bg-white/60 backdrop-blur-md border-b border-indigo-100">
          <div className="max-w-5xl mx-auto flex items-center justify-between gap-4 sm:gap-8">
            <button
              onClick={goHome}
              className="flex items-center gap-2 text-indigo-900 font-extrabold text-sm sm:text-base md:text-lg min-w-0 cursor-pointer"
            >
              <BookOpen className="text-indigo-600 shrink-0" size={22} />
              <span className="truncate">Ôn Tập Tiểu Học Tin Học &amp; Công Nghệ</span>
            </button>

            <div className="flex items-center gap-3 sm:gap-4 text-sm font-semibold text-slate-600 whitespace-nowrap shrink-0">
              {studentName && (
                <button
                  id="student-profile-btn"
                  type="button"
                  onClick={goHome}
                  title="Đổi tên hoặc khối lớp"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-800 border border-indigo-200 hover:bg-indigo-100 transition-colors max-w-[160px] cursor-pointer"
                >
                  <User size={15} className="shrink-0" />
                  <span className="truncate font-bold">{studentName}</span>
                </button>
              )}
              {selectedGrade && currentScreen !== 'home' && (
                <button
                  onClick={() => goToSubjects(selectedGrade)}
                  className="hidden sm:inline-block hover:text-indigo-700 transition-colors cursor-pointer"
                >
                  Lớp {selectedGrade}
                </button>
              )}
              {selectedSubject && (
                <button
                  onClick={() => setCurrentScreen('difficulty')}
                  className="hidden sm:inline-block hover:text-indigo-700 transition-colors cursor-pointer"
                >
                  {subjectsInfo[selectedSubject].title}
                </button>
              )}
              <button
                id="sound-toggle-btn"
                type="button"
                onClick={toggleSound}
                aria-pressed={isMuted}
                aria-label={isMuted ? 'Bật âm thanh' : 'Tắt âm thanh'}
                title={isMuted ? 'Bật âm thanh trò chơi' : 'Tắt âm thanh trò chơi'}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isMuted
                    ? 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200/70'
                    : 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100'
                }`}
              >
                {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                <span className="hidden sm:inline">{isMuted ? 'Đã tắt' : 'Âm thanh'}</span>
              </button>
              <button
                id="fullscreen-toggle-btn"
                type="button"
                onClick={() => void toggleFullscreen()}
                aria-pressed={isFullscreen}
                aria-label={isFullscreen ? 'Thoát toàn màn hình' : 'Toàn màn hình'}
                title={isFullscreen ? 'Thoát chế độ toàn màn hình' : 'Mở chế độ toàn màn hình để tập trung'}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isFullscreen
                    ? 'bg-indigo-600 text-white border-indigo-600 hover:bg-indigo-700'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:border-indigo-200 hover:text-indigo-700'
                }`}
              >
                {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
                <span className="hidden sm:inline">{isFullscreen ? 'Thu nhỏ' : 'Toàn màn hình'}</span>
              </button>
            </div>
          </div>
        </header>

        <main className="flex-grow flex flex-col w-full overflow-x-hidden relative">
          <AnimatePresence mode="wait">
            {currentScreen === 'home' && renderHome()}
            {currentScreen === 'subjects' && renderSubjects()}
            {currentScreen === 'difficulty' && renderDifficulty()}
            {currentScreen === 'knowledge' && selectedGrade && selectedSubject && (
              <KnowledgeView
                grade={selectedGrade}
                subject={selectedSubject}
                subjectTitle={subjectsInfo[selectedSubject].title}
                knowledge={knowledgeBank[selectedGrade][selectedSubject]}
                questions={questionBank[selectedGrade][selectedSubject]}
                semesterFilter={semesterFilter}
                focusedLessonTitle={focusedKnowledgeLesson}
                onChangeSemester={setSemesterFilter}
                onBack={() => {
                  setFocusedKnowledgeLesson(null);
                  setCurrentScreen('difficulty');
                }}
                onStartPractice={() => {
                  setFocusedKnowledgeLesson(null);
                  setCurrentScreen('difficulty');
                }}
                onStartLessonQuiz={(title) => {
                  setFocusedKnowledgeLesson(null);
                  startLessonQuiz(title);
                }}
              />
            )}
            {currentScreen === 'quiz' && renderQuiz()}
            {currentScreen === 'result' && renderResult()}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
