import { Header, PageContainer } from '@/components/layout';
import { Card, EmptyState } from '@/components/ui';
import { ListChecks } from 'lucide-react';

export default function ActivitiesPage() {
  return (
    <>
      <Header
        title="Atividades"
        description="Registre e gerencie atividades manualmente"
      />
      <PageContainer>
        <Card>
          <EmptyState
            icon={ListChecks}
            title="Em construção"
            description="Lista, filtros e formulário de registro chegam na Etapa 4."
          />
        </Card>
      </PageContainer>
    </>
  );
}
