import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, BookOpen, ChevronDown, ChevronUp, ClipboardCheck, Lightbulb, Play, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import type { Grade, Question, SemesterFilter, Subject, SubjectKnowledge } from '../types/curriculum';
import { getLessonKey, getQuestionsForLesson } from '../utils/lessonMatch';
import { SHOW_ONLY_SEMESTER_1 } from '../config';

interface KnowledgeViewProps {
  grade: Grade;
  subject: Subject;
  subjectTitle: string;
  knowledge: SubjectKnowledge;
  questions?: Question[];
  semesterFilter: SemesterFilter;
  focusedLessonTitle?: string | null;
  onChangeSemester: (semester: SemesterFilter) => void;
  onBack: () => void;
  onStartPractice: () => void;
  onStartLessonQuiz?: (lessonTitle: string) => void;
}

export const KnowledgeView: React.FC<KnowledgeViewProps> = ({
  grade,
  subject,
  subjectTitle,
  knowledge,
  questions = [],
  semesterFilter,
  focusedLessonTitle = null,
  onChangeSemester,
  onBack,
  onStartPractice,
  onStartLessonQuiz,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showQuickTips, setShowQuickTips] = useState(!focusedLessonTitle);
  const lessonRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const isLessonMatch = (lessonTitle: string, target: string | null): boolean => {
    if (!target) return false;
    const keyA = getLessonKey(lessonTitle);
    const keyB = getLessonKey(target);
    if (keyA && keyB) return keyA === keyB;
    return lessonTitle.trim().toLowerCase() === target.trim().toLowerCase();
  };

  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    knowledge.topics.forEach((t, idx) => {
      const hasFocused = t.lessons.some((l) => isLessonMatch(l.title, focusedLessonTitle));
      initial[t.id] = focusedLessonTitle ? hasFocused : idx === 0;
    });
    return initial;
  });

  useEffect(() => {
    const visibleTopics = knowledge.topics.filter((topic) =>
      SHOW_ONLY_SEMESTER_1 ? topic.semester === 1 : semesterFilter === 'all' || topic.semester === semesterFilter
    );
    const next: Record<string, boolean> = {};
    visibleTopics.forEach((t, idx) => {
      const hasFocused = t.lessons.some((l) => isLessonMatch(l.title, focusedLessonTitle));
      next[t.id] = focusedLessonTitle ? hasFocused : idx === 0;
    });
    setExpandedTopics(next);
  }, [grade, subject, semesterFilter, focusedLessonTitle, knowledge.topics]);

  useEffect(() => {
    if (!focusedLessonTitle) return;
    const matchedLesson = knowledge.topics
      .flatMap((t) => t.lessons)
      .find((l) => isLessonMatch(l.title, focusedLessonTitle));
    if (!matchedLesson) return;

    const timer = window.setTimeout(() => {
      lessonRefs.current[matchedLesson.id]?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }, 280);
    return () => window.clearTimeout(timer);
  }, [focusedLessonTitle, knowledge.topics]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredTopics = knowledge.topics
    .filter((topic) =>
      SHOW_ONLY_SEMESTER_1 ? topic.semester === 1 : semesterFilter === 'all' || topic.semester === semesterFilter
    )
    .map((topic) => {
      if (!normalizedQuery) return topic;
      const matchedLessons = topic.lessons.filter(
        (lesson) =>
          lesson.title.toLowerCase().includes(normalizedQuery) ||
          lesson.remember.toLowerCase().includes(normalizedQuery) ||
          lesson.points.some((p) => p.toLowerCase().includes(normalizedQuery))
      );
      if (topic.title.toLowerCase().includes(normalizedQuery)) {
        return topic;
      }
      return { ...topic, lessons: matchedLessons };
    })
    .filter((topic) => topic.lessons.length > 0);

  const displayedLessonCount = filteredTopics.reduce((acc, t) => acc + t.lessons.length, 0);

  const toggleTopic = (id: string) => {
    setExpandedTopics((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const expandAll = () => {
    const next: Record<string, boolean> = {};
    filteredTopics.forEach((t) => {
      next[t.id] = true;
    });
    setExpandedTopics(next);
  };

  const collapseAll = () => {
    const next: Record<string, boolean> = {};
    filteredTopics.forEach((t) => {
      next[t.id] = false;
    });
    setExpandedTopics(next);
  };

  const accentBg = subject === 'tinhoc' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-orange-600 hover:bg-orange-700';
  const accentText = subject === 'tinhoc' ? 'text-blue-700' : 'text-orange-700';
  const accentSoftBg = subject === 'tinhoc' ? 'bg-blue-50 border-blue-200' : 'bg-orange-50 border-orange-200';

  return (
    <motion.div
      key="knowledge"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
      className="w-full max-w-5xl mx-auto px-4 pt-6 pb-14 flex flex-col gap-6"
    >
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          id="knowledge-back-btn"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-indigo-800 hover:text-indigo-950 bg-white/80 hover:bg-white px-4 py-2.5 rounded-xl font-bold border border-indigo-100 shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft size={18} />
          <span>Quay lại</span>
        </button>

        <button
          id="knowledge-practice-btn"
          onClick={onStartPractice}
          className={`inline-flex items-center gap-2 text-white px-5 py-2.5 rounded-xl font-bold shadow-md transition-all whitespace-nowrap shrink-0 cursor-pointer ${accentBg}`}
        >
          <Play size={18} fill="currentColor" />
          <span>Làm bài tập ngay</span>
        </button>
      </div>

      {/* Book Overview Card */}
      <div className="bg-white rounded-3xl p-6 md:p-8 border border-indigo-100 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-500">
              <span>Lớp {grade}</span>
              <span aria-hidden="true">·</span>
              <span className={accentText}>{subjectTitle}</span>
              <span aria-hidden="true">·</span>
              <span>{SHOW_ONLY_SEMESTER_1 ? 'Chương trình Học kì 1' : 'Chương trình cả năm'}</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              {knowledge.bookTitle}
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              {SHOW_ONLY_SEMESTER_1
                ? 'Tổng hợp kiến thức trọng tâm và phần ghi nhớ Học kì 1 theo sách giáo khoa Kết nối tri thức với cuộc sống.'
                : knowledge.summary}
            </p>
          </div>
          <div className="flex items-center gap-3 bg-indigo-50/70 border border-indigo-100 rounded-2xl px-5 py-4 shrink-0">
            <BookOpen className="text-indigo-600" size={28} />
            <div className="tabular-nums">
              <div className="text-2xl font-extrabold text-indigo-900">
                {displayedLessonCount} bài
              </div>
              <div className="text-xs font-medium text-indigo-600">
                {normalizedQuery
                  ? 'Kết quả phù hợp'
                  : semesterFilter === 'all'
                  ? 'Kiến thức trọng tâm'
                  : `Trọng tâm Học kì ${semesterFilter}`}
              </div>
            </div>
          </div>
        </div>

        {/* Controls: Semester Segmented Filter + Search */}
        <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {!SHOW_ONLY_SEMESTER_1 && (
            <div className="inline-flex items-center p-1 bg-slate-100 rounded-xl self-start">
              {(
                [
                  { value: 'all', label: 'Cả năm' },
                  { value: 1, label: 'Học kì 1' },
                  { value: 2, label: 'Học kì 2' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.value}
                  onClick={() => onChangeSemester(tab.value)}
                  className={`px-4 py-2 text-sm font-bold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    semesterFilter === tab.value
                      ? 'bg-white text-indigo-800 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 flex-1 lg:justify-end">
            <div className="relative flex-1 min-w-[220px] max-w-sm">
              <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm nhanh bài học hoặc từ khóa..."
                className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:bg-white text-slate-800"
              />
            </div>

            <div className="flex items-center gap-2 text-xs font-bold">
              <button
                onClick={expandAll}
                className="px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors whitespace-nowrap cursor-pointer"
              >
                Mở tất cả
              </button>
              <button
                onClick={collapseAll}
                className="px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors whitespace-nowrap cursor-pointer"
              >
                Thu gọn
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Exam Reference Card */}
      {knowledge.quickTips.length > 0 && (
        <div className="bg-white rounded-3xl border border-indigo-100 shadow-sm overflow-hidden">
          <button
            onClick={() => setShowQuickTips((prev) => !prev)}
            className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50/70 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${accentSoftBg}`}>
                <ClipboardCheck size={20} className={accentText} />
              </div>
              <div>
                <h3 className="text-base md:text-lg font-extrabold text-slate-900">
                  Bảng ghi nhớ nhanh trước khi thi
                </h3>
                <p className="text-xs md:text-sm text-slate-500">
                  Tổng hợp {knowledge.quickTips.length} mốc kiến thức, phím tắt và quy tắc hay gặp trong đề kiểm tra
                </p>
              </div>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-lg whitespace-nowrap shrink-0">
              <span>{showQuickTips ? 'Thu gọn' : 'Mở xem'}</span>
              {showQuickTips ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </div>
          </button>

          <AnimatePresence initial={false}>
            {showQuickTips && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="border-t border-slate-100"
              >
                <div className="p-5 md:p-6 grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {knowledge.quickTips.map((tip, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4 flex flex-col gap-1"
                    >
                      <div className={`text-sm font-extrabold ${accentText}`}>{tip.label}</div>
                      <div className="text-sm text-slate-700 leading-relaxed">{tip.detail}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Topics & Lessons List */}
      {filteredTopics.length === 0 ? (
        <div className="bg-white rounded-3xl p-10 text-center border border-slate-200 text-slate-500">
          Không tìm thấy bài học phù hợp với từ khóa "{searchQuery}". Em thử xóa ô tìm kiếm để xem toàn bộ nhé!
        </div>
      ) : (
        <div className="space-y-4">
          {filteredTopics.map((topic) => {
            const isOpen = normalizedQuery.length > 0 ? true : !!expandedTopics[topic.id];
            return (
              <div
                key={topic.id}
                className="bg-white rounded-3xl border border-indigo-100 shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => toggleTopic(topic.id)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-slate-50/70 transition-colors cursor-pointer"
                >
                  <div className="space-y-1">
                    <div className="text-xs font-semibold text-slate-500">
                      Học kì {topic.semester} · {topic.lessons.length} bài học
                    </div>
                    <h3 className="text-lg md:text-xl font-extrabold text-slate-900">{topic.title}</h3>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0">
                    {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="border-t border-slate-100"
                    >
                      <div className="p-6 space-y-6">
                        {topic.lessons.map((lesson, idx) => {
                          const lessonQuestionCount = getQuestionsForLesson(questions, lesson.title).length;
                          const isFocused = isLessonMatch(lesson.title, focusedLessonTitle);
                          return (
                            <div
                              key={lesson.id}
                              ref={(el) => {
                                lessonRefs.current[lesson.id] = el;
                              }}
                              className={`${idx > 0 ? 'pt-6 border-t border-slate-100' : ''} ${
                                isFocused ? 'rounded-2xl bg-indigo-50/40 ring-2 ring-indigo-300 p-4' : ''
                              } space-y-3 transition-colors`}
                            >
                              <div className="flex flex-wrap items-center justify-between gap-3">
                                <h4 className="text-base md:text-lg font-bold text-indigo-900">
                                  {lesson.title}
                                </h4>
                                {onStartLessonQuiz && lessonQuestionCount > 0 && (
                                  <button
                                    type="button"
                                    onClick={() => onStartLessonQuiz(lesson.title)}
                                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-indigo-50 hover:bg-indigo-600 text-indigo-700 hover:text-white border border-indigo-200 hover:border-indigo-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
                                  >
                                    <Play size={14} fill="currentColor" />
                                    <span>Luyện tập ({lessonQuestionCount} câu)</span>
                                  </button>
                                )}
                              </div>
                              <ul className="space-y-2 text-slate-700 text-sm md:text-base leading-relaxed list-disc pl-5">
                                {lesson.points.map((point, pIdx) => (
                                  <li key={pIdx}>{point}</li>
                                ))}
                              </ul>
                              <div
                                className={`mt-3 p-4 rounded-2xl border flex items-start gap-3 ${accentSoftBg}`}
                              >
                                <Lightbulb size={20} className={`${accentText} shrink-0 mt-0.5`} />
                                <p className="text-sm md:text-base text-slate-800">
                                  <span className={`font-bold ${accentText}`}>Ghi nhớ: </span>
                                  {lesson.remember}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
};
