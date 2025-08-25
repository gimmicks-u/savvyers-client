'use client';

import { useState } from 'react';
import { useQuery } from '@/hooks/use-toast';
import { SearchBar } from '@/features/search/components/SearchBar';
import { FilterSidebar } from '@/features/search/components/FilterSidebar';
import { ProductGrid } from '@/features/product/components/ProductGrid';
import { ProductGridSkeleton } from '@/features/product/components/ProductCardSkeleton';
import { useSearchParams } from '@/features/search/hooks/useSearchParams';
import { api } from '@/remote/client';
import { Product } from '@/types';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FilterIcon } from 'lucide-react';
import { SORT_OPTIONS } from '@/constants';
import { getFilterMetadata } from '@/features/product/api';

export default function ProductsPage() {
  const { filters, updateFilters } = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);

  // Mock 비교 리스트 상태 (나중에 Zustand로 이동)
  const [compareList, setCompareList] = useState<string[]>([]);

  // 제품 목록 조회
  React.useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        const response = await api.products.list(filters as any);
        if (response.success) {
          setProducts(response.data.products);
          setTotal(response.data.total);
        }
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, [filters]);

  // 필터 메타데이터 (실제로는 API로 가져와야 함)
  const [filterMetadata, setFilterMetadata] = useState<any>(null);

  React.useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const response = await getFilterMetadata();
        if (response.success) {
          setFilterMetadata(response.data);
        }
      } catch (error) {
        console.error('Failed to fetch filter metadata:', error);
      }
    };

    fetchMetadata();
  }, []);

  const handleCompareAdd = (product: Product) => {
    if (compareList.length < 4 && !compareList.includes(product.id)) {
      setCompareList([...compareList, product.id]);
    }
  };

  const handlePurchase = (product: Product) => {
    window.open(product.shopUrl, '_blank');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* 헤더 영역 */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">건강한 선택을 위한 영양성분 비교</h1>
        
        {/* 검색바 */}
        <div className="mb-6">
          <SearchBar
            value={filters.query}
            onChange={(value) => updateFilters({ ...filters, query: value, page: 1 })}
            className="max-w-2xl"
          />
        </div>

        {/* 정렬 및 필터 버튼 */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              총 {total}개의 제품
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* 정렬 선택 */}
            <Select
              value={filters.sort || 'newest'}
              onValueChange={(value) => updateFilters({ ...filters, sort: value as any, page: 1 })}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="정렬 기준" />
              </SelectTrigger>
              <SelectContent>
                {SORT_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* 모바일 필터 버튼 */}
            <Sheet>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="outline" size="sm">
                  <FilterIcon className="h-4 w-4 mr-2" />
                  필터
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <FilterSidebar
                  filters={filters}
                  onFiltersChange={updateFilters}
                  brands={filterMetadata?.brands || []}
                  categoryCounts={filterMetadata?.categories?.reduce((acc: any, cat: any) => {
                    acc[cat.value] = cat.count;
                    return acc;
                  }, {}) || {}}
                  nutritionRanges={filterMetadata?.nutritionRanges}
                />
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      {/* 메인 컨텐츠 */}
      <div className="flex gap-8">
        {/* 데스크톱 필터 사이드바 */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <FilterSidebar
            filters={filters}
            onFiltersChange={updateFilters}
            brands={filterMetadata?.brands || []}
            categoryCounts={filterMetadata?.categories?.reduce((acc: any, cat: any) => {
              acc[cat.value] = cat.count;
              return acc;
            }, {}) || {}}
            nutritionRanges={filterMetadata?.nutritionRanges}
          />
        </aside>

        {/* 제품 그리드 */}
        <main className="flex-1">
          {isLoading ? (
            <ProductGridSkeleton count={8} />
          ) : (
            <ProductGrid
              products={products}
              onCompareAdd={handleCompareAdd}
              onPurchase={handlePurchase}
              compareList={compareList}
            />
          )}
        </main>
      </div>
    </div>
  );
}

// React 임포트 추가
import * as React from 'react';
