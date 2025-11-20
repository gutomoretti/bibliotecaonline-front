// Interface base para Gênero
export interface Genero {
  id: number;
  nome: string;
  descricao?: string;
  dataCriacao: string; // ISO date string
  dataAtualizacao?: string; // ISO date string
  ativo: boolean;
}

// Interface para criação de Gênero
export interface GeneroCreateDto {
  nome: string;
  descricao?: string;
}

// Interface para atualização de Gênero
export interface GeneroUpdateDto {
  nome?: string;
  descricao?: string;
}

// Interface de resposta da API para Gênero
export interface GeneroResponseDto {
  id: number;
  nome: string;
  descricao?: string;
  dataCriacao: string; // ISO date string
  dataAtualizacao?: string; // ISO date string
  ativo: boolean;
}

// Interface de resposta para lista de gêneros
export interface GeneroResponseDtoIEnumerableResponseViewModel {
  sucesso: boolean;
  mensagem?: string;
  dados?: GeneroResponseDto[];
  erros?: string[];
  timestamp: string; // ISO date string
}

// Interface de resposta para gênero único
export interface GeneroResponseDtoResponseViewModel {
  sucesso: boolean;
  mensagem?: string;
  dados?: GeneroResponseDto;
  erros?: string[];
  timestamp: string; // ISO date string
}