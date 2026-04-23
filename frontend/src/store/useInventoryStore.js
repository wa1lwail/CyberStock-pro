import { create } from 'zustand';
import api from '../api/axios';

export const useInventoryStore = create((set, get) => ({
  products: [],
  categories: [],
  isLoading: false,

  fetchCategories: async () => {
    set({ isLoading: true });
    try {
      const { data } = await api.get('/categories');
      set({ categories: data, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
    }
  },

  addCategory: async (name) => {
    const { data } = await api.post('/categories', { name });
    set((state) => ({ categories: [...state.categories, data] }));
  },

  updateCategory: async (id, name) => {
    const { data } = await api.put(`/categories/${id}`, { name });
    set((state) => ({
      categories: state.categories.map((c) => (c.id === id ? data : c)),
    }));
  },

  deleteCategory: async (id) => {
    await api.delete(`/categories/${id}`);
    set((state) => ({
      categories: state.categories.filter((c) => c.id !== id),
    }));
  },

  fetchProducts: async () => {
    set({ isLoading: true });
    try {
      const { data } = await api.get('/products');
      set({ products: data, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
    }
  },

  addProduct: async (productData) => {
    const { data } = await api.post('/products', productData);
    set((state) => ({ products: [...state.products, data] }));
  },

  updateProduct: async (id, productData) => {
    const { data } = await api.put(`/products/${id}`, productData);
    set((state) => ({
      products: state.products.map((p) => (p.id === id ? data : p)),
    }));
  },

  deleteProduct: async (id) => {
    await api.delete(`/products/${id}`);
    set((state) => ({
      products: state.products.filter((p) => p.id !== id),
    }));
  },
}));
