import { Fragment } from 'react';
import type { ReactNode } from 'react';

/**
 * Renderizador minimalista de markdown para a saída do Gemini.
 * Suporta apenas o subconjunto que pedimos nos prompts:
 *   - **negrito** inline
 *   - listas com "- "
 *   - listas numeradas "1. "
 *   - parágrafos separados por linhas em branco
 *
 * Mantemos isso pequeno (sem dependências externas) porque a saída
 * do LLM é controlada pelos prompts que escrevemos.
 */
interface MarkdownLiteProps {
  text: string;
  className?: string;
}

function renderInline(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-slate-900 dark:text-slate-100">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

export function MarkdownLite({ text, className }: MarkdownLiteProps) {
  const blocks = text.trim().split(/\n\s*\n+/);

  return (
    <div
      className={
        'space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed ' +
        (className ?? '')
      }
    >
      {blocks.map((block, idx) => {
        const lines = block.split('\n').map((l) => l.trimEnd());
        const isUnordered = lines.every((l) => /^\s*-\s+/.test(l));
        const isOrdered = lines.every((l) => /^\s*\d+\.\s+/.test(l));

        if (isUnordered) {
          return (
            <ul key={idx} className="space-y-1 pl-5 list-disc marker:text-slate-400">
              {lines.map((l, i) => (
                <li key={i}>{renderInline(l.replace(/^\s*-\s+/, ''))}</li>
              ))}
            </ul>
          );
        }

        if (isOrdered) {
          return (
            <ol key={idx} className="space-y-2 pl-5 list-decimal marker:text-slate-400">
              {lines.map((l, i) => (
                <li key={i}>{renderInline(l.replace(/^\s*\d+\.\s+/, ''))}</li>
              ))}
            </ol>
          );
        }

        // Parágrafo: junta linhas com espaço
        return <p key={idx}>{renderInline(lines.join(' '))}</p>;
      })}
    </div>
  );
}
