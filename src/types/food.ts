// 영양성분 정보 인터페이스
export interface NutritionalInfo {
  calories: number; // 칼로리 (kcal)
  carbohydrates: number; // 탄수화물 (g)
  protein: number; // 단백질 (g)
  fat: number; // 지방 (g)
  fasat?: number; // 포화지방 (g)
  fatrn?: number; // 트랜스지방 (g)
  sugar: number; // 당류 (g)
  sodium: number; // 나트륨 (mg)
  cholesterol: number; // 콜레스테롤 (mg)
}

// 가공식품 정보 인터페이스
export interface Food {
  id: string;
  name: string; // 제품명
  brand: string; // 브랜드/제조사
  image?: string; // 제품 이미지 URL (없을 수 있음)
  nutrition: NutritionalInfo; // 영양성분 정보
  /** 영양성분함량기준량 (예: "100g", "1회 제공량 50g") */
  nutConSrtrQua?: string;
  price?: number; // 가격 (옵션)
  purchaseUrl?: string; // 구매 링크 (옵션)
  description?: string; // 제품 설명 (옵션)
}

// 비교 데이터 인터페이스
export interface ComparisonData {
  foods: Food[];
  comparedAt: Date;
}

// 검색 필터 인터페이스
export interface SearchFilter {
  category?: string;
  brand?: string;
  minCalories?: number;
  maxCalories?: number;
  minProtein?: number;
  maxSodium?: number;
  sortBy?: 'name' | 'calories' | 'protein' | 'price';
  sortOrder?: 'asc' | 'desc';
}

// 레이더 차트 데이터 포맷
export interface RadarChartData {
  nutrient: string;
  [key: string]: number | string; // 동적 키 (각 제품 ID)
}

// 바 차트 데이터 포맷
export interface BarChartData {
  name: string;
  [key: string]: number | string; // 동적 키 (각 영양소)
}
