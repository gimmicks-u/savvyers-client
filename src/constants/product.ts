import { ProductCategory } from '@/types';

// 카테고리 한글 라벨 매핑
export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  chicken_breast: '닭가슴살',
  salad: '샐러드',
  lunchbox: '도시락',
  protein_bar: '프로틴바',
  protein_shake: '프로틴 쉐이크',
  healthy_snack: '건강 간식',
  diet_food: '다이어트 식품',
  other: '기타',
};

// 정렬 옵션 라벨
export const SORT_OPTIONS = [
  { value: 'newest', label: '최신순' },
  { value: 'price_asc', label: '가격 낮은순' },
  { value: 'price_desc', label: '가격 높은순' },
  { value: 'protein_desc', label: '단백질 높은순' },
  { value: 'calories_asc', label: '칼로리 낮은순' },
  { value: 'calories_desc', label: '칼로리 높은순' },
  { value: 'name_asc', label: '이름순' },
] as const;

// 영양성분 라벨 및 단위
export const NUTRITION_LABELS = {
  calories: { label: '칼로리', unit: 'kcal', color: '#FF6B6B' },
  carbohydrates: { label: '탄수화물', unit: 'g', color: '#4ECDC4' },
  protein: { label: '단백질', unit: 'g', color: '#45B7D1' },
  fat: { label: '지방', unit: 'g', color: '#FFA07A' },
  sugar: { label: '당류', unit: 'g', color: '#98D8C8' },
  sodium: { label: '나트륨', unit: 'mg', color: '#F06292' },
  cholesterol: { label: '콜레스테롤', unit: 'mg', color: '#BA68C8' },
} as const;

// 영양성분 키 타입
export type NutritionKey = keyof typeof NUTRITION_LABELS;

// 비교 가능한 최대 제품 수
export const MAX_COMPARE_PRODUCTS = 4;

// 페이지당 기본 아이템 수
export const DEFAULT_PAGE_SIZE = 20;

// 인기 태그
export const POPULAR_TAGS = [
  '고단백',
  '저칼로리',
  '저염',
  '무설탕',
  '글루텐프리',
  '비건',
  '케토',
  '저탄수',
] as const;
