'use client';

import { useQuery } from '@tanstack/react-query';
import { getProductById, searchProducts, SearchParams } from './api';

export function useSearchProducts(params: SearchParams, enabled = true) {
  return useQuery({
    queryKey: ['products', 'search', params],
    queryFn: () => searchProducts(params),
    enabled: enabled && Boolean(params.keyword?.trim()),
    staleTime: 60_000,
  });
}

export function useProduct(id: string | number, enabled = true) {
  return useQuery({
    queryKey: ['products', 'detail', id],
    queryFn: () => getProductById(id),
    enabled: enabled && Boolean(id),
    staleTime: 60_000,
  });
}
