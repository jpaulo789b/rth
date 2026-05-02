import { useEffect, useState } from 'react';
import { format, parseISO } from 'date-fns';
import { Modal, Input, Textarea, Button } from '@/components/ui';
import { useActivityStore } from '@/stores';
import type { Activity } from '@/types';
import { TagSelect } from './TagSelect';

interface ActivityFormProps {
  open: boolean;
  onClose: () => void;
  /** Quando presente, o formulário entra em modo edição. */
  activity?: Activity | null;
}

interface FormErrors {
  description?: string;
  duration?: string;
  startedAt?: string;
}

function toLocalInputValue(iso: string): string {
  return format(parseISO(iso), "yyyy-MM-dd'T'HH:mm");
}

function nowLocalInputValue(): string {
  return format(new Date(), "yyyy-MM-dd'T'HH:mm");
}

export function ActivityForm({ open, onClose, activity }: ActivityFormProps) {
  const addActivity = useActivityStore((s) => s.addActivity);
  const updateActivity = useActivityStore((s) => s.updateActivity);
  const isEdit = Boolean(activity);

  const [description, setDescription] = useState('');
  const [tagId, setTagId] = useState<string | null>(null);
  const [hours, setHours] = useState('0');
  const [minutes, setMinutes] = useState('30');
  const [startedAtLocal, setStartedAtLocal] = useState<string>(nowLocalInputValue());
  const [errors, setErrors] = useState<FormErrors>({});

  // Sync form when opening or switching activity
  useEffect(() => {
    if (!open) return;
    if (activity) {
      setDescription(activity.description);
      setTagId(activity.tagId);
      const totalH = Math.floor(activity.durationSeconds / 3600);
      const totalM = Math.floor((activity.durationSeconds % 3600) / 60);
      setHours(String(totalH));
      setMinutes(String(totalM));
      setStartedAtLocal(toLocalInputValue(activity.startedAt));
    } else {
      setDescription('');
      setTagId(null);
      setHours('0');
      setMinutes('30');
      setStartedAtLocal(nowLocalInputValue());
    }
    setErrors({});
  }, [open, activity]);

  const handleSubmit = () => {
    const next: FormErrors = {};
    const trimmed = description.trim();
    if (!trimmed) next.description = 'Informe uma descrição';

    const h = parseInt(hours, 10) || 0;
    const m = parseInt(minutes, 10) || 0;
    if (h < 0 || m < 0) next.duration = 'Duração inválida';
    if (h === 0 && m === 0) next.duration = 'Duração deve ser maior que zero';

    const startedAtDate = new Date(startedAtLocal);
    if (Number.isNaN(startedAtDate.getTime())) {
      next.startedAt = 'Data inválida';
    }

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const durationSeconds = h * 3600 + m * 60;
    const startedAtISO = startedAtDate.toISOString();

    if (activity) {
      updateActivity(activity.id, {
        description: trimmed,
        tagId,
        durationSeconds,
        startedAt: startedAtISO,
      });
    } else {
      addActivity({
        description: trimmed,
        tagId,
        durationSeconds,
        startedAt: startedAtISO,
      });
    }
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? 'Editar atividade' : 'Nova atividade'}
      description={
        isEdit
          ? 'Ajuste a descrição, tag, duração ou data desta atividade.'
          : 'Registre uma atividade que você fez.'
      }
      size="md"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={handleSubmit}>
            {isEdit ? 'Salvar alterações' : 'Adicionar'}
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <Textarea
          label="Descrição"
          placeholder="Ex: Estudei React por 30 minutos"
          autoFocus={!isEdit}
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          error={errors.description}
        />

        <TagSelect label="Tag" value={tagId} onChange={setTagId} />

        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Horas"
            type="number"
            min={0}
            max={24}
            value={hours}
            onChange={(e) => setHours(e.target.value)}
          />
          <Input
            label="Minutos"
            type="number"
            min={0}
            max={59}
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
            error={errors.duration}
          />
        </div>

        <Input
          label="Data e hora de início"
          type="datetime-local"
          value={startedAtLocal}
          onChange={(e) => setStartedAtLocal(e.target.value)}
          error={errors.startedAt}
        />
      </div>
    </Modal>
  );
}
