import { useState } from 'react';
import { Plus, Target } from 'lucide-react';
import { Header, PageContainer } from '@/components/layout';
import { Card, Button, EmptyState, ConfirmDialog } from '@/components/ui';
import { HabitCard, HabitForm } from '@/components/habits';
import { useHabitStore } from '@/stores';
import type { Habit } from '@/types';

export default function HabitsPage() {
  const habits = useHabitStore((s) => s.habits);
  const removeHabit = useHabitStore((s) => s.removeHabit);

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Habit | null>(null);
  const [deleting, setDeleting] = useState<Habit | null>(null);

  const handleNew = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const handleEdit = (habit: Habit) => {
    setEditing(habit);
    setFormOpen(true);
  };

  const handleConfirmDelete = () => {
    if (!deleting) return;
    removeHabit(deleting.id);
    setDeleting(null);
  };

  const activeHabits = habits.filter((h) => !h.archivedAt);

  return (
    <>
      <Header
        title="Hábitos"
        description="Cadastre hábitos e marque seu progresso diário"
        actions={
          <Button
            size="sm"
            onClick={handleNew}
            leftIcon={<Plus className="w-4 h-4" />}
          >
            <span className="hidden sm:inline">Novo hábito</span>
            <span className="sm:hidden">Novo</span>
          </Button>
        }
      />
      <PageContainer>
        {activeHabits.length === 0 ? (
          <Card>
            <EmptyState
              icon={Target}
              title="Nenhum hábito cadastrado"
              description='Crie seu primeiro hábito clicando em "Novo hábito". Comece com algo pequeno e consistente.'
              action={
                <Button onClick={handleNew} leftIcon={<Plus className="w-4 h-4" />}>
                  Criar primeiro hábito
                </Button>
              }
            />
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeHabits.map((habit) => (
              <HabitCard
                key={habit.id}
                habit={habit}
                onEdit={handleEdit}
                onDelete={setDeleting}
              />
            ))}
          </div>
        )}
      </PageContainer>

      <HabitForm
        open={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditing(null);
        }}
        habit={editing}
      />

      <ConfirmDialog
        open={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        onConfirm={handleConfirmDelete}
        title="Excluir hábito"
        description={
          deleting
            ? `Tem certeza que deseja excluir "${deleting.name}"? Esta ação não pode ser desfeita.`
            : ''
        }
        confirmLabel="Excluir"
        variant="danger"
      />
    </>
  );
}
