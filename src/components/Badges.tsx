import React from 'react';
import { Award, Flame, Lock, Target, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import type { QuizAttemptRecord } from './ResultProgressChart';

interface BadgesProps {
  attempts: QuizAttemptRecord[];
  currentAttemptId: string | null;
}

interface BadgeItem {
  id: string;
  title: string;
  description: string;
  statusText: string;
  unlocked: boolean;
  newlyEarned: boolean;
  icon: React.ReactNode;
  accentBg: string;
  accentText: string;
  surfaceTint: string;
}

export const Badges: React.FC<BadgesProps> = ({ attempts, currentAttemptId }) => {
  if (attempts.length === 0) return null;

  const currentAttempt = attempts.find((a) => a.id === currentAttemptId) ?? attempts[attempts.length - 1];
  const previousAttempts = attempts.filter((a) => a.id !== currentAttempt?.id);

  const isSpeedster = (a: QuizAttemptRecord) => a.total > 0 && a.avgTime <= 8;
  const isPerfect = (a: QuizAttemptRecord) => a.total > 0 && a.score === a.total;
  const isHighAccuracy = (a: QuizAttemptRecord) => a.total > 0 && a.score / a.total >= 0.8;

  const unlockedSpeedster = attempts.some(isSpeedster);
  const unlockedPerfect = attempts.some(isPerfect);
  const unlockedConsistent = attempts.length >= 3;
  const unlockedAccuracy = attempts.some(isHighAccuracy);

  const bestAvgTime = Math.min(...attempts.map((a) => a.avgTime));
  const bestAccuracy = Math.max(
    ...attempts.map((a) => (a.total > 0 ? Math.round((a.score / a.total) * 100) : 0))
  );

  const badges: BadgeItem[] = [
    {
      id: 'speedster',
      title: 'Tia chớp',
      description: 'Trung bình ≤ 8 giây/câu',
      statusText: unlockedSpeedster
        ? `Đã đạt · Nhanh nhất ${bestAvgTime.toFixed(1)}s/câu`
        : `Tốt nhất: ${bestAvgTime.toFixed(1)}s/câu`,
      unlocked: unlockedSpeedster,
      newlyEarned:
        !!currentAttempt && isSpeedster(currentAttempt) && !previousAttempts.some(isSpeedster),
      icon: <Zap size={22} />,
      accentBg: 'bg-amber-100',
      accentText: 'text-amber-700',
      surfaceTint: 'bg-amber-50/70 border-amber-200/80',
    },
    {
      id: 'perfect-score',
      title: 'Điểm tuyệt đối',
      description: 'Trả lời đúng 100% số câu',
      statusText: unlockedPerfect ? 'Đã đạt · 100% chính xác' : `Cao nhất: ${bestAccuracy}%`,
      unlocked: unlockedPerfect,
      newlyEarned:
        !!currentAttempt && isPerfect(currentAttempt) && !previousAttempts.some(isPerfect),
      icon: <Award size={22} />,
      accentBg: 'bg-indigo-100',
      accentText: 'text-indigo-700',
      surfaceTint: 'bg-indigo-50/70 border-indigo-200/80',
    },
    {
      id: 'consistent',
      title: 'Kiên trì',
      description: 'Hoàn thành từ 3 lượt trở lên',
      statusText: unlockedConsistent
        ? `Đã đạt · ${attempts.length} lượt luyện tập`
        : `Tiến độ: ${attempts.length}/3 lượt`,
      unlocked: unlockedConsistent,
      newlyEarned: attempts.length === 3 && currentAttempt?.id === attempts[attempts.length - 1]?.id,
      icon: <Flame size={22} />,
      accentBg: 'bg-orange-100',
      accentText: 'text-orange-700',
      surfaceTint: 'bg-orange-50/70 border-orange-200/80',
    },
    {
      id: 'high-accuracy',
      title: 'Vững kiến thức',
      description: 'Đạt từ 80% câu đúng trở lên',
      statusText: unlockedAccuracy ? `Đã đạt · Cao nhất ${bestAccuracy}%` : `Cao nhất: ${bestAccuracy}%`,
      unlocked: unlockedAccuracy,
      newlyEarned:
        !!currentAttempt && isHighAccuracy(currentAttempt) && !previousAttempts.some(isHighAccuracy),
      icon: <Target size={22} />,
      accentBg: 'bg-emerald-100',
      accentText: 'text-emerald-700',
      surfaceTint: 'bg-emerald-50/70 border-emerald-200/80',
    },
  ];

  const unlockedCount = badges.filter((b) => b.unlocked).length;

  return (
    <section
      id="result-badges"
      aria-label="Huy hiệu thành tích"
      className="bg-white rounded-3xl p-6 md:p-8 border border-indigo-100 shadow-sm w-full mb-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
        <div className="space-y-1">
          <h3 className="text-xl font-extrabold text-indigo-900">Huy hiệu thành tích</h3>
          <p className="text-xs sm:text-sm text-slate-500 tabular-nums">
            Đã mở khóa {unlockedCount} / {badges.length} huy hiệu qua các lượt luyện tập gần nhất
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {badges.map((badge) => (
          <motion.div
            key={badge.id}
            id={`badge-${badge.id}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className={`rounded-2xl p-4 border flex flex-col gap-3 transition-colors ${
              badge.unlocked
                ? badge.surfaceTint
                : 'bg-slate-50/70 border-slate-200/80 opacity-75'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                  badge.unlocked ? `${badge.accentBg} ${badge.accentText}` : 'bg-slate-200/80 text-slate-500'
                }`}
              >
                {badge.unlocked ? badge.icon : <Lock size={20} />}
              </div>
              {badge.newlyEarned && (
                <span className="text-xs font-extrabold text-indigo-700 whitespace-nowrap">
                  Mới đạt!
                </span>
              )}
            </div>

            <div className="space-y-1">
              <div
                className={`text-base font-extrabold ${
                  badge.unlocked ? 'text-slate-900' : 'text-slate-600'
                }`}
              >
                {badge.title}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{badge.description}</p>
            </div>

            <div
              className={`mt-auto pt-2 border-t text-xs font-bold tabular-nums ${
                badge.unlocked
                  ? `border-slate-900/10 ${badge.accentText}`
                  : 'border-slate-200 text-slate-500'
              }`}
            >
              {badge.statusText}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
