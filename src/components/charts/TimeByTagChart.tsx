import type { TagStat } from '@/utils/stats';
import { formatDurationHuman } from '@/utils/format';

interface TimeByTagChartProps {
  data: TagStat[];
}

/**
 * Implementação custom em CSS (sem Recharts) por dois motivos:
 * 1. Barras horizontais com labels longos ficam mais legíveis assim
 * 2. Renderização mais previsível em mobile e dark mode
 */
export function TimeByTagChart({ data }: TimeByTagChartProps) {
  if (data.length === 0) return null;
  const maxTotal = Math.max(...data.map((d) => d.totalSeconds));

  return (
    <ul className="space-y-3">
      {data.map((item) => {
        const widthPercent = maxTotal > 0 ? (item.totalSeconds / maxTotal) * 100 : 0;
        return (
          <li key={item.tagId ?? 'no-tag'} className="space-y-1">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: item.hex }}
                />
                <span className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                  {item.tagName}
                </span>
              </div>
              <div className="text-sm text-slate-600 dark:text-slate-400 shrink-0 tabular-nums">
                {formatDurationHuman(item.totalSeconds)}
                <span className="text-slate-400 ml-2">
                  {item.percent.toFixed(0)}%
                </span>
              </div>
            </div>
            <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${widthPercent}%`,
                  backgroundColor: item.hex,
                }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
