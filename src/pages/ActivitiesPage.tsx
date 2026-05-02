import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Header, PageContainer } from '@/components/layout';
import { Button, ConfirmDialog } from '@/components/ui';
import {
  ActivityForm,
  ActivityList,
  ActivityFilters,
} from '@/components/activities';
import type { ActivityFiltersValue } from '@/components/activities';
import { useFilteredActivities } from '@/hooks/useFilteredActivities';
import { useActivityStore } from '@/stores';
import type { Activity } from '@/types';

const INITIAL_FILTERS: ActivityFiltersValue = {
  period: 'all',
  tagId: 'all',
  search: '',
};

export default function ActivitiesPage() {
  const removeActivity = useActivityStore((s) => s.removeActivity);

  const [filters, setFilters] = useState<ActivityFiltersValue>(INITIAL_FILTERS);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Activity | null>(null);
  const [deleting, setDeleting] = useState<Activity | null>(null);

  const activities = useFilteredActivities(filters);
  const hasFiltersApplied =
    filters.period !== 'all' ||
    filters.tagId !== 'all' ||
    filters.search.trim() !== '';

  const handleEdit = (activity: Activity) => {
    setEditing(activity);
    setFormOpen(true);
  };

  const handleNew = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const handleConfirmDelete = () => {
    if (!deleting) return;
    removeActivity(deleting.id);
    setDeleting(null);
  };

  return (
    <>
      <Header
        title="Atividades"
        description="Registre e gerencie atividades manualmente"
        actions={
          <Button
            onClick={handleNew}
            leftIcon={<Plus className="w-4 h-4" />}
            size="sm"
          >
            <span className="hidden sm:inline">Nova atividade</span>
            <span className="sm:hidden">Nova</span>
          </Button>
        }
      />
      <PageContainer>
        <div className="space-y-4">
          <ActivityFilters value={filters} onChange={setFilters} />

          <ActivityList
            activities={activities}
            onEdit={handleEdit}
            onDelete={setDeleting}
            emptyTitle={
              hasFiltersApplied
                ? 'Nenhuma atividade encontrada'
                : 'Nenhuma atividade registrada'
            }
            emptyDescription={
              hasFiltersApplied
                ? 'Tente ajustar os filtros para ver mais resultados.'
                : 'Use o timer ou clique em "Nova atividade" para começar.'
            }
          />
        </div>
      </PageContainer>

      <ActivityForm
        open={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditing(null);
        }}
        activity={editing}
      />

      <ConfirmDialog
        open={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        onConfirm={handleConfirmDelete}
        title="Excluir atividade"
        description={
          deleting
            ? `Tem certeza que deseja excluir "${deleting.description}"? Esta ação não pode ser desfeita.`
            : ''
        }
        confirmLabel="Excluir"
        variant="danger"
      />
    </>
  );
}
