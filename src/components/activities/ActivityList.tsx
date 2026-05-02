import type { Activity } from '@/types';
import { Card, EmptyState } from '@/components/ui';
import { Inbox } from 'lucide-react';
import { ActivityListItem } from './ActivityListItem';

interface ActivityListProps {
  activities: Activity[];
  onEdit: (activity: Activity) => void;
  onDelete: (activity: Activity) => void;
  emptyTitle?: string;
  emptyDescription?: string;
}

export function ActivityList({
  activities,
  onEdit,
  onDelete,
  emptyTitle = 'Nenhuma atividade registrada',
  emptyDescription = 'Use o timer ou clique em "Nova atividade" para começar.',
}: ActivityListProps) {
  if (activities.length === 0) {
    return (
      <Card padding="none">
        <EmptyState
          icon={Inbox}
          title={emptyTitle}
          description={emptyDescription}
        />
      </Card>
    );
  }

  return (
    <Card padding="none">
      <ul className="divide-y divide-slate-200 dark:divide-slate-800">
        {activities.map((a) => (
          <ActivityListItem
            key={a.id}
            activity={a}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </Card>
  );
}
