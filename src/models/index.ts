// Exportar todas as interfaces dos models
export * from './autor.model';
export * from './genero.model';
export * from './livro.model';

// Interface para configuração da API
export interface ApiConfig {
  baseURL: string;
  timeout: number;
  headers?: Record<string, string>;
}

// Interface para filtros de busca
export interface SearchFilters {
  page?: number;
  pageSize?: number;
  searchTerm?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// Interface para paginação
export interface PaginationInfo {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

// Interface para estado de loading
export interface LoadingState {
  isLoading: boolean;
  error: string | null;
}

// Interface para estado de formulário
export interface FormState<T = any> {
  data: T;
  errors: Record<string, string>;
  isSubmitting: boolean;
  isValid: boolean;
}