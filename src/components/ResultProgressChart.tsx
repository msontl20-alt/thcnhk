import React, { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BarChart3, Clock } from 'lucide-react';
import type { Grade, Subject } from '../types/curriculum';

export interface QuizAttemptRecord {
  id: string;
  studentName?: string;
  grade: Grade;
  subject: Subject;
  score: number;
  total: number;
  avgTime: number;
  totalTime: number;
  createdAt: number;
}

interface ResultProgressChartProps {
  attempts: QuizAttemptRecord[];
  currentAttemptId: string | null;
}

type ChartMetric = 'score' | 'time';

interface ChartDatum {
  name: string;
  studentName?: string;
  score: number;
  total: number;
  avgTime: number;
  totalTime: number;
  subjectLabel: string;
  grade: Grade;
  isCurrent: boolean;
}

const subjectLabels: Record<Subject, string> = {
  tinhoc: 'Tin Học',
  congnghe: 'Công Nghệ',
};

interface CustomTooltipProps {
  active?: boolean;
  payload?: ReadonlyArray<{ payload?: ChartDatum }>;
  metric: ChartMetric;
}

const CustomChartTooltip: React.FC<CustomTooltipProps> = ({ active, payload, metric }) => {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0]?.payload;
  if (!item) return null;

  return (
    <div className="bg-white border border-indigo-100 shadow-lg rounded-2xl px-4 py-3 text-sm tabular-nums">
      <div className="font-bold text-slate-900 mb-1">
        {item.name} {item.isCurrent ? '(Lượt này)' : ''}
      </div>
      <div className="text-xs text-slate-500 mb-1.5">
        {item.studentName ? `${item.studentName} · ` : ''}Lớp {item.grade} · {item.subjectLabel}
      </div>
      {metric === 'score' ? (
        <div className="font-bold text-indigo-700">
          {item.score} / {item.total} câu đúng
        </div>
      ) : (
        <div className="font-bold text-emerald-700">
          {item.avgTime.toFixed(1)} giây/câu · Tổng {Math.round(item.totalTime)} giây
        </div>
      )}
    </div>
  );
};

export const ResultProgressChart: React.FC<ResultProgressChartProps> = ({
  attempts,
  currentAttemptId,
}) => {
  const [metric, setMetric] = useState<ChartMetric>('score');

  if (attempts.length === 0) return null;

  const recentSlice = attempts.slice(-6);
  const chartData: ChartDatum[] = recentSlice.map((attempt, index) => {
    const isCurrent = attempt.id === currentAttemptId;
    return {
      name: isCurrent ? 'Lượt này' : `Lần ${index + 1}`,
      studentName: attempt.studentName,
      score: attempt.score,
      total: attempt.total,
      avgTime: Number(attempt.avgTime.toFixed(1)),
      totalTime: Math.round(attempt.totalTime),
      subjectLabel: subjectLabels[attempt.subject],
      grade: attempt.grade,
      isCurrent,
    };
  });

  const maxScore = Math.max(5, ...chartData.map((d) => d.total));

  return (
    <section
      aria-label="Biểu đồ tiến bộ qua các lần luyện tập gần nhất"
      className="bg-white rounded-3xl p-6 md:p-8 border border-indigo-100 shadow-sm w-full mb-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="space-y-1">
          <h3 className="text-xl font-extrabold text-indigo-900">
            Theo dõi qua các lần luyện tập gần nhất
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 tabular-nums">
            Hiển thị {chartData.length} lượt làm bài gần đây ·{' '}
            {metric === 'score' ? 'Số câu trả lời đúng mỗi lượt' : 'Thời gian trung bình mỗi câu (giây)'}
          </p>
        </div>

        <div className="inline-flex items-center p-1 bg-slate-100 rounded-xl self-start shrink-0">
          <button
            type="button"
            id="chart-metric-score"
            onClick={() => setMetric('score')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              metric === 'score'
                ? 'bg-white text-indigo-800 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BarChart3 size={15} />
            <span>Số câu đúng</span>
          </button>
          <button
            type="button"
            id="chart-metric-time"
            onClick={() => setMetric('time')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              metric === 'time'
                ? 'bg-white text-emerald-800 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Clock size={15} />
            <span>Thời gian TB</span>
          </button>
        </div>
      </div>

      <div className="w-full h-60">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#475569', fontSize: 12, fontWeight: 600 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              allowDecimals={metric === 'time'}
              domain={metric === 'score' ? [0, maxScore] : [0, 'auto']}
              tick={{ fill: '#64748b', fontSize: 12 }}
              unit={metric === 'time' ? 's' : ''}
            />
            <Tooltip
              cursor={{ fill: 'rgba(99, 102, 241, 0.06)' }}
              content={<CustomChartTooltip metric={metric} />}
            />
            <Bar
              dataKey={metric === 'score' ? 'score' : 'avgTime'}
              radius={[10, 10, 0, 0]}
              maxBarSize={48}
            >
              {chartData.map((entry, idx) => (
                <Cell
                  key={`bar-${idx}`}
                  fill={
                    metric === 'score'
                      ? entry.isCurrent
                        ? '#4f46e5'
                        : '#a5b4fc'
                      : entry.isCurrent
                      ? '#059669'
                      : '#6ee7b7'
                  }
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};
