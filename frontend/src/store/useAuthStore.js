import { create } from 'zustand';
import api from '../api/axios';

export const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem('auth_token'),
  isLoading: false,

  login: async (credentials) => {
    set({ isLoading: true });
    try {
      const { data } = await api.post('/login', credentials);
      localStorage.setItem('auth_token', data.token);
      set({ user: data.user, token: data.token, isLoading: false });
      return true;
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  register: async (userData) => {
    set({ isLoading: true });
    try {
      const { data } = await api.post('/register', userData);
      localStorage.setItem('auth_token', data.token);
      set({ user: data.user, token: data.token, isLoading: false });
      return true;
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  logout: async () => {
    try {
      await api.post('/logout');
    } finally {
      localStorage.removeItem('auth_token');
      set({ user: null, token: null });
    }
  },

  fetchUser: async () => {
    if (!localStorage.getItem('auth_token')) return;
    try {
      const { data } = await api.get('/me');
      set({ user: data });
    } catch (error) {
      localStorage.removeItem('auth_token');
      set({ user: null, token: null });
    }
  }
}));
