import { useState } from 'react';
import { BarChart3, Clock, ListChecks, PieChart as PieIcon } from 'lucide-react';
import { Header, PageContainer } from '@/components/layout';
import { Card, CardHeader, EmptyState } from '@/components/ui';
import {
  TagDistributionChart,
  TimeByDayChart,
  TimeByTagChart,
} from '@/components/charts';
import { StatCard } from '@/components/dashboard';
import { useStats } from '@/hooks/useStats';
import { formatDurationHuman } from '@/utils/format';
import type { Period } from '@/utils/date';
import { cn } from '@/utils/cn';

const PERIOD_OPTIONS: { value: Period; label: string }[] = [
  { value: 'day', label: 'Hoje' },
  { value: 'week', label: 'Semana' },
  { value: 'month', label: 'Mês' },
];

export default function ReportsPage() {
  const [period, setPeriod] = useState<Period>('week');
  const stats = useStats(period);

  return (
    <>
      <Header
        title="Relatórios"
        description="Tempo gasto por categoria e por dia"
      />
      <PageContainer>
        <div className="space-y-6">
          {/* Period selector */}
          <div className="inline-flex items-center p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
            {PERIOD_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setPeriod(opt.value)}
                className={cn(
                  'h-8 px-4 rounded-md text-sm font-medium transition-colors',
                  period === opt.value
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200',
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {stats.totalSeconds === 0 ? (
            <Card>
              <EmptyState
                icon={BarChart3}
                title="Sem dados neste período"
                description="Registre atividades para ver seus relatórios."
              />
            </Card>
          ) : (
            <>
              {/* Summary cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <StatCard
                  icon={Clock}
                  accent="brand"
                  label="Tempo total"
                  value={formatDurationHuman(stats.totalSeconds)}
                />
                <StatCard
                  icon={ListChecks}
                  accent="emerald"
                  label="Atividades"
                  value={stats.activitiesCount}
                />
                <StatCard
                  icon={PieIcon}
                  accent="amber"
                  label="Categorias"
                  value={stats.byTag.length}
                  hint={stats.topTag ? `Top: ${stats.topTag.tagName}` : undefined}
                />
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <Card>
                  <CardHeader
                    title="Distribuição por tag"
                    description="Proporção do tempo total"
                  />
                  <TagDistributionChart data={stats.byTag} height={260} />
                </Card>

                <Card>
                  <CardHeader
                    title="Ranking por tag"
                    description="Tempo absoluto e percentual"
                  />
                  <TimeByTagChart data={stats.byTag} />
                </Card>
              </div>

              {period !== 'day' && (
                <Card>
                  <CardHeader
                    title="Tempo por dia"
                    description={
                      period === 'week'
                        ? 'Distribuição na semana'
                        : 'Distribuição no mês'
                    }
                  />
                  <TimeByDayChart data={stats.byDay} height={280} />
                </Card>
              )}
            </>
          )}
        </div>
      </PageContainer>
    </>
  );
}
