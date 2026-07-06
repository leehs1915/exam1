import { create } from 'zustand';
import { api } from '../api/client';

interface AuthStore {
  isAdmin: boolean;
  login: (password: string) => Promise<void>;
  logout: () => void;
  checkAuth: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  isAdmin: !!localStorage.getItem('admin_token'),

  login: async (password) => {
    const data = await api.post<{ token: string }>('/api/admin/login', { password });
    localStorage.setItem('admin_token', data.token);
    set({ isAdmin: true });
  },

  logout: () => {
    localStorage.removeItem('admin_token');
    set({ isAdmin: false });
  },

  checkAuth: () => {
    set({ isAdmin: !!localStorage.getItem('admin_token') });
  },
}));
