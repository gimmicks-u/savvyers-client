'use client';

import { http } from '@/remote/http';
import { PageResponseDTO, ProductDTO } from './types';
import { mapProductDTOToFood, mapProductListDTOToFoods } from './mappers';
import { Food } from '@/types/food';

export interface SearchParams {
  keyword: string;
  page?: number;
  size?: number;
}

export async function searchProducts({
  keyword,
  page = 0,
  size = 10,
}: SearchParams): Promise<{
  items: Food[];
  total: number;
  page: number;
  size: number;
  totalPages: number;
}> {
  const { data } = await http.get<PageResponseDTO<ProductDTO>>(
    '/api/products/search',
    {
      params: { keyword, page, size },
    },
  );

  return {
    items: mapProductListDTOToFoods(data.content),
    total: data.totalElements,
    page: data.number,
    size: data.size,
    totalPages: data.totalPages,
  };
}

export async function getProductById(id: string | number): Promise<Food> {
  const { data } = await http.get<ProductDTO>(`/api/products/${id}`);
  return mapProductDTOToFood(data);
}
