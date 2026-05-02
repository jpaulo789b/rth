import { Search } from 'lucide-react';
import { Input, Select } from '@/components/ui';
import { useTagStore } from '@/stores';

export type FilterPeriod = 'all' | 'today' | 'week' | 'month';

export interface ActivityFiltersValue {
  period: FilterPeriod;
  tagId: string | 'all';
  search: string;
}

interface ActivityFiltersProps {
  value: ActivityFiltersValue;
  onChange: (next: ActivityFiltersValue) => void;
}

export function ActivityFilters({ value, onChange }: ActivityFiltersProps) {
  const tags = useTagStore((s) => s.tags);

  const update = <K extends keyof ActivityFiltersValue>(
    key: K,
    next: ActivityFiltersValue[K],
  ) => onChange({ ...value, [key]: next });

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      <Input
        placeholder="Buscar..."
        leftIcon={<Search className="w-4 h-4" />}
        value={value.search}
        onChange={(e) => update('search', e.target.value)}
      />
      <Select
        value={value.period}
        onChange={(e) => update('period', e.target.value as FilterPeriod)}
      >
        <option value="all">Todo o período</option>
        <option value="today">Hoje</option>
        <option value="week">Esta semana</option>
        <option value="month">Este mês</option>
      </Select>
      <Select
        value={value.tagId}
        onChange={(e) => update('tagId', e.target.value)}
      >
        <option value="all">Todas as tags</option>
        <option value="">Sem tag</option>
        {tags.map((t) => (
          <option key={t.id} value={t.id}>
            {t.name}
          </option>
        ))}
      </Select>
    </div>
  );
}
