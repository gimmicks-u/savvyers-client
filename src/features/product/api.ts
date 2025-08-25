import { 
  Product, 
  ProductListResponse, 
  SearchFilterParams, 
  ApiResponse, 
  ProductCompareRequest,
  ProductCompareResponse,
  FilterMetadata 
} from '@/types';
import { mockProducts, brands } from '@/data/mockProducts';
import { CATEGORY_LABELS } from '@/constants';

// 응답 지연 시뮬레이션 (개발용)
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// 필터링 헬퍼 함수
function filterProducts(products: Product[], params: SearchFilterParams): Product[] {
  let filtered = [...products];

  // 검색어 필터
  if (params.query) {
    const query = params.query.toLowerCase();
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(query) ||
      p.brand.toLowerCase().includes(query) ||
      p.description?.toLowerCase().includes(query) ||
      p.tags?.some(tag => tag.toLowerCase().includes(query))
    );
  }

  // 카테고리 필터
  if (params.categories && params.categories.length > 0) {
    filtered = filtered.filter(p => params.categories!.includes(p.category));
  }

  // 브랜드 필터
  if (params.brands && params.brands.length > 0) {
    filtered = filtered.filter(p => params.brands!.includes(p.brand));
  }

  // 가격 범위 필터
  if (params.priceRange) {
    const { min, max } = params.priceRange;
    filtered = filtered.filter(p => {
      if (min !== undefined && p.price < min) return false;
      if (max !== undefined && p.price > max) return false;
      return true;
    });
  }

  // 칼로리 범위 필터
  if (params.caloriesRange) {
    const { min, max } = params.caloriesRange;
    filtered = filtered.filter(p => {
      const calories = p.nutritionInfo.calories;
      if (min !== undefined && calories < min) return false;
      if (max !== undefined && calories > max) return false;
      return true;
    });
  }

  // 단백질 범위 필터
  if (params.proteinRange) {
    const { min, max } = params.proteinRange;
    filtered = filtered.filter(p => {
      const protein = p.nutritionInfo.protein;
      if (min !== undefined && protein < min) return false;
      if (max !== undefined && protein > max) return false;
      return true;
    });
  }

  // 탄수화물 범위 필터
  if (params.carbsRange) {
    const { min, max } = params.carbsRange;
    filtered = filtered.filter(p => {
      const carbs = p.nutritionInfo.carbohydrates;
      if (min !== undefined && carbs < min) return false;
      if (max !== undefined && carbs > max) return false;
      return true;
    });
  }

  // 지방 범위 필터
  if (params.fatRange) {
    const { min, max } = params.fatRange;
    filtered = filtered.filter(p => {
      const fat = p.nutritionInfo.fat;
      if (min !== undefined && fat < min) return false;
      if (max !== undefined && fat > max) return false;
      return true;
    });
  }

  // 나트륨 범위 필터
  if (params.sodiumRange) {
    const { min, max } = params.sodiumRange;
    filtered = filtered.filter(p => {
      const sodium = p.nutritionInfo.sodium;
      if (min !== undefined && sodium < min) return false;
      if (max !== undefined && sodium > max) return false;
      return true;
    });
  }

  // 태그 필터
  if (params.tags && params.tags.length > 0) {
    filtered = filtered.filter(p => 
      p.tags?.some(tag => params.tags!.includes(tag))
    );
  }

  return filtered;
}

// 정렬 헬퍼 함수
function sortProducts(products: Product[], sortOption: string): Product[] {
  const sorted = [...products];

  switch (sortOption) {
    case 'price_asc':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price_desc':
      return sorted.sort((a, b) => b.price - a.price);
    case 'protein_desc':
      return sorted.sort((a, b) => b.nutritionInfo.protein - a.nutritionInfo.protein);
    case 'calories_asc':
      return sorted.sort((a, b) => a.nutritionInfo.calories - b.nutritionInfo.calories);
    case 'calories_desc':
      return sorted.sort((a, b) => b.nutritionInfo.calories - a.nutritionInfo.calories);
    case 'name_asc':
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case 'newest':
    default:
      return sorted.sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
  }
}

// 제품 목록 조회
export async function getProducts(
  params: SearchFilterParams = {}
): Promise<ApiResponse<ProductListResponse>> {
  await delay(300); // API 호출 시뮬레이션

  try {
    // 필터링
    let filtered = filterProducts(mockProducts, params);

    // 정렬
    filtered = sortProducts(filtered, params.sort || 'newest');

    // 페이지네이션
    const page = params.page || 1;
    const pageSize = params.pageSize || 20;
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedProducts = filtered.slice(startIndex, endIndex);

    const response: ProductListResponse = {
      products: paginatedProducts,
      total: filtered.length,
      page,
      pageSize,
      hasMore: endIndex < filtered.length,
    };

    return {
      success: true,
      data: response,
      meta: {
        timestamp: new Date().toISOString(),
      },
    };
  } catch (error) {
    throw new Error('제품 목록을 불러오는 중 오류가 발생했습니다.');
  }
}

// 제품 상세 조회
export async function getProductById(
  productId: string
): Promise<ApiResponse<Product>> {
  await delay(200);

  const product = mockProducts.find(p => p.id === productId);
  
  if (!product) {
    throw new Error('제품을 찾을 수 없습니다.');
  }

  return {
    success: true,
    data: product,
    meta: {
      timestamp: new Date().toISOString(),
    },
  };
}

// 제품 비교
export async function compareProducts(
  request: ProductCompareRequest
): Promise<ApiResponse<ProductCompareResponse>> {
  await delay(300);

  const products = mockProducts.filter(p => 
    request.productIds.includes(p.id)
  );

  if (products.length < 2) {
    throw new Error('비교하려면 최소 2개 이상의 제품이 필요합니다.');
  }

  if (products.length > 4) {
    throw new Error('최대 4개까지 비교할 수 있습니다.');
  }

  return {
    success: true,
    data: {
      products,
      comparisonId: `comp_${Date.now()}`,
      createdAt: new Date().toISOString(),
    },
    meta: {
      timestamp: new Date().toISOString(),
    },
  };
}

// 필터 메타데이터 조회
export async function getFilterMetadata(): Promise<ApiResponse<FilterMetadata>> {
  await delay(200);

  // 카테고리별 제품 수 계산
  const categories = Object.entries(CATEGORY_LABELS).map(([value, label]) => ({
    value,
    label,
    count: mockProducts.filter(p => p.category === value).length,
  }));

  // 브랜드별 제품 수 계산
  const brandCounts = mockProducts.reduce((acc, product) => {
    acc[product.brand] = (acc[product.brand] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const brandsWithCount = brands.map(brand => ({
    value: brand,
    label: brand,
    count: brandCounts[brand] || 0,
  }));

  // 가격 범위
  const prices = mockProducts.map(p => p.price);
  const priceRange = {
    min: Math.min(...prices),
    max: Math.max(...prices),
  };

  // 영양성분 범위
  const nutritionRanges = {
    calories: {
      min: Math.min(...mockProducts.map(p => p.nutritionInfo.calories)),
      max: Math.max(...mockProducts.map(p => p.nutritionInfo.calories)),
    },
    protein: {
      min: Math.min(...mockProducts.map(p => p.nutritionInfo.protein)),
      max: Math.max(...mockProducts.map(p => p.nutritionInfo.protein)),
    },
    carbs: {
      min: Math.min(...mockProducts.map(p => p.nutritionInfo.carbohydrates)),
      max: Math.max(...mockProducts.map(p => p.nutritionInfo.carbohydrates)),
    },
    fat: {
      min: Math.min(...mockProducts.map(p => p.nutritionInfo.fat)),
      max: Math.max(...mockProducts.map(p => p.nutritionInfo.fat)),
    },
    sodium: {
      min: Math.min(...mockProducts.map(p => p.nutritionInfo.sodium)),
      max: Math.max(...mockProducts.map(p => p.nutritionInfo.sodium)),
    },
  };

  // 인기 태그
  const tagCounts = mockProducts
    .flatMap(p => p.tags || [])
    .reduce((acc, tag) => {
      acc[tag] = (acc[tag] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

  const popularTags = Object.entries(tagCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([tag, count]) => ({
      value: tag,
      label: tag,
      count,
    }));

  return {
    success: true,
    data: {
      categories,
      brands: brandsWithCount,
      priceRange,
      nutritionRanges,
      popularTags,
    },
    meta: {
      timestamp: new Date().toISOString(),
    },
  };
}

// 추천 제품 조회
export async function getRecommendedProducts(
  productId: string,
  limit: number = 4
): Promise<ApiResponse<Product[]>> {
  await delay(200);

  const currentProduct = mockProducts.find(p => p.id === productId);
  if (!currentProduct) {
    throw new Error('제품을 찾을 수 없습니다.');
  }

  // 같은 카테고리의 다른 제품들을 추천
  const recommended = mockProducts
    .filter(p => 
      p.category === currentProduct.category && 
      p.id !== productId
    )
    .sort(() => Math.random() - 0.5) // 랜덤 정렬
    .slice(0, limit);

  return {
    success: true,
    data: recommended,
    meta: {
      timestamp: new Date().toISOString(),
    },
  };
}
