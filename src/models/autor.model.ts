// Interface base para Autor
export interface Autor {
  id: number;
  nome: string;
  biografia?: string;
  dataNascimento?: string; // ISO date string
  nacionalidade?: string;
  dataCriacao: string; // ISO date string
  dataAtualizacao?: string; // ISO date string
  ativo: boolean;
}

// Interface para criação de Autor
export interface AutorCreateDto {
  nome: string;
  biografia?: string;
  dataNascimento?: string; // ISO date string
  nacionalidade?: string;
}

// Interface para atualização de Autor
export interface AutorUpdateDto {
  nome?: string;
  biografia?: string;
  dataNascimento?: string; // ISO date string
  nacionalidade?: string;
}

// Interface de resposta da API para Autor
export interface AutorResponseDto {
  id: number;
  nome: string;
  biografia?: string;
  dataNascimento?: string; // ISO date string
  nacionalidade?: string;
  dataCriacao: string; // ISO date string
  dataAtualizacao?: string; // ISO date string
  ativo: boolean;
}

// Interface de resposta genérica da API
export interface ResponseViewModel<T = any> {
  sucesso: boolean;
  mensagem?: string;
  dados?: T;
  erros?: string[];
  timestamp: string; // ISO date string
}

// Interface de resposta para lista de autores
export interface AutorResponseDtoIEnumerableResponseViewModel {
  sucesso: boolean;
  mensagem?: string;
  dados?: AutorResponseDto[];
  erros?: string[];
  timestamp: string; // ISO date string
}

// Interface de resposta para autor único
export interface AutorResponseDtoResponseViewModel {
  sucesso: boolean;
  mensagem?: string;
  dados?: AutorResponseDto;
  erros?: string[];
  timestamp: string; // ISO date string
}