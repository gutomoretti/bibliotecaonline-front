import { useEffect } from 'react';
import { Layout } from '@/components/common';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui';
import { useAutorStore } from '@/store';

export default function Autores() {
  const { autores, fetchAutores, loading, error } = useAutorStore();

  useEffect(() => {
    fetchAutores();
  }, [fetchAutores]);

  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">Autores</h1>

        {loading && <div>Carregando...</div>}
        {error && <div className="text-red-600">{error}</div>}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {autores.map((autor) => (
            <Card key={autor.id}>
              <CardHeader>
                <CardTitle>{autor.nome}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">{autor.nacionalidade || 'N/A'}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
}