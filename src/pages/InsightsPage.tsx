import { Header, PageContainer } from '@/components/layout';
import { Card, EmptyState } from '@/components/ui';
import { Sparkles } from 'lucide-react';

export default function InsightsPage() {
  return (
    <>
      <Header
        title="Insights IA"
        description="Análises do seu tempo e hábitos geradas pelo Gemini"
      />
      <PageContainer>
        <Card>
          <EmptyState
            icon={Sparkles}
            title="Em construção"
            description="Resumo semanal, insights de hábitos e sugestões de melhoria chegam na Etapa 5.5."
          />
        </Card>
      </PageContainer>
    </>
  );
}
