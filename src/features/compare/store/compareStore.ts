import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '@/types';
import { MAX_COMPARE_PRODUCTS } from '@/constants';

interface CompareStore {
  products: Product[];
  isOpen: boolean;
  
  // Actions
  addProduct: (product: Product) => boolean;
  removeProduct: (productId: string) => void;
  clearAll: () => void;
  toggleOpen: () => void;
  setOpen: (open: boolean) => void;
  hasProduct: (productId: string) => boolean;
  canAdd: () => boolean;
}

export const useCompareStore = create<CompareStore>()(
  persist(
    (set, get) => ({
      products: [],
      isOpen: false,

      addProduct: (product) => {
        const state = get();
        
        // 이미 추가된 제품인지 확인
        if (state.hasProduct(product.id)) {
          return false;
        }
        
        // 최대 개수 확인
        if (!state.canAdd()) {
          return false;
        }

        set({ 
          products: [...state.products, product],
          isOpen: true // 제품 추가 시 자동으로 비교 바 열기
        });
        
        return true;
      },

      removeProduct: (productId) => {
        set((state) => ({
          products: state.products.filter(p => p.id !== productId)
        }));
      },

      clearAll: () => {
        set({ products: [], isOpen: false });
      },

      toggleOpen: () => {
        set((state) => ({ isOpen: !state.isOpen }));
      },

      setOpen: (open) => {
        set({ isOpen: open });
      },

      hasProduct: (productId) => {
        return get().products.some(p => p.id === productId);
      },

      canAdd: () => {
        return get().products.length < MAX_COMPARE_PRODUCTS;
      },
    }),
    {
      name: 'compare-storage', // 로컬 스토리지 키
      partialize: (state) => ({ products: state.products }), // isOpen은 저장하지 않음
    }
  )
);
