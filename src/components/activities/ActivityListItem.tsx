import { Pencil, Trash2 } from 'lucide-react';
import type { Activity } from '@/types';
import { useTagStore } from '@/stores';
import { TagBadge } from '@/components/ui';
import { formatDateTime } from '@/utils/date';
import { formatDurationHuman } from '@/utils/format';

interface ActivityListItemProps {
  activity: Activity;
  onEdit: (activity: Activity) => void;
  onDelete: (activity: Activity) => void;
}

export function ActivityListItem({
  activity,
  onEdit,
  onDelete,
}: ActivityListItemProps) {
  const tag = useTagStore((s) => s.getTag(activity.tagId));

  return (
    <li className="flex items-start gap-3 px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1 flex-wrap">
          <TagBadge tag={tag} />
          {activity.source === 'timer' && (
            <span className="text-xs text-slate-400 dark:text-slate-500">
              · timer
            </span>
          )}
        </div>
        <p className="text-sm text-slate-900 dark:text-slate-100 break-words">
          {activity.description}
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          {formatDateTime(activity.startedAt)}
        </p>
      </div>

      <div className="flex flex-col items-end shrink-0 gap-2">
        <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
          {formatDurationHuman(activity.durationSeconds)}
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onEdit(activity)}
            className="p-1.5 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:text-slate-200 dark:hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            aria-label="Editar atividade"
            title="Editar"
          >
            <Pencil className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(activity)}
            className="p-1.5 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:text-rose-400 dark:hover:bg-rose-900/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
            aria-label="Excluir atividade"
            title="Excluir"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </li>
  );
}
