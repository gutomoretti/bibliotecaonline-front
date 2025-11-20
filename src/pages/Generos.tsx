import { useEffect } from 'react';
import { Layout } from '@/components/common';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui';
import { useGeneroStore } from '@/store';

export default function Generos() {
  const { generos, fetchGeneros, loading, error } = useGeneroStore();

  useEffect(() => {
    fetchGeneros();
  }, [fetchGeneros]);

  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">Gêneros</h1>

        {loading && <div>Carregando...</div>}
        {error && <div className="text-red-600">{error}</div>}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {generos.map((genero) => (
            <Card key={genero.id}>
              <CardHeader>
                <CardTitle>{genero.nome}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">{genero.descricao || '—'}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
}