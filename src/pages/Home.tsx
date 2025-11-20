import { Layout } from '@/components/common';
import { Button, Card, CardContent, CardHeader, CardTitle } from '@/components/ui';
import { Link } from 'react-router-dom';
import { BookOpen, Users, BookmarkPlus } from 'lucide-react';

export default function Home() {
  return (
    <Layout>
      <div className="space-y-8">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <BookOpen className="h-16 w-16 text-blue-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Biblioteca Online</h1>
          <p className="text-gray-600">Gerencie livros, autores e gêneros de forma simples.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BookOpen className="h-5 w-5 text-blue-600 mr-2" />
                Livros
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Link to="/livros">
                <Button className="w-full">Ir para Livros</Button>
              </Link>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="h-5 w-5 text-green-600 mr-2" />
                Autores
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Link to="/autores">
                <Button className="w-full" variant="outline">Ir para Autores</Button>
              </Link>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BookmarkPlus className="h-5 w-5 text-purple-600 mr-2" />
                Gêneros
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Link to="/generos">
                <Button className="w-full" variant="outline">Ir para Gêneros</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}