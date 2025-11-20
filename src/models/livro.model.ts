// Interface base para Livro
export interface Livro {
  id: number;
  titulo: string;
  subtitulo?: string;
  isbn?: string;
  anoPublicacao: number;
  numeroPaginas?: number;
  editora?: string;
  sinopse?: string;
  idioma?: string;
  autorId: number;
  autorNome?: string;
  generoId: number;
  generoNome?: string;
  dataCriacao: string; // ISO date string
  dataAtualizacao?: string; // ISO date string
  ativo: boolean;
}

// Interface para criação de Livro
export interface LivroCreateDto {
  titulo: string;
  subtitulo?: string;
  isbn?: string;
  anoPublicacao: number;
  numeroPaginas?: number;
  editora?: string;
  sinopse?: string;
  idioma?: string;
  autorId: number;
  generoId: number;
}

// Interface para atualização de Livro
export interface LivroUpdateDto {
  titulo?: string;
  subtitulo?: string;
  isbn?: string;
  anoPublicacao?: number;
  numeroPaginas?: number;
  editora?: string;
  sinopse?: string;
  idioma?: string;
  autorId?: number;
  generoId?: number;
}

// Interface de resposta da API para Livro
export interface LivroResponseDto {
  id: number;
  titulo: string;
  subtitulo?: string;
  isbn?: string;
  anoPublicacao: number;
  numeroPaginas?: number;
  editora?: string;
  sinopse?: string;
  idioma?: string;
  autorId: number;
  autorNome?: string;
  generoId: number;
  generoNome?: string;
  dataCriacao: string; // ISO date string
  dataAtualizacao?: string; // ISO date string
  ativo: boolean;
}

// Interface de resposta para lista de livros
export interface LivroResponseDtoIEnumerableResponseViewModel {
  sucesso: boolean;
  mensagem?: string;
  dados?: LivroResponseDto[];
  erros?: string[];
  timestamp: string; // ISO date string
}

// Interface de resposta para livro único
export interface LivroResponseDtoResponseViewModel {
  sucesso: boolean;
  mensagem?: string;
  dados?: LivroResponseDto;
  erros?: string[];
  timestamp: string; // ISO date string
}