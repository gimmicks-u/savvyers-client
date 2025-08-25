'use client';

import { SearchFilterParams, ProductCategory, NutritionRangeFilter } from '@/types';
import { CategoryFilter } from './CategoryFilter';
import { BrandFilter } from './BrandFilter';
import { NutritionRangeFilter as NutritionFilter } from './NutritionRangeFilter';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { FilterIcon, X } from 'lucide-react';

interface FilterSidebarProps {
  filters: SearchFilterParams;
  onFiltersChange: (filters: SearchFilterParams) => void;
  brands: Array<{ value: string; label: string; count?: number }>;
  categoryCounts?: Record<string, number>;
  nutritionRanges?: {
    calories: { min: number; max: number };
    protein: { min: number; max: number };
    carbs: { min: number; max: number };
    fat: { min: number; max: number };
    sodium: { min: number; max: number };
  };
  className?: string;
}

export function FilterSidebar({
  filters,
  onFiltersChange,
  brands,
  categoryCounts = {},
  nutritionRanges,
  className = '',
}: FilterSidebarProps) {
  const updateFilter = (key: keyof SearchFilterParams, value: any) => {
    onFiltersChange({
      ...filters,
      [key]: value,
    });
  };

  const clearAllFilters = () => {
    onFiltersChange({
      page: 1,
      pageSize: filters.pageSize || 20,
      sort: 'newest',
    });
  };

  // 활성 필터 수 계산
  const activeFilterCount = [
    filters.categories?.length || 0,
    filters.brands?.length || 0,
    filters.priceRange ? 1 : 0,
    filters.caloriesRange ? 1 : 0,
    filters.proteinRange ? 1 : 0,
    filters.carbsRange ? 1 : 0,
    filters.fatRange ? 1 : 0,
    filters.sodiumRange ? 1 : 0,
  ].reduce((sum, count) => sum + count, 0);

  return (
    <div className={`space-y-6 ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FilterIcon className="h-5 w-5" />
          <h2 className="text-lg font-semibold">필터</h2>
          {activeFilterCount > 0 && (
            <Badge variant="secondary" className="ml-2">
              {activeFilterCount}
            </Badge>
          )}
        </div>
        {activeFilterCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            className="h-auto px-2 py-1"
          >
            <X className="h-4 w-4 mr-1" />
            전체 초기화
          </Button>
        )}
      </div>

      <Separator />

      {/* 카테고리 필터 */}
      <CategoryFilter
        selectedCategories={filters.categories || []}
        onCategoryChange={(categories) => updateFilter('categories', categories)}
        categoryCounts={categoryCounts}
      />

      <Separator />

      {/* 브랜드 필터 */}
      <BrandFilter
        brands={brands}
        selectedBrands={filters.brands || []}
        onBrandChange={(brands) => updateFilter('brands', brands)}
      />

      <Separator />

      {/* 영양성분 필터들 */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold">영양성분</h3>
        
        <NutritionFilter
          nutritionType="calories"
          value={filters.caloriesRange}
          onChange={(value) => updateFilter('caloriesRange', value)}
          min={nutritionRanges?.calories.min}
          max={nutritionRanges?.calories.max}
        />

        <NutritionFilter
          nutritionType="protein"
          value={filters.proteinRange}
          onChange={(value) => updateFilter('proteinRange', value)}
          min={nutritionRanges?.protein.min}
          max={nutritionRanges?.protein.max}
        />

        <NutritionFilter
          nutritionType="carbohydrates"
          value={filters.carbsRange}
          onChange={(value) => updateFilter('carbsRange', value)}
          min={nutritionRanges?.carbs.min}
          max={nutritionRanges?.carbs.max}
        />

        <NutritionFilter
          nutritionType="sodium"
          value={filters.sodiumRange}
          onChange={(value) => updateFilter('sodiumRange', value)}
          min={nutritionRanges?.sodium.min}
          max={nutritionRanges?.sodium.max}
        />
      </div>
    </div>
  );
}
