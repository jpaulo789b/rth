import { useEffect, useState } from 'react';
import { Modal, Input, Textarea, Select, Button } from '@/components/ui';
import { useHabitStore } from '@/stores';
import { HABIT_COLORS } from '@/types';
import type { Habit, HabitColor } from '@/types';
import { DEFAULT_HABIT_ICON } from '@/lib/habit-icons';
import { getColorClasses } from '@/lib/colors';
import { cn } from '@/utils/cn';
import { IconPicker } from './IconPicker';

interface HabitFormProps {
  open: boolean;
  onClose: () => void;
  habit?: Habit | null;
}

export function HabitForm({ open, onClose, habit }: HabitFormProps) {
  const addHabit = useHabitStore((s) => s.addHabit);
  const updateHabit = useHabitStore((s) => s.updateHabit);
  const isEdit = Boolean(habit);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [icon, setIcon] = useState(DEFAULT_HABIT_ICON);
  const [color, setColor] = useState<HabitColor>('indigo');
  const [target, setTarget] = useState(7);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    if (habit) {
      setName(habit.name);
      setDescription(habit.description);
      setIcon(habit.icon);
      setColor(habit.color);
      setTarget(habit.targetDaysPerWeek);
    } else {
      setName('');
      setDescription('');
      setIcon(DEFAULT_HABIT_ICON);
      setColor('indigo');
      setTarget(7);
    }
    setError(null);
  }, [open, habit]);

  const handleSubmit = () => {
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Informe um nome para o hábito');
      return;
    }
    const payload = {
      name: trimmed,
      description: description.trim(),
      icon,
      color,
      targetDaysPerWeek: target,
    };
    if (habit) {
      updateHabit(habit.id, payload);
    } else {
      addHabit(payload);
    }
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? 'Editar hábito' : 'Novo hábito'}
      description={
        isEdit
          ? 'Atualize as informações deste hábito.'
          : 'Defina algo que você quer fazer com regularidade.'
      }
      size="lg"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={handleSubmit}>
            {isEdit ? 'Salvar alterações' : 'Criar hábito'}
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <Input
          label="Nome"
          autoFocus={!isEdit}
          placeholder="Ex: Beber 2L de água"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (error) setError(null);
          }}
          error={error}
        />

        <Textarea
          label="Descrição (opcional)"
          rows={2}
          placeholder="Ex: Tomar um copo a cada 2 horas"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <IconPicker value={icon} onChange={setIcon} />

        <div>
          <span className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Cor
          </span>
          <div className="flex flex-wrap gap-2">
            {HABIT_COLORS.map((c) => {
              const cls = getColorClasses(c);
              const selected = color === c;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className={cn(
                    'w-8 h-8 rounded-full transition-all',
                    cls.dot,
                    selected
                      ? 'ring-2 ring-offset-2 ring-slate-900 dark:ring-slate-100 dark:ring-offset-slate-900 scale-110'
                      : 'hover:scale-110',
                  )}
                  aria-label={c}
                  aria-pressed={selected}
                />
              );
            })}
          </div>
        </div>

        <Select
          label="Meta semanal"
          value={target}
          onChange={(e) => setTarget(parseInt(e.target.value, 10))}
        >
          <option value={1}>1 dia por semana</option>
          <option value={2}>2 dias por semana</option>
          <option value={3}>3 dias por semana</option>
          <option value={4}>4 dias por semana</option>
          <option value={5}>5 dias por semana</option>
          <option value={6}>6 dias por semana</option>
          <option value={7}>Todos os dias</option>
        </Select>
      </div>
    </Modal>
  );
}
