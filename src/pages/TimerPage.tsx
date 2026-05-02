import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Header, PageContainer } from '@/components/layout';
import { Card, Textarea } from '@/components/ui';
import { TimerDisplay, TimerControls } from '@/components/timer';
import { TagSelect } from '@/components/activities';
import { useTimerStore, useActivityStore } from '@/stores';
import { cn } from '@/utils/cn';

export default function TimerPage() {
  const description = useTimerStore((s) => s.description);
  const tagId = useTimerStore((s) => s.tagId);
  const setDescription = useTimerStore((s) => s.setDescription);
  const setTagId = useTimerStore((s) => s.setTagId);
  const snapshotForSave = useTimerStore((s) => s.snapshotForSave);
  const reset = useTimerStore((s) => s.reset);
  const addActivity = useActivityStore((s) => s.addActivity);

  const [savedFlash, setSavedFlash] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!savedFlash) return;
    const id = window.setTimeout(() => setSavedFlash(false), 3000);
    return () => window.clearTimeout(id);
  }, [savedFlash]);

  const handleSave = () => {
    const snap = snapshotForSave();
    if (snap.durationSeconds < 1) {
      setError('Inicie o timer antes de salvar.');
      return;
    }
    if (!snap.description.trim()) {
      setError('Adicione uma descrição para esta atividade.');
      return;
    }
    addActivity(
      {
        description: snap.description,
        tagId: snap.tagId,
        startedAt: snap.startedAtISO,
        durationSeconds: snap.durationSeconds,
      },
      'timer',
    );
    reset();
    setError(null);
    setSavedFlash(true);
  };

  return (
    <>
      <Header
        title="Timer"
        description="Cronometre uma atividade em tempo real"
      />
      <PageContainer maxWidth="md">
        <Card padding="lg">
          <TimerDisplay />

          <div className="mt-6 space-y-4">
            <Textarea
              label="O que você está fazendo?"
              placeholder="Ex: Resolvendo exercícios de cálculo"
              rows={2}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                if (error) setError(null);
              }}
            />
            <TagSelect label="Tag" value={tagId} onChange={setTagId} />
          </div>

          <div className="mt-6">
            <TimerControls onSave={handleSave} />
          </div>

          <div
            className={cn(
              'mt-4 transition-all',
              savedFlash || error ? 'opacity-100' : 'opacity-0 h-0',
            )}
            aria-live="polite"
          >
            {error && (
              <p className="text-sm text-rose-600 dark:text-rose-400 text-center">
                {error}
              </p>
            )}
            {savedFlash && (
              <p className="text-sm text-emerald-600 dark:text-emerald-400 text-center inline-flex items-center justify-center gap-1.5 w-full">
                <CheckCircle2 className="w-4 h-4" />
                Atividade salva com sucesso
              </p>
            )}
          </div>
        </Card>
      </PageContainer>
    </>
  );
}
