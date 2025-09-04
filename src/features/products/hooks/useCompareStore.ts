"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "../types";
import { MAX_COMPARE } from "../constants/nutrition";

interface CompareStore {
  items: Product[];
  add: (product: Product) => void;
  remove: (id: number) => void;
  clear: () => void;
  has: (id: number) => boolean;
  canAdd: (id?: number) => boolean;
}

export const useCompareStore = create<CompareStore>()(
  persist(
    (set, get) => ({
      items: [],
      add: (product) => {
        const { items } = get();
        if (items.find((i) => i.id === product.id)) return;
        if (items.length >= MAX_COMPARE) return;
        set({ items: [...items, product] });
      },
      remove: (id) => set({ items: get().items.filter((i) => i.id !== id) }),
      clear: () => set({ items: [] }),
      has: (id) => get().items.some((i) => i.id === id),
      canAdd: (id) => {
        const { items } = get();
        return (
          (typeof id === "number" && items.some((i) => i.id === id)) ||
          items.length < MAX_COMPARE
        );
      },
    }),
    { name: "compare-products" }
  )
);

