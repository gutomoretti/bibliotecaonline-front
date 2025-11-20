import api from './api.config';
import {
  GeneroResponseDto,
  GeneroCreateDto,
  GeneroUpdateDto,
  GeneroResponseDtoResponseViewModel,
  GeneroResponseDtoIEnumerableResponseViewModel,
  ResponseViewModel
} from '../models';

export class GeneroService {
  private readonly basePath = '/Generos';

  /**
   * Obter todos os gêneros
   */
  async getAll(): Promise<GeneroResponseDto[]> {
    const response = await api.get<GeneroResponseDtoIEnumerableResponseViewModel>(this.basePath);
    return response.data.dados || [];
  }

  /**
   * Obter gênero por ID
   */
  async getById(id: number): Promise<GeneroResponseDto> {
    const response = await api.get<GeneroResponseDtoResponseViewModel>(`${this.basePath}/${id}`);
    if (!response.data.dados) {
      throw new Error('Gênero não encontrado');
    }
    return response.data.dados;
  }

  /**
   * Criar novo gênero
   */
  async create(genero: GeneroCreateDto): Promise<GeneroResponseDto> {
    const response = await api.post<GeneroResponseDtoResponseViewModel>(this.basePath, genero);
    if (!response.data.dados) {
      throw new Error('Erro ao criar gênero');
    }
    return response.data.dados;
  }

  /**
   * Atualizar gênero existente
   */
  async update(id: number, genero: GeneroUpdateDto): Promise<GeneroResponseDto> {
    const response = await api.put<GeneroResponseDtoResponseViewModel>(`${this.basePath}/${id}`, genero);
    if (!response.data.dados) {
      throw new Error('Erro ao atualizar gênero');
    }
    return response.data.dados;
  }

  /**
   * Remover gênero
   */
  async delete(id: number): Promise<void> {
    await api.delete<ResponseViewModel>(`${this.basePath}/${id}`);
  }
}

// Exportar instância única (singleton)
export const generoService = new GeneroService();