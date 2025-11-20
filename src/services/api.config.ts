import axios, { AxiosInstance, AxiosRequestConfig, AxiosError } from 'axios';
import { toast } from 'sonner';

// Configuração base da API
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://localhost:51498/api/v1';
const API_TIMEOUT = 30000; // 30 segundos

// Criar instância do axios
const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor de requisição
api.interceptors.request.use(
  (config) => {
    // Adicionar token de autenticação se existir
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Log para debug
    console.log(`[API] ${config.method?.toUpperCase()} ${config.url}`);
    
    return config;
  },
  (error) => {
    console.error('[API] Erro na requisição:', error);
    return Promise.reject(error);
  }
);

// Interceptor de resposta
api.interceptors.response.use(
  (response) => {
    // Log para debug
    console.log(`[API] Resposta ${response.status} para ${response.config.url}`);
    
    // Verificar se a resposta tem a estrutura esperada
    if (response.data && typeof response.data === 'object') {
      // Se a API retornar um ResponseViewModel, verificar sucesso
      if ('sucesso' in response.data && !response.data.sucesso) {
        const mensagem = response.data.mensagem || 'Erro na operação';
        const erros = response.data.erros || [];
        const mensagemCompleta = erros.length > 0 ? `${mensagem}: ${erros.join(', ')}` : mensagem;
        
        toast.error(mensagemCompleta);
        return Promise.reject(new Error(mensagemCompleta));
      }
    }
    
    return response;
  },
  (error: AxiosError) => {
    console.error('[API] Erro na resposta:', error);
    
    let mensagemErro = 'Erro ao conectar com o servidor';
    
    if (error.response) {
      // Erro de resposta do servidor
      const status = error.response.status;
      const data = error.response.data as any;
      
      switch (status) {
        case 400:
          mensagemErro = data?.mensagem || 'Requisição inválida';
          if (data?.erros?.length > 0) {
            mensagemErro += `: ${data.erros.join(', ')}`;
          }
          break;
        case 401:
          mensagemErro = 'Não autorizado. Por favor, faça login novamente.';
          // Limpar token inválido
          localStorage.removeItem('auth_token');
          break;
        case 403:
          mensagemErro = 'Acesso negado. Você não tem permissão para esta operação.';
          break;
        case 404:
          mensagemErro = data?.mensagem || 'Recurso não encontrado';
          break;
        case 409:
          mensagemErro = data?.mensagem || 'Conflito. O recurso já existe.';
          break;
        case 500:
          mensagemErro = 'Erro interno do servidor. Tente novamente mais tarde.';
          break;
        default:
          mensagemErro = data?.mensagem || `Erro ${status}`;
      }
    } else if (error.request) {
      // Erro de rede
      mensagemErro = 'Erro de conexão. Verifique sua internet.';
    } else {
      // Erro de configuração
      mensagemErro = error.message || 'Erro desconhecido';
    }
    
    toast.error(mensagemErro);
    return Promise.reject(new Error(mensagemErro));
  }
);

export default api;