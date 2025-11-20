// Exportar todos os serviços
export * from './api.config';
export * from './autor.service';
export * from './genero.service';
export * from './livro.service';

// Tipos úteis para os serviços
export interface ServiceError {
  message: string;
  code?: string;
  details?: any;
}

export interface ServiceResult<T> {
  data?: T;
  error?: ServiceError;
  success: boolean;
}