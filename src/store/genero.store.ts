import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { Genero, GeneroCreateDto, GeneroUpdateDto } from '../models';
import { generoService } from '../services';
import { toast } from 'sonner';

interface GeneroState {
  // Estado
  generos: Genero[];
  generoSelecionado: Genero | null;
  loading: boolean;
  error: string | null;
  
  // Ações
  setGeneros: (generos: Genero[]) => void;
  setGeneroSelecionado: (genero: Genero | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  
  // Operações assíncronas
  fetchGeneros: () => Promise<void>;
  fetchGeneroById: (id: number) => Promise<void>;
  createGenero: (genero: GeneroCreateDto) => Promise<void>;
  updateGenero: (id: number, genero: GeneroUpdateDto) => Promise<void>;
  deleteGenero: (id: number) => Promise<void>;
}

export const useGeneroStore = create<GeneroState>()(
  devtools(
    (set, get) => ({
      // Estado inicial
      generos: [],
      generoSelecionado: null,
      loading: false,
      error: null,
      
      // Ações síncronas
      setGeneros: (generos) => set({ generos }),
      setGeneroSelecionado: (genero) => set({ generoSelecionado: genero }),
      setLoading: (loading) => set({ loading }),
      setError: (error) => set({ error }),
      
      // Operações assíncronas
      fetchGeneros: async () => {
        set({ loading: true, error: null });
        try {
          const generos = await generoService.getAll();
          set({ generos, loading: false });
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Erro ao carregar gêneros';
          set({ error: errorMessage, loading: false });
          toast.error(errorMessage);
        }
      },
      
      fetchGeneroById: async (id) => {
        set({ loading: true, error: null });
        try {
          const genero = await generoService.getById(id);
          set({ generoSelecionado: genero, loading: false });
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Erro ao carregar gênero';
          set({ error: errorMessage, loading: false });
          toast.error(errorMessage);
        }
      },
      
      createGenero: async (genero) => {
        set({ loading: true, error: null });
        try {
          const novoGenero = await generoService.create(genero);
          const { generos } = get();
          set({ 
            generos: [...generos, novoGenero], 
            loading: false 
          });
          toast.success('Gênero criado com sucesso!');
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Erro ao criar gênero';
          set({ error: errorMessage, loading: false });
          toast.error(errorMessage);
        }
      },
      
      updateGenero: async (id, genero) => {
        set({ loading: true, error: null });
        try {
          const generoAtualizado = await generoService.update(id, genero);
          const { generos } = get();
          set({ 
            generos: generos.map(g => g.id === id ? generoAtualizado : g), 
            loading: false 
          });
          toast.success('Gênero atualizado com sucesso!');
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Erro ao atualizar gênero';
          set({ error: errorMessage, loading: false });
          toast.error(errorMessage);
        }
      },
      
      deleteGenero: async (id) => {
        set({ loading: true, error: null });
        try {
          await generoService.delete(id);
          const { generos } = get();
          set({ 
            generos: generos.filter(g => g.id !== id), 
            loading: false 
          });
          toast.success('Gênero removido com sucesso!');
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Erro ao remover gênero';
          set({ error: errorMessage, loading: false });
          toast.error(errorMessage);
        }
      },
    }),
    {
      name: 'genero-store',
    }
  )
);