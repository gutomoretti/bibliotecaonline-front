// Exportar todas as stores
export * from './autor.store';
export * from './genero.store';
export * from './livro.store';

// Store de UI/Layout
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

interface UIState {
  // Estado do sidebar
  sidebarOpen: boolean;
  
  // Estado de loading global
  globalLoading: boolean;
  
  // Ações
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setGlobalLoading: (loading: boolean) => void;
}

export const useUIStore = create<UIState>()(
  devtools(
    (set) => ({
      sidebarOpen: false,
      globalLoading: false,
      
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      setGlobalLoading: (loading) => set({ globalLoading: loading }),
    }),
    {
      name: 'ui-store',
    }
  )
);