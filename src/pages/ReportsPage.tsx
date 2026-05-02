import { Header, PageContainer } from '@/components/layout';
import { Card, EmptyState } from '@/components/ui';
import { BarChart3 } from 'lucide-react';

export default function ReportsPage() {
  return (
    <>
      <Header title="Relatórios" description="Tempo gasto por categoria, dia, semana e mês" />
      <PageContainer>
        <Card>
          <EmptyState
            icon={BarChart3}
            title="Em construção"
            description="Gráficos por tag e período serão implementados na Etapa 5 com Recharts."
          />
        </Card>
      </PageContainer>
    </>
  );
}
