'use client';

import { useSearchParams as useNextSearchParams, useRouter } from 'next/navigation';
import { useCallback, useMemo } from 'react';
import { SearchFilterParams, ProductCategory } from '@/types';

export function useSearchParams() {
  const searchParams = useNextSearchParams();
  const router = useRouter();

  // URL에서 필터 파라미터 파싱
  const filters = useMemo<SearchFilterParams>(() => {
    const params: SearchFilterParams = {
      query: searchParams.get('query') || undefined,
      sort: (searchParams.get('sort') as any) || 'newest',
      page: parseInt(searchParams.get('page') || '1'),
      pageSize: parseInt(searchParams.get('pageSize') || '20'),
    };

    // 카테고리 파싱
    const categories = searchParams.getAll('categories');
    if (categories.length > 0) {
      params.categories = categories as ProductCategory[];
    }

    // 브랜드 파싱
    const brands = searchParams.getAll('brands');
    if (brands.length > 0) {
      params.brands = brands;
    }

    // 태그 파싱
    const tags = searchParams.getAll('tags');
    if (tags.length > 0) {
      params.tags = tags;
    }

    // 가격 범위 파싱
    const priceMin = searchParams.get('priceMin');
    const priceMax = searchParams.get('priceMax');
    if (priceMin || priceMax) {
      params.priceRange = {
        min: priceMin ? parseFloat(priceMin) : undefined,
        max: priceMax ? parseFloat(priceMax) : undefined,
      };
    }

    // 칼로리 범위 파싱
    const caloriesMin = searchParams.get('caloriesMin');
    const caloriesMax = searchParams.get('caloriesMax');
    if (caloriesMin || caloriesMax) {
      params.caloriesRange = {
        min: caloriesMin ? parseFloat(caloriesMin) : undefined,
        max: caloriesMax ? parseFloat(caloriesMax) : undefined,
      };
    }

    // 단백질 범위 파싱
    const proteinMin = searchParams.get('proteinMin');
    const proteinMax = searchParams.get('proteinMax');
    if (proteinMin || proteinMax) {
      params.proteinRange = {
        min: proteinMin ? parseFloat(proteinMin) : undefined,
        max: proteinMax ? parseFloat(proteinMax) : undefined,
      };
    }

    // 탄수화물 범위 파싱
    const carbsMin = searchParams.get('carbsMin');
    const carbsMax = searchParams.get('carbsMax');
    if (carbsMin || carbsMax) {
      params.carbsRange = {
        min: carbsMin ? parseFloat(carbsMin) : undefined,
        max: carbsMax ? parseFloat(carbsMax) : undefined,
      };
    }

    // 나트륨 범위 파싱
    const sodiumMin = searchParams.get('sodiumMin');
    const sodiumMax = searchParams.get('sodiumMax');
    if (sodiumMin || sodiumMax) {
      params.sodiumRange = {
        min: sodiumMin ? parseFloat(sodiumMin) : undefined,
        max: sodiumMax ? parseFloat(sodiumMax) : undefined,
      };
    }

    return params;
  }, [searchParams]);

  // 필터 업데이트
  const updateFilters = useCallback((newFilters: SearchFilterParams) => {
    const params = new URLSearchParams();

    // 기본 파라미터
    if (newFilters.query) params.set('query', newFilters.query);
    if (newFilters.sort && newFilters.sort !== 'newest') params.set('sort', newFilters.sort);
    if (newFilters.page && newFilters.page > 1) params.set('page', newFilters.page.toString());
    if (newFilters.pageSize && newFilters.pageSize !== 20) params.set('pageSize', newFilters.pageSize.toString());

    // 배열 파라미터
    newFilters.categories?.forEach(cat => params.append('categories', cat));
    newFilters.brands?.forEach(brand => params.append('brands', brand));
    newFilters.tags?.forEach(tag => params.append('tags', tag));

    // 범위 파라미터
    if (newFilters.priceRange?.min !== undefined) params.set('priceMin', newFilters.priceRange.min.toString());
    if (newFilters.priceRange?.max !== undefined) params.set('priceMax', newFilters.priceRange.max.toString());

    if (newFilters.caloriesRange?.min !== undefined) params.set('caloriesMin', newFilters.caloriesRange.min.toString());
    if (newFilters.caloriesRange?.max !== undefined) params.set('caloriesMax', newFilters.caloriesRange.max.toString());

    if (newFilters.proteinRange?.min !== undefined) params.set('proteinMin', newFilters.proteinRange.min.toString());
    if (newFilters.proteinRange?.max !== undefined) params.set('proteinMax', newFilters.proteinRange.max.toString());

    if (newFilters.carbsRange?.min !== undefined) params.set('carbsMin', newFilters.carbsRange.min.toString());
    if (newFilters.carbsRange?.max !== undefined) params.set('carbsMax', newFilters.carbsRange.max.toString());

    if (newFilters.sodiumRange?.min !== undefined) params.set('sodiumMin', newFilters.sodiumRange.min.toString());
    if (newFilters.sodiumRange?.max !== undefined) params.set('sodiumMax', newFilters.sodiumRange.max.toString());

    const queryString = params.toString();
    router.push(queryString ? `?${queryString}` : '/');
  }, [router]);

  return {
    filters,
    updateFilters,
  };
}
