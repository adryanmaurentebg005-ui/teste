import { AxiosError } from 'axios';

export interface ApiError {
  message: string;
  status: number;
  code?: string;
}

/**
 * Tratador centralizado de erros de API
 * Extrai mensagens específicas do backend
 */
export const handleApiError = (error: unknown): ApiError => {
  const axiosError = error as AxiosError<any>;

  // Erro de rede
  if (!axiosError.response) {
    return {
      message: 'Erro de conexão. Verifique sua internet e tente novamente.',
      status: 0,
      code: 'NETWORK_ERROR',
    };
  }

  const status = axiosError.response.status;
  const data = axiosError.response.data;

  // Tenta extrair mensagem do backend (pode ser 'msg' ou 'error')
  const backendMessage = data?.msg || data?.error || 'Erro ao processar requisição';

  // Tratamento específico por status
  switch (status) {
    case 400:
      return {
        message: backendMessage,
        status,
        code: 'BAD_REQUEST',
      };

    case 401:
      return {
        message: backendMessage || 'Senha ou credenciais inválidas',
        status,
        code: 'UNAUTHORIZED',
      };

    case 404:
      return {
        message: backendMessage || 'Usuário não encontrado',
        status,
        code: 'NOT_FOUND',
      };

    case 500:
      return {
        message: 'Erro no servidor. Tente novamente mais tarde.',
        status,
        code: 'SERVER_ERROR',
      };

    default:
      return {
        message: backendMessage || 'Erro desconhecido',
        status,
        code: 'UNKNOWN_ERROR',
      };
  }
};

/**
 * Valida campos de login
 */
export const validateLoginFields = (email: string, password: string): string | null => {
  if (!email || !password) {
    return 'Por favor, preencha email e senha';
  }

  if (!email.includes('@')) {
    return 'Email inválido';
  }

  if (password.length < 6) {
    return 'Senha deve ter pelo menos 6 caracteres';
  }

  return null;
};

/**
 * Valida campos de registro
 */
export const validateRegisterFields = (
  name: string,
  email: string,
  password: string,
  confirmPassword: string
): string | null => {
  if (!name || !email || !password || !confirmPassword) {
    return 'Por favor, preencha todos os campos';
  }

  if (name.length < 3) {
    return 'Nome deve ter pelo menos 3 caracteres';
  }

  if (!email.includes('@')) {
    return 'Email inválido';
  }

  if (password.length < 6) {
    return 'Senha deve ter pelo menos 6 caracteres';
  }

  if (password !== confirmPassword) {
    return 'As senhas não coincidem';
  }

  return null;
};
