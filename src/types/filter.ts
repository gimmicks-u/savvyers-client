import { z } from 'zod';
import { ProductCategorySchema } from './product';

// 영양성분 범위 필터 스키마
export const NutritionRangeFilterSchema = z.object({
  min: z.number().min(0).optional(),
  max: z.number().min(0).optional(),
});

// 정렬 옵션 스키마
export const SortOptionSchema = z.enum([
  'price_asc', // 가격 낮은순
  'price_desc', // 가격 높은순
  'protein_desc', // 단백질 높은순
  'calories_asc', // 칼로리 낮은순
  'calories_desc', // 칼로리 높은순
  'name_asc', // 이름순
  'newest', // 최신순
]);

// 검색 및 필터 파라미터 스키마
export const SearchFilterParamsSchema = z.object({
  query: z.string().optional(), // 검색어
  categories: z.array(ProductCategorySchema).optional(), // 카테고리 필터
  brands: z.array(z.string()).optional(), // 브랜드 필터
  priceRange: NutritionRangeFilterSchema.optional(), // 가격 범위
  caloriesRange: NutritionRangeFilterSchema.optional(), // 칼로리 범위
  proteinRange: NutritionRangeFilterSchema.optional(), // 단백질 범위
  carbsRange: NutritionRangeFilterSchema.optional(), // 탄수화물 범위
  fatRange: NutritionRangeFilterSchema.optional(), // 지방 범위
  sodiumRange: NutritionRangeFilterSchema.optional(), // 나트륨 범위
  tags: z.array(z.string()).optional(), // 태그 필터
  sort: SortOptionSchema.default('newest'), // 정렬 옵션
  page: z.number().int().min(1).default(1), // 페이지 번호
  pageSize: z.number().int().min(1).max(100).default(20), // 페이지 크기
});

// 타입 추론
export type NutritionRangeFilter = z.infer<typeof NutritionRangeFilterSchema>;
export type SortOption = z.infer<typeof SortOptionSchema>;
export type SearchFilterParams = z.infer<typeof SearchFilterParamsSchema>;

// 필터 옵션 메타데이터
export interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

// 필터 메타데이터 응답
export interface FilterMetadata {
  categories: FilterOption[];
  brands: FilterOption[];
  priceRange: {
    min: number;
    max: number;
  };
  nutritionRanges: {
    calories: { min: number; max: number };
    protein: { min: number; max: number };
    carbs: { min: number; max: number };
    fat: { min: number; max: number };
    sodium: { min: number; max: number };
  };
  popularTags: FilterOption[];
}
