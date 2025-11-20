import api from './api.config';
import {
  LivroResponseDto,
  LivroCreateDto,
  LivroUpdateDto,
  LivroResponseDtoResponseViewModel,
  LivroResponseDtoIEnumerableResponseViewModel,
  ResponseViewModel
} from '../models';

export class LivroService {
  private readonly basePath = '/Livros';

  /**
   * Obter todos os livros
   */
  async getAll(): Promise<LivroResponseDto[]> {
    const response = await api.get<LivroResponseDtoIEnumerableResponseViewModel>(this.basePath);
    return response.data.dados || [];
  }

  /**
   * Obter livro por ID
   */
  async getById(id: number): Promise<LivroResponseDto> {
    const response = await api.get<LivroResponseDtoResponseViewModel>(`${this.basePath}/${id}`);
    if (!response.data.dados) {
      throw new Error('Livro não encontrado');
    }
    return response.data.dados;
  }

  /**
   * Buscar livros por título
   */
  async searchByTitle(titulo: string): Promise<LivroResponseDto[]> {
    const response = await api.get<LivroResponseDtoIEnumerableResponseViewModel>(`${this.basePath}/buscar/titulo/${titulo}`);
    return response.data.dados || [];
  }

  /**
   * Buscar livros por autor
   */
  async getByAutor(autorId: number): Promise<LivroResponseDto[]> {
    const response = await api.get<LivroResponseDtoIEnumerableResponseViewModel>(`${this.basePath}/autor/${autorId}`);
    return response.data.dados || [];
  }

  /**
   * Buscar livros por gênero
   */
  async getByGenero(generoId: number): Promise<LivroResponseDto[]> {
    const response = await api.get<LivroResponseDtoIEnumerableResponseViewModel>(`${this.basePath}/genero/${generoId}`);
    return response.data.dados || [];
  }

  /**
   * Buscar livros por ano de publicação
   */
  async getByYear(ano: number): Promise<LivroResponseDto[]> {
    const response = await api.get<LivroResponseDtoIEnumerableResponseViewModel>(`${this.basePath}/ano/${ano}`);
    return response.data.dados || [];
  }

  /**
   * Criar novo livro
   */
  async create(livro: LivroCreateDto): Promise<LivroResponseDto> {
    const response = await api.post<LivroResponseDtoResponseViewModel>(this.basePath, livro);
    if (!response.data.dados) {
      throw new Error('Erro ao criar livro');
    }
    return response.data.dados;
  }

  /**
   * Atualizar livro existente
   */
  async update(id: number, livro: LivroUpdateDto): Promise<LivroResponseDto> {
    const response = await api.put<LivroResponseDtoResponseViewModel>(`${this.basePath}/${id}`, livro);
    if (!response.data.dados) {
      throw new Error('Erro ao atualizar livro');
    }
    return response.data.dados;
  }

  /**
   * Remover livro
   */
  async delete(id: number): Promise<void> {
    await api.delete<ResponseViewModel>(`${this.basePath}/${id}`);
  }
}

// Exportar instância única (singleton)
export const livroService = new LivroService();