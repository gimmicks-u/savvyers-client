'use client';

import { useEffect } from 'react';
import { useComparisonStore } from '@/store/comparisonStore';

export const useComparisonHydration = () => {
  useEffect(() => {
    // 클라이언트 사이드에서만 store를 hydrate
    useComparisonStore.persist.rehydrate();
  }, []);
};
