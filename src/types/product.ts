import { z } from 'zod';

// 영양성분 정보 스키마
export const NutritionInfoSchema = z.object({
  calories: z.number().min(0), // 칼로리 (kcal)
  carbohydrates: z.number().min(0), // 탄수화물 (g)
  protein: z.number().min(0), // 단백질 (g)
  fat: z.number().min(0), // 지방 (g)
  sugar: z.number().min(0), // 당류 (g)
  sodium: z.number().min(0), // 나트륨 (mg)
  cholesterol: z.number().min(0), // 콜레스테롤 (mg)
  servingSize: z.number().min(0), // 1회 제공량 (g)
  totalSize: z.number().min(0), // 총 용량 (g)
});

// 제품 카테고리 enum
export const ProductCategorySchema = z.enum([
  'chicken_breast', // 닭가슴살
  'salad', // 샐러드
  'lunchbox', // 도시락
  'protein_bar', // 프로틴바
  'protein_shake', // 프로틴 쉐이크
  'healthy_snack', // 건강 간식
  'diet_food', // 다이어트 식품
  'other', // 기타
]);

// 제품 정보 스키마
export const ProductSchema = z.object({
  id: z.string(),
  name: z.string(),
  brand: z.string(),
  category: ProductCategorySchema,
  description: z.string().optional(),
  imageUrl: z.string().url(),
  price: z.number().min(0),
  shopUrl: z.string().url(),
  nutritionInfo: NutritionInfoSchema,
  tags: z.array(z.string()).optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

// 타입 추론
export type NutritionInfo = z.infer<typeof NutritionInfoSchema>;
export type ProductCategory = z.infer<typeof ProductCategorySchema>;
export type Product = z.infer<typeof ProductSchema>;

// 제품 목록 응답 스키마
export const ProductListResponseSchema = z.object({
  products: z.array(ProductSchema),
  total: z.number(),
  page: z.number(),
  pageSize: z.number(),
  hasMore: z.boolean(),
});

export type ProductListResponse = z.infer<typeof ProductListResponseSchema>;

// 제품 비교 요청 스키마
export const ProductCompareRequestSchema = z.object({
  productIds: z.array(z.string()).min(2).max(4),
});

export type ProductCompareRequest = z.infer<typeof ProductCompareRequestSchema>;

// 제품 비교 응답 스키마
export const ProductCompareResponseSchema = z.object({
  products: z.array(ProductSchema),
  comparisonId: z.string(),
  createdAt: z.string().datetime(),
});

export type ProductCompareResponse = z.infer<typeof ProductCompareResponseSchema>;
