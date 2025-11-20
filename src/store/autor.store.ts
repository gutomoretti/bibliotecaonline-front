import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { Autor, AutorCreateDto, AutorUpdateDto } from '../models';
import { autorService } from '../services';
import { toast } from 'sonner';

interface AutorState {
  // Estado
  autores: Autor[];
  autorSelecionado: Autor | null;
  loading: boolean;
  error: string | null;
  
  // Ações
  setAutores: (autores: Autor[]) => void;
  setAutorSelecionado: (autor: Autor | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  
  // Operações assíncronas
  fetchAutores: () => Promise<void>;
  fetchAutorById: (id: number) => Promise<void>;
  createAutor: (autor: AutorCreateDto) => Promise<void>;
  updateAutor: (id: number, autor: AutorUpdateDto) => Promise<void>;
  deleteAutor: (id: number) => Promise<void>;
  searchAutoresByName: (nome: string) => Promise<void>;
}

export const useAutorStore = create<AutorState>()(
  devtools(
    (set, get) => ({
      // Estado inicial
      autores: [],
      autorSelecionado: null,
      loading: false,
      error: null,
      
      // Ações síncronas
      setAutores: (autores) => set({ autores }),
      setAutorSelecionado: (autor) => set({ autorSelecionado: autor }),
      setLoading: (loading) => set({ loading }),
      setError: (error) => set({ error }),
      
      // Operações assíncronas
      fetchAutores: async () => {
        set({ loading: true, error: null });
        try {
          const autores = await autorService.getAll();
          set({ autores, loading: false });
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Erro ao carregar autores';
          set({ error: errorMessage, loading: false });
          toast.error(errorMessage);
        }
      },
      
      fetchAutorById: async (id) => {
        set({ loading: true, error: null });
        try {
          const autor = await autorService.getById(id);
          set({ autorSelecionado: autor, loading: false });
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Erro ao carregar autor';
          set({ error: errorMessage, loading: false });
          toast.error(errorMessage);
        }
      },
      
      createAutor: async (autor) => {
        set({ loading: true, error: null });
        try {
          const novoAutor = await autorService.create(autor);
          const { autores } = get();
          set({ 
            autores: [...autores, novoAutor], 
            loading: false 
          });
          toast.success('Autor criado com sucesso!');
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Erro ao criar autor';
          set({ error: errorMessage, loading: false });
          toast.error(errorMessage);
        }
      },
      
      updateAutor: async (id, autor) => {
        set({ loading: true, error: null });
        try {
          const autorAtualizado = await autorService.update(id, autor);
          const { autores } = get();
          set({ 
            autores: autores.map(a => a.id === id ? autorAtualizado : a), 
            loading: false 
          });
          toast.success('Autor atualizado com sucesso!');
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Erro ao atualizar autor';
          set({ error: errorMessage, loading: false });
          toast.error(errorMessage);
        }
      },
      
      deleteAutor: async (id) => {
        set({ loading: true, error: null });
        try {
          await autorService.delete(id);
          const { autores } = get();
          set({ 
            autores: autores.filter(a => a.id !== id), 
            loading: false 
          });
          toast.success('Autor removido com sucesso!');
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Erro ao remover autor';
          set({ error: errorMessage, loading: false });
          toast.error(errorMessage);
        }
      },
      
      searchAutoresByName: async (nome) => {
        set({ loading: true, error: null });
        try {
          const autores = await autorService.searchByName(nome);
          set({ autores, loading: false });
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Erro ao buscar autores';
          set({ error: errorMessage, loading: false });
          toast.error(errorMessage);
        }
      },
    }),
    {
      name: 'autor-store',
    }
  )
);