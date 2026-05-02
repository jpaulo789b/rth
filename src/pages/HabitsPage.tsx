import { Header, PageContainer } from '@/components/layout';
import { Card, EmptyState } from '@/components/ui';
import { Target } from 'lucide-react';

export default function HabitsPage() {
  return (
    <>
      <Header title="Hábitos" description="Cadastre hábitos e marque seu progresso diário" />
      <PageContainer>
        <Card>
          <EmptyState
            icon={Target}
            title="Em construção"
            description="A gestão de hábitos será implementada na Etapa 6."
          />
        </Card>
      </PageContainer>
    </>
  );
}
