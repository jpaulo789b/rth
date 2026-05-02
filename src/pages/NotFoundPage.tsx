import { Link } from 'react-router-dom';
import { Header, PageContainer } from '@/components/layout';
import { Card, EmptyState, Button } from '@/components/ui';
import { Compass, ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <>
      <Header title="Página não encontrada" />
      <PageContainer maxWidth="md">
        <Card>
          <EmptyState
            icon={Compass}
            title="Você se perdeu"
            description="A página que você tentou acessar não existe."
            action={
              <Link to="/">
                <Button variant="primary" leftIcon={<ArrowLeft className="w-4 h-4" />}>
                  Voltar para o início
                </Button>
              </Link>
            }
          />
        </Card>
      </PageContainer>
    </>
  );
}
