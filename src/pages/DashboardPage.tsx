import { Link } from 'react-router-dom';
import {
  Clock,
  CalendarDays,
  CalendarRange,
  TrendingUp,
  Timer as TimerIcon,
  Plus,
  PieChart as PieIcon,
  BarChart3,
} from 'lucide-react';
import { Header, PageContainer } from '@/components/layout';
import { Card, CardHeader, Button, EmptyState } from '@/components/ui';
import { StatCard, RecentActivities } from '@/components/dashboard';
import { TagDistributionChart, TimeByDayChart } from '@/components/charts';
import { useStats } from '@/hooks/useStats';
import { useActivityStore } from '@/stores';
import { formatDurationHuman } from '@/utils/format';

export default function DashboardPage() {
  const today = useStats('day');
  const week = useStats('week');
  const month = useStats('month');
  const totalActivities = useActivityStore((s) => s.activities.length);

  const hasData = totalActivities > 0;

  return (
    <>
      <Header
        title="Dashboard"
        description="Visão geral do seu tempo e hábitos"
        actions={
          <Link to="/timer">
            <Button size="sm" leftIcon={<TimerIcon className="w-4 h-4" />}>
              <span className="hidden sm:inline">Iniciar timer</span>
              <span className="sm:hidden">Timer</span>
            </Button>
          </Link>
        }
      />
      <PageContainer>
        {!hasData ? (
          <Card>
            <EmptyState
              icon={TimerIcon}
              title="Comece a registrar seu tempo"
              description="Você ainda não tem atividades. Use o timer ou registre manualmente."
              action={
                <div className="flex flex-wrap gap-2 justify-center">
                  <Link to="/timer">
                    <Button leftIcon={<TimerIcon className="w-4 h-4" />}>
                      Abrir timer
                    </Button>
                  </Link>
                  <Link to="/atividades">
                    <Button
                      variant="outline"
                      leftIcon={<Plus className="w-4 h-4" />}
                    >
                      Adicionar atividade
                    </Button>
                  </Link>
                </div>
              }
            />
          </Card>
        ) : (
          <div className="space-y-6">
            {/* Stat cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <StatCard
                icon={Clock}
                accent="brand"
                label="Hoje"
                value={formatDurationHuman(today.totalSeconds)}
                hint={`${today.activitiesCount} atividade${today.activitiesCount === 1 ? '' : 's'}`}
              />
              <StatCard
                icon={CalendarDays}
                accent="emerald"
                label="Esta semana"
                value={formatDurationHuman(week.totalSeconds)}
                hint={`${week.activitiesCount} atividade${week.activitiesCount === 1 ? '' : 's'}`}
              />
              <StatCard
                icon={CalendarRange}
                accent="amber"
                label="Este mês"
                value={formatDurationHuman(month.totalSeconds)}
                hint={`${month.activitiesCount} atividade${month.activitiesCount === 1 ? '' : 's'}`}
              />
              <StatCard
                icon={TrendingUp}
                accent="rose"
                label="Tag em destaque"
                value={week.topTag?.tagName ?? '—'}
                hint={
                  week.topTag
                    ? `${formatDurationHuman(week.topTag.totalSeconds)} esta semana`
                    : 'Sem dados na semana'
                }
              />
            </div>

            {/* Charts row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Card>
                <CardHeader
                  title="Distribuição por tag"
                  description="Esta semana"
                />
                {week.byTag.length === 0 ? (
                  <EmptyState
                    icon={PieIcon}
                    title="Sem dados nesta semana"
                    description="Registre atividades para ver a distribuição."
                  />
                ) : (
                  <TagDistributionChart data={week.byTag} />
                )}
              </Card>

              <Card>
                <CardHeader
                  title="Tempo por dia"
                  description="Esta semana"
                />
                {week.totalSeconds === 0 ? (
                  <EmptyState
                    icon={BarChart3}
                    title="Sem dados nesta semana"
                    description="Suas atividades vão aparecer aqui."
                  />
                ) : (
                  <TimeByDayChart data={week.byDay} />
                )}
              </Card>
            </div>

            <RecentActivities limit={5} />
          </div>
        )}
      </PageContainer>
    </>
  );
}
