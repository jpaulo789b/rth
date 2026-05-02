import { Header, PageContainer } from '@/components/layout';
import { Card, EmptyState } from '@/components/ui';
import { LayoutDashboard } from 'lucide-react';

export default function DashboardPage() {
  return (
    <>
      <Header
        title="Dashboard"
        description="Visão geral do seu tempo e hábitos"
      />
      <PageContainer>
        <Card>
          <EmptyState
            icon={LayoutDashboard}
            title="Em construção"
            description="O dashboard com estatísticas e gráficos será implementado na Etapa 5."
          />
        </Card>
      </PageContainer>
    </>
  );
}
