import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Food } from '@/types/food';

interface ComparisonStore {
  // 비교할 음식 목록 (최대 4개)
  selectedFoods: Food[];

  // Drawer 표시 상태
  isDrawerOpen: boolean;

  // 음식 추가 (최대 4개 제한)
  addFood: (food: Food) => boolean;

  // 음식 제거
  removeFood: (foodId: string) => void;

  // 전체 초기화
  clearAll: () => void;

  // 특정 음식이 선택되었는지 확인
  isSelected: (foodId: string) => boolean;

  // 선택된 음식 개수 가져오기
  getCount: () => number;

  // 최대 선택 가능 여부 확인
  isFull: () => boolean;

  // Drawer 토글
  toggleDrawer: () => void;

  // Drawer 열기
  openDrawer: () => void;

  // Drawer 닫기
  closeDrawer: () => void;
}

const MAX_COMPARISON_ITEMS = 4;

// Zustand 스토어 생성 (로컬 스토리지 영속성 포함)
export const useComparisonStore = create<ComparisonStore>()(
  persist(
    (set, get) => ({
      selectedFoods: [],
      isDrawerOpen: true, // 기본값: 열린 상태

      addFood: (food: Food) => {
        const state = get();

        // 이미 선택된 음식인지 확인
        if (state.isSelected(food.id)) {
          return false;
        }

        // 최대 개수 초과 체크
        if (state.selectedFoods.length >= MAX_COMPARISON_ITEMS) {
          return false;
        }

        set({
          selectedFoods: [...state.selectedFoods, food],
        });

        return true;
      },

      removeFood: (foodId: string) => {
        set((state) => ({
          selectedFoods: state.selectedFoods.filter((f) => f.id !== foodId),
        }));
      },

      clearAll: () => {
        set({ selectedFoods: [] });
      },

      isSelected: (foodId: string) => {
        return get().selectedFoods.some((f) => f.id === foodId);
      },

      getCount: () => {
        return get().selectedFoods.length;
      },

      isFull: () => {
        return get().selectedFoods.length >= MAX_COMPARISON_ITEMS;
      },

      toggleDrawer: () => {
        set((state) => ({ isDrawerOpen: !state.isDrawerOpen }));
      },

      openDrawer: () => {
        set({ isDrawerOpen: true });
      },

      closeDrawer: () => {
        set({ isDrawerOpen: false });
      },
    }),
    {
      name: 'food-comparison-storage', // 로컬 스토리지 키 이름
      storage: createJSONStorage(() => localStorage), // 명시적 storage 설정
      partialize: (state) => ({
        selectedFoods: state.selectedFoods,
        isDrawerOpen: state.isDrawerOpen,
      }), // 저장할 상태 지정
      skipHydration: true, // hydration 문제 방지
    },
  ),
);

// 최대 비교 가능 개수 내보내기
export { MAX_COMPARISON_ITEMS };
