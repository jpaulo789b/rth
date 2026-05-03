import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { DayStat } from '@/utils/stats';
import { formatDurationHuman } from '@/utils/format';

interface TimeByDayChartProps {
  data: DayStat[];
  height?: number;
}

interface TooltipPayload {
  value: number;
  payload: DayStat;
}

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: TooltipPayload[];
}) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0];
  if (!item) return null;
  return (
    <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 shadow-md text-sm">
      <div className="font-medium text-slate-900 dark:text-slate-100 capitalize">
        {item.payload.label}
      </div>
      <div className="text-slate-600 dark:text-slate-400 mt-0.5">
        {item.value > 0 ? formatDurationHuman(item.value) : 'Sem registros'}
      </div>
    </div>
  );
}

export function TimeByDayChart({ data, height = 240 }: TimeByDayChartProps) {
  // Auto-skip de labels quando há muitos dias (mês com 30+ dias)
  const xInterval = data.length > 14 ? 2 : 0;

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-800" />
        <XAxis
          dataKey="label"
          tick={{ fill: '#94a3b8', fontSize: 12 }}
          tickLine={false}
          axisLine={false}
          interval={xInterval}
        />
        <YAxis
          tick={{ fill: '#94a3b8', fontSize: 11 }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value: number) => {
            if (value === 0) return '0';
            const minutes = value / 60;
            if (minutes < 60) return `${Math.round(minutes)}m`;
            return `${Math.round(minutes / 60)}h`;
          }}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(99,102,241,0.08)' }} />
        <Bar dataKey="totalSeconds" fill="#6366f1" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
