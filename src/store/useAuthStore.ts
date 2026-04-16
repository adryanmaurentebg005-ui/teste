// src/store/useAuthStore.ts
import { create } from 'zustand';
import api from '../service/api'; // Seu arquivo do axios
import { handleApiError } from '../utils/apiErrorHandler';

interface User {
  id: string;
  nome: string;
  email: string;
}

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
  // Ações
  login: (credentials: { email: string; senha: string }) => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

interface LoginResponse {
  msg: string;
  user?: User;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: false,
  error: null,

  login: async (credentials) => {
    set({ loading: true, error: null });
    try {
      const response = await api.post<LoginResponse>('/login', credentials);

      if (!response.data.user) {
        set({
          loading: false,
          error: 'Resposta de login inválida: usuário não retornado pela API.',
        });
        return;
      }

      set({ user: response.data.user, loading: false });
    } catch (err) {
      const apiError = handleApiError(err);
      set({ error: apiError.message, loading: false });
      throw err; // Lançamos o erro caso o componente precise tratar algo específico
    }
  },

  logout: () => set({ user: null, error: null }),
  
  clearError: () => set({ error: null }),
}));