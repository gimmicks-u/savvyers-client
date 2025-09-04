import { useQuery } from '@tanstack/react-query';
import { searchProducts } from '../api';

export function useProductSearch(keyword: string, page = 1, size = 20) {
  return useQuery({
    queryKey: ['productSearch', { keyword, page, size }],
    queryFn: () => searchProducts(keyword, page, size),
    enabled: Boolean(keyword && keyword.trim().length > 0),
    staleTime: 60 * 1000,
  });
}

