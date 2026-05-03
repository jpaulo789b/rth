import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import type { TagStat } from '@/utils/stats';
import { formatDurationHuman } from '@/utils/format';

interface TagDistributionChartProps {
  data: TagStat[];
  height?: number;
}

interface TooltipPayload {
  name: string;
  value: number;
  payload: TagStat;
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
      <div className="flex items-center gap-2">
        <span
          className="w-2.5 h-2.5 rounded-full"
          style={{ backgroundColor: item.payload.hex }}
        />
        <span className="font-medium text-slate-900 dark:text-slate-100">
          {item.payload.tagName}
        </span>
      </div>
      <div className="text-slate-600 dark:text-slate-400 mt-0.5">
        {formatDurationHuman(item.value)} · {item.payload.percent.toFixed(1)}%
      </div>
    </div>
  );
}

export function TagDistributionChart({
  data,
  height = 240,
}: TagDistributionChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie
          data={data}
          dataKey="totalSeconds"
          nameKey="tagName"
          cx="50%"
          cy="50%"
          innerRadius={50}
          outerRadius={90}
          paddingAngle={2}
        >
          {data.map((entry) => (
            <Cell key={entry.tagId ?? 'no-tag'} fill={entry.hex} stroke="none" />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
      </PieChart>
    </ResponsiveContainer>
  );
}
