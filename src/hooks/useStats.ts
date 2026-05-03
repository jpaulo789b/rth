import { useMemo } from 'react';
import { useActivityStore, useTagStore } from '@/stores';
import {
  aggregateByDay,
  aggregateByTag,
  sumDuration,
  type DayStat,
  type TagStat,
} from '@/utils/stats';
import {
  getRangeForPeriod,
  isWithin,
  type DateRange,
  type Period,
} from '@/utils/date';

export interface PeriodStats {
  totalSeconds: number;
  activitiesCount: number;
  byTag: TagStat[];
  byDay: DayStat[];
  topTag: TagStat | null;
  range: DateRange;
}

/**
 * Estatísticas agregadas para um período (day/week/month).
 * Usa memoização para evitar recálculo a cada render.
 */
export function useStats(period: Period): PeriodStats {
  const activities = useActivityStore((s) => s.activities);
  const tags = useTagStore((s) => s.tags);

  return useMemo(() => {
    const range = getRangeForPeriod(period);
    const filtered = activities.filter((a) => isWithin(a.startedAt, range));

    const byTag = aggregateByTag(filtered, tags);
    const byDay = aggregateByDay(
      filtered,
      range,
      period === 'day' ? 'day-number' : period === 'week' ? 'short-weekday' : 'day-number',
    );

    return {
      totalSeconds: sumDuration(filtered),
      activitiesCount: filtered.length,
      byTag,
      byDay,
      topTag: byTag[0] ?? null,
      range,
    };
  }, [activities, tags, period]);
}
