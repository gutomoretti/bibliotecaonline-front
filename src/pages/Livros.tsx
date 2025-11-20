import { useEffect } from 'react';
import { Layout } from '@/components/common';
import { Button, Card, CardContent, CardHeader, CardTitle } from '@/components/ui';
import { useLivroStore } from '@/store';

export default function Livros() {
  const { livros, fetchLivros, loading, error } = useLivroStore();

  useEffect(() => {
    fetchLivros();
  }, [fetchLivros]);

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Livros</h1>
          <Button>Novo Livro</Button>
        </div>

        {loading && <div>Carregando...</div>}
        {error && <div className="text-red-600">{error}</div>}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {livros.map((livro) => (
            <Card key={livro.id}>
              <CardHeader>
                <CardTitle>{livro.titulo}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">{livro.autorNome} • {livro.generoNome}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
}