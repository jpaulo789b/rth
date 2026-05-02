import { Header, PageContainer } from '@/components/layout';
import { Card, EmptyState } from '@/components/ui';
import { Timer } from 'lucide-react';

export default function TimerPage() {
  return (
    <>
      <Header title="Timer" description="Cronometre uma atividade em tempo real" />
      <PageContainer maxWidth="md">
        <Card>
          <EmptyState
            icon={Timer}
            title="Em construção"
            description="O timer com start/pause/reset/save chega na Etapa 4."
          />
        </Card>
      </PageContainer>
    </>
  );
}
