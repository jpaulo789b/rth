import { useState } from 'react';
import { Modal, Input, Button } from '@/components/ui';
import { TAG_COLORS } from '@/types';
import type { TagColor } from '@/types';
import { useTagStore } from '@/stores';
import { getColorClasses } from '@/lib/colors';
import { cn } from '@/utils/cn';

interface NewTagModalProps {
  open: boolean;
  onClose: () => void;
  onCreated?: (tagId: string) => void;
}

export function NewTagModal({ open, onClose, onCreated }: NewTagModalProps) {
  const addTag = useTagStore((s) => s.addTag);
  const [name, setName] = useState('');
  const [color, setColor] = useState<TagColor>('indigo');
  const [error, setError] = useState<string | null>(null);

  const reset = () => {
    setName('');
    setColor('indigo');
    setError(null);
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleSubmit = () => {
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Informe um nome para a tag');
      return;
    }
    const tag = addTag({ name: trimmed, color });
    onCreated?.(tag.id);
    handleClose();
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Nova tag"
      description="Crie uma categoria para organizar suas atividades"
      size="sm"
      footer={
        <>
          <Button variant="ghost" onClick={handleClose}>
            Cancelar
          </Button>
          <Button onClick={handleSubmit}>Criar tag</Button>
        </>
      }
    >
      <div className="space-y-4">
        <Input
          label="Nome"
          autoFocus
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (error) setError(null);
          }}
          placeholder="Ex: Leitura"
          error={error}
        />
        <div>
          <span className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Cor
          </span>
          <div className="flex flex-wrap gap-2">
            {TAG_COLORS.map((c) => {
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
      </div>
    </Modal>
  );
}
