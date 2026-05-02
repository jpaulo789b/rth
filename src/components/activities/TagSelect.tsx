import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Select } from '@/components/ui';
import { useTagStore } from '@/stores';
import { cn } from '@/utils/cn';
import { NewTagModal } from './NewTagModal';

interface TagSelectProps {
  value: string | null;
  onChange: (tagId: string | null) => void;
  label?: string;
  noneLabel?: string;
  allowCreate?: boolean;
  className?: string;
}

export function TagSelect({
  value,
  onChange,
  label,
  noneLabel = 'Sem tag',
  allowCreate = true,
  className,
}: TagSelectProps) {
  const tags = useTagStore((s) => s.tags);
  const [creating, setCreating] = useState(false);

  return (
    <>
      <div className={cn('flex items-end gap-2', className)}>
        <Select
          label={label}
          value={value ?? ''}
          onChange={(e) => onChange(e.target.value || null)}
          className="flex-1"
        >
          <option value="">{noneLabel}</option>
          {tags.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </Select>
        {allowCreate && (
          <button
            type="button"
            onClick={() => setCreating(true)}
            className="shrink-0 inline-flex items-center justify-center h-10 w-10 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            aria-label="Criar nova tag"
            title="Criar nova tag"
          >
            <Plus className="w-4 h-4" />
          </button>
        )}
      </div>
      <NewTagModal
        open={creating}
        onClose={() => setCreating(false)}
        onCreated={(id) => onChange(id)}
      />
    </>
  );
}
