'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '@/features/product/lib/mockData';

interface ComparisonState {
  selectedProducts: Product[];
  addProduct: (product: Product) => void;
  removeProduct: (productId: string) => void;
  clearAll: () => void;
  isProductSelected: (productId: string) => boolean;
  canAddMore: () => boolean;
  getSelectedCount: () => number;
}

const MAX_COMPARISON_PRODUCTS = 4;

export const useComparisonStore = create<ComparisonState>()(
  persist(
    (set, get) => ({
      selectedProducts: [],
      
      addProduct: (product: Product) => {
        const { selectedProducts, canAddMore, isProductSelected } = get();
        
        if (!canAddMore() || isProductSelected(product.id)) {
          return;
        }
        
        set({
          selectedProducts: [...selectedProducts, product],
        });
      },
      
      removeProduct: (productId: string) => {
        set(state => ({
          selectedProducts: state.selectedProducts.filter(
            product => product.id !== productId
          ),
        }));
      },
      
      clearAll: () => {
        set({ selectedProducts: [] });
      },
      
      isProductSelected: (productId: string) => {
        const { selectedProducts } = get();
        return selectedProducts.some(product => product.id === productId);
      },
      
      canAddMore: () => {
        const { selectedProducts } = get();
        return selectedProducts.length < MAX_COMPARISON_PRODUCTS;
      },
      
      getSelectedCount: () => {
        const { selectedProducts } = get();
        return selectedProducts.length;
      },
    }),
    {
      name: 'savvyers-comparison-storage',
      // Only persist the selected products array
      partialize: (state) => ({ selectedProducts: state.selectedProducts }),
    }
  )
);