import { Header, PageContainer } from '@/components/layout';
import { Card, EmptyState } from '@/components/ui';
import { Settings } from 'lucide-react';

export default function SettingsPage() {
  return (
    <>
      <Header
        title="Configurações"
        description="Tema, integração com Gemini e preferências"
      />
      <PageContainer maxWidth="md">
        <Card>
          <EmptyState
            icon={Settings}
            title="Em construção"
            description="A tela de configurações (chave Gemini, tema) chega na Etapa 5.5."
          />
        </Card>
      </PageContainer>
    </>
  );
}
