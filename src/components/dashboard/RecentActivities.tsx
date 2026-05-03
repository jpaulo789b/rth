import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Card, CardHeader, EmptyState, TagBadge } from '@/components/ui';
import { useActivityStore, useTagStore } from '@/stores';
import { formatDateTime } from '@/utils/date';
import { formatDurationHuman } from '@/utils/format';
import { Inbox } from 'lucide-react';

interface RecentActivitiesProps {
  limit?: number;
}

export function RecentActivities({ limit = 5 }: RecentActivitiesProps) {
  const activities = useActivityStore((s) => s.activities).slice(0, limit);
  const getTag = useTagStore((s) => s.getTag);

  return (
    <Card padding="none">
      <div className="px-5 pt-5 pb-2">
        <CardHeader
          title="Atividades recentes"
          description="Suas últimas atividades registradas"
          action={
            <Link
              to="/atividades"
              className="text-sm font-medium text-brand-600 dark:text-brand-400 hover:text-brand-700 inline-flex items-center gap-1"
            >
              Ver todas
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          }
        />
      </div>
      {activities.length === 0 ? (
        <EmptyState
          icon={Inbox}
          title="Sem atividades ainda"
          description="Use o timer ou registre uma atividade manualmente."
        />
      ) : (
        <ul className="divide-y divide-slate-200 dark:divide-slate-800">
          {activities.map((a) => {
            const tag = getTag(a.tagId);
            return (
              <li
                key={a.id}
                className="flex items-center justify-between gap-3 px-5 py-3"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <TagBadge tag={tag} />
                  </div>
                  <p className="text-sm text-slate-900 dark:text-slate-100 truncate">
                    {a.description}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {formatDateTime(a.startedAt)}
                  </p>
                </div>
                <span className="text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums shrink-0">
                  {formatDurationHuman(a.durationSeconds)}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}
