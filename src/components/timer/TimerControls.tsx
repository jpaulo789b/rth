import { Play, Pause, RotateCcw, Save } from 'lucide-react';
import { Button } from '@/components/ui';
import { useTimerStore } from '@/stores';

interface TimerControlsProps {
  onSave: () => void;
}

export function TimerControls({ onSave }: TimerControlsProps) {
  const status = useTimerStore((s) => s.status);
  const start = useTimerStore((s) => s.start);
  const pause = useTimerStore((s) => s.pause);
  const reset = useTimerStore((s) => s.reset);
  const accumulated = useTimerStore((s) => s.accumulatedMs);
  const startedAt = useTimerStore((s) => s.startedAt);

  const hasTime =
    accumulated > 0 || (status === 'running' && startedAt !== null);

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {status !== 'running' ? (
        <Button
          size="lg"
          onClick={start}
          leftIcon={<Play className="w-4 h-4" />}
        >
          {status === 'paused' ? 'Continuar' : 'Iniciar'}
        </Button>
      ) : (
        <Button
          size="lg"
          variant="secondary"
          onClick={pause}
          leftIcon={<Pause className="w-4 h-4" />}
        >
          Pausar
        </Button>
      )}

      <Button
        size="lg"
        variant="outline"
        onClick={reset}
        disabled={!hasTime}
        leftIcon={<RotateCcw className="w-4 h-4" />}
      >
        Resetar
      </Button>

      <Button
        size="lg"
        variant="primary"
        onClick={onSave}
        disabled={!hasTime}
        leftIcon={<Save className="w-4 h-4" />}
      >
        Salvar
      </Button>
    </div>
  );
}
