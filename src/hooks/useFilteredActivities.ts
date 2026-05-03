import { useMemo } from 'react';
import { useActivityStore } from '@/stores';
import type { Activity } from '@/types';
import { getRangeForPeriod, isWithin } from '@/utils/date';
import type { Period } from '@/utils/date';
import type {
  ActivityFiltersValue,
  FilterPeriod,
} from '@/components/activities/ActivityFilters';

const PERIOD_MAP: Record<Exclude<FilterPeriod, 'all'>, Period> = {
  today: 'day',
  week: 'week',
  month: 'month',
};

/**
 * Filtra e ordena atividades segundo o estado de filtros.
 * - Período: hoje / semana / mês / tudo (datas calculadas com date-fns)
 * - Tag: 'all' ignora, '' = sem tag, outra string = id específico
 * - Search: case-insensitive em description
 *
 * Sempre retorna ordenado por startedAt desc.
 */
export function useFilteredActivities(filters: ActivityFiltersValue): Activity[] {
  const activities = useActivityStore((s) => s.activities);

  return useMemo(() => {
    const range =
      filters.period === 'all'
        ? null
        : getRangeForPeriod(PERIOD_MAP[filters.period]);
    const search = filters.search.trim().toLowerCase();

    const filtered = activities.filter((a) => {
      if (range && !isWithin(a.startedAt, range)) return false;
      if (filters.tagId === '') {
        if (a.tagId !== null) return false;
      } else if (filters.tagId !== 'all') {
        if (a.tagId !== filters.tagId) return false;
      }
      if (search && !a.description.toLowerCase().includes(search)) return false;
      return true;
    });

    return filtered.sort(
      (a, b) =>
        new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime(),
    );
  }, [activities, filters]);
}
