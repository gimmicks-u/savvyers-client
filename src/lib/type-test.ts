// 타입 정의 테스트 파일 - 개발 중 타입 체크용
import { Product, NutritionInfo, SearchFilterParams, ApiResponse } from '@/types';
import { CATEGORY_LABELS, NUTRITION_LABELS } from '@/constants';

// 샘플 영양 정보
const sampleNutrition: NutritionInfo = {
  calories: 150,
  carbohydrates: 2,
  protein: 30,
  fat: 3,
  sugar: 1,
  sodium: 180,
  cholesterol: 70,
  servingSize: 100,
  totalSize: 100,
};

// 샘플 제품
const sampleProduct: Product = {
  id: '1',
  name: '프리미엄 닭가슴살 오리지널',
  brand: '헬시브랜드',
  category: 'chicken_breast',
  description: '100% 국내산 닭가슴살로 만든 고단백 저지방 식품',
  imageUrl: 'https://picsum.photos/300/300',
  price: 3500,
  shopUrl: 'https://example.com/product/1',
  nutritionInfo: sampleNutrition,
  tags: ['고단백', '저지방', '다이어트'],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

// 검색 필터 파라미터 예시
const searchParams: SearchFilterParams = {
  query: '닭가슴살',
  categories: ['chicken_breast', 'salad'],
  brands: ['헬시브랜드', '프로틴팜'],
  priceRange: { min: 2000, max: 5000 },
  proteinRange: { min: 20 },
  sort: 'protein_desc',
  page: 1,
  pageSize: 20,
};

// API 응답 예시
const apiResponse: ApiResponse<Product> = {
  success: true,
  data: sampleProduct,
  meta: {
    timestamp: new Date().toISOString(),
    version: '1.0.0',
  },
};

// 타입 체크 함수
export function typeCheckExamples() {
  // 카테고리 라벨 접근
  const categoryLabel = CATEGORY_LABELS[sampleProduct.category];
  console.log(`Category: ${categoryLabel}`);

  // 영양성분 라벨 접근
  Object.entries(NUTRITION_LABELS).forEach(([key, info]) => {
    console.log(`${info.label}: ${info.unit}`);
  });

  return {
    sampleProduct,
    searchParams,
    apiResponse,
  };
}
