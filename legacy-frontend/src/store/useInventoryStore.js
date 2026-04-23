import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

const initialCategories = [
  { id: '1', name: 'Fruits' },
  { id: '2', name: 'Vegetables' },
  { id: '3', name: 'Dairy' },
  { id: '4', name: 'Bakery' },
  { id: '5', name: 'Meat' },
];

const initialProducts = [
  { id: '1', name: 'Apple', price: 1.5, quantity: 50, categoryId: '1' },
  { id: '2', name: 'Banana', price: 0.5, quantity: 120, categoryId: '1' },
  { id: '3', name: 'Carrot', price: 0.8, quantity: 15, categoryId: '2' },
  { id: '4', name: 'Milk', price: 2.5, quantity: 30, categoryId: '3' },
  { id: '5', name: 'Bread', price: 3.0, quantity: 20, categoryId: '4' },
  { id: '6', name: 'Steak', price: 15.0, quantity: 8, categoryId: '5' },
];

export const useInventoryStore = create(
  persist(
    (set, get) => ({
      products: [],
      categories: [],
      isInitialized: false,

      initializeStore: () => {
        if (!get().isInitialized) {
          set({ 
            products: initialProducts, 
            categories: initialCategories,
            isInitialized: true 
          });
        }
      },

      // Categories CRUD
      addCategory: (category) => set((state) => ({
        categories: [...state.categories, { ...category, id: crypto.randomUUID() }]
      })),
      updateCategory: (id, updatedCategory) => set((state) => ({
        categories: state.categories.map((cat) => cat.id === id ? { ...cat, ...updatedCategory } : cat)
      })),
      deleteCategory: (id) => set((state) => ({
        categories: state.categories.filter((cat) => cat.id !== id),
        // Also remove products belonging to this category or set categoryId to null
        products: state.products.map(p => p.categoryId === id ? { ...p, categoryId: null } : p)
      })),

      // Products CRUD
      addProduct: (product) => set((state) => ({
        products: [...state.products, { ...product, id: crypto.randomUUID() }]
      })),
      updateProduct: (id, updatedProduct) => set((state) => ({
        products: state.products.map((p) => p.id === id ? { ...p, ...updatedProduct } : p)
      })),
      deleteProduct: (id) => set((state) => ({
        products: state.products.filter((p) => p.id !== id)
      })),

      // Stock management
      updateStock: (id, quantity) => set((state) => ({
        products: state.products.map((p) => p.id === id ? { ...p, quantity: Math.max(0, quantity) } : p)
      })),
    }),
    {
      name: 'inventory-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
