import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { Livro, LivroCreateDto, LivroUpdateDto } from '../models';
import { livroService } from '../services';
import { toast } from 'sonner';

interface LivroState {
  // Estado
  livros: Livro[];
  livroSelecionado: Livro | null;
  loading: boolean;
  error: string | null;
  filtros: {
    autorId?: number;
    generoId?: number;
    ano?: number;
    titulo?: string;
  };
  
  // Ações
  setLivros: (livros: Livro[]) => void;
  setLivroSelecionado: (livro: Livro | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setFiltros: (filtros: Partial<LivroState['filtros']>) => void;
  limparFiltros: () => void;
  
  // Operações assíncronas
  fetchLivros: () => Promise<void>;
  fetchLivroById: (id: number) => Promise<void>;
  createLivro: (livro: LivroCreateDto) => Promise<void>;
  updateLivro: (id: number, livro: LivroUpdateDto) => Promise<void>;
  deleteLivro: (id: number) => Promise<void>;
  searchLivrosByTitle: (titulo: string) => Promise<void>;
  fetchLivrosByAutor: (autorId: number) => Promise<void>;
  fetchLivrosByGenero: (generoId: number) => Promise<void>;
  fetchLivrosByYear: (ano: number) => Promise<void>;
}

export const useLivroStore = create<LivroState>()(
  devtools(
    (set, get) => ({
      // Estado inicial
      livros: [],
      livroSelecionado: null,
      loading: false,
      error: null,
      filtros: {},
      
      // Ações síncronas
      setLivros: (livros) => set({ livros }),
      setLivroSelecionado: (livro) => set({ livroSelecionado: livro }),
      setLoading: (loading) => set({ loading }),
      setError: (error) => set({ error }),
      setFiltros: (filtros) => set((state) => ({ filtros: { ...state.filtros, ...filtros } })),
      limparFiltros: () => set({ filtros: {} }),
      
      // Operações assíncronas
      fetchLivros: async () => {
        set({ loading: true, error: null });
        try {
          const livros = await livroService.getAll();
          set({ livros, loading: false });
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Erro ao carregar livros';
          set({ error: errorMessage, loading: false });
          toast.error(errorMessage);
        }
      },
      
      fetchLivroById: async (id) => {
        set({ loading: true, error: null });
        try {
          const livro = await livroService.getById(id);
          set({ livroSelecionado: livro, loading: false });
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Erro ao carregar livro';
          set({ error: errorMessage, loading: false });
          toast.error(errorMessage);
        }
      },
      
      createLivro: async (livro) => {
        set({ loading: true, error: null });
        try {
          const novoLivro = await livroService.create(livro);
          const { livros } = get();
          set({ 
            livros: [...livros, novoLivro], 
            loading: false 
          });
          toast.success('Livro criado com sucesso!');
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Erro ao criar livro';
          set({ error: errorMessage, loading: false });
          toast.error(errorMessage);
        }
      },
      
      updateLivro: async (id, livro) => {
        set({ loading: true, error: null });
        try {
          const livroAtualizado = await livroService.update(id, livro);
          const { livros } = get();
          set({ 
            livros: livros.map(l => l.id === id ? livroAtualizado : l), 
            loading: false 
          });
          toast.success('Livro atualizado com sucesso!');
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Erro ao atualizar livro';
          set({ error: errorMessage, loading: false });
          toast.error(errorMessage);
        }
      },
      
      deleteLivro: async (id) => {
        set({ loading: true, error: null });
        try {
          await livroService.delete(id);
          const { livros } = get();
          set({ 
            livros: livros.filter(l => l.id !== id), 
            loading: false 
          });
          toast.success('Livro removido com sucesso!');
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Erro ao remover livro';
          set({ error: errorMessage, loading: false });
          toast.error(errorMessage);
        }
      },
      
      searchLivrosByTitle: async (titulo) => {
        set({ loading: true, error: null });
        try {
          const livros = await livroService.searchByTitle(titulo);
          set({ livros, loading: false });
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Erro ao buscar livros';
          set({ error: errorMessage, loading: false });
          toast.error(errorMessage);
        }
      },
      
      fetchLivrosByAutor: async (autorId) => {
        set({ loading: true, error: null });
        try {
          const livros = await livroService.getByAutor(autorId);
          set({ livros, loading: false });
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Erro ao buscar livros por autor';
          set({ error: errorMessage, loading: false });
          toast.error(errorMessage);
        }
      },
      
      fetchLivrosByGenero: async (generoId) => {
        set({ loading: true, error: null });
        try {
          const livros = await livroService.getByGenero(generoId);
          set({ livros, loading: false });
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Erro ao buscar livros por gênero';
          set({ error: errorMessage, loading: false });
          toast.error(errorMessage);
        }
      },
      
      fetchLivrosByYear: async (ano) => {
        set({ loading: true, error: null });
        try {
          const livros = await livroService.getByYear(ano);
          set({ livros, loading: false });
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Erro ao buscar livros por ano';
          set({ error: errorMessage, loading: false });
          toast.error(errorMessage);
        }
      },
    }),
    {
      name: 'livro-store',
    }
  )
);