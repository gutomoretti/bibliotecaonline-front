import api from './api.config';
import {
  AutorResponseDto,
  AutorCreateDto,
  AutorUpdateDto,
  AutorResponseDtoResponseViewModel,
  AutorResponseDtoIEnumerableResponseViewModel,
  ResponseViewModel
} from '../models';

export class AutorService {
  private readonly basePath = '/Autores';

  /**
   * Obter todos os autores
   */
  async getAll(): Promise<AutorResponseDto[]> {
    const response = await api.get<AutorResponseDtoIEnumerableResponseViewModel>(this.basePath);
    return response.data.dados || [];
  }

  /**
   * Obter autor por ID
   */
  async getById(id: number): Promise<AutorResponseDto> {
    const response = await api.get<AutorResponseDtoResponseViewModel>(`${this.basePath}/${id}`);
    if (!response.data.dados) {
      throw new Error('Autor não encontrado');
    }
    return response.data.dados;
  }

  /**
   * Buscar autores por nome
   */
  async searchByName(nome: string): Promise<AutorResponseDto[]> {
    const response = await api.get<AutorResponseDtoIEnumerableResponseViewModel>(`${this.basePath}/buscar/${nome}`);
    return response.data.dados || [];
  }

  /**
   * Criar novo autor
   */
  async create(autor: AutorCreateDto): Promise<AutorResponseDto> {
    const response = await api.post<AutorResponseDtoResponseViewModel>(this.basePath, autor);
    if (!response.data.dados) {
      throw new Error('Erro ao criar autor');
    }
    return response.data.dados;
  }

  /**
   * Atualizar autor existente
   */
  async update(id: number, autor: AutorUpdateDto): Promise<AutorResponseDto> {
    const response = await api.put<AutorResponseDtoResponseViewModel>(`${this.basePath}/${id}`, autor);
    if (!response.data.dados) {
      throw new Error('Erro ao atualizar autor');
    }
    return response.data.dados;
  }

  /**
   * Remover autor
   */
  async delete(id: number): Promise<void> {
    await api.delete<ResponseViewModel>(`${this.basePath}/${id}`);
  }
}

// Exportar instância única (singleton)
export const autorService = new AutorService();