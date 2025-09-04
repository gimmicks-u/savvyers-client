import { useQuery } from '@tanstack/react-query';
import { getProductById } from '../api';

export function useProductById(id?: number) {
  return useQuery({
    queryKey: ['productById', id],
    queryFn: () => getProductById(id as number),
    enabled: typeof id === 'number' && !Number.isNaN(id),
    staleTime: 60 * 1000,
  });
}

