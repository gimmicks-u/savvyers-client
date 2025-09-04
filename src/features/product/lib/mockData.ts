export interface NutritionInfo {
  calories: number; // kcal per 100g
  carbs: number; // g per 100g
  protein: number; // g per 100g
  fat: number; // g per 100g
  sugar: number; // g per 100g
  sodium: number; // mg per 100g
  cholesterol: number; // mg per 100g
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  image: string;
  weight: number; // total weight in grams
  nutrition: NutritionInfo;
  purchaseUrl?: string;
  price?: number;
}

export const mockProducts: Product[] = [
  {
    id: 'chicken-breast-1',
    name: '오리지널 닭가슴살',
    brand: '하림',
    category: '닭가슴살',
    image: '/chicken_breast.webp',
    weight: 100,
    nutrition: {
      calories: 165,
      carbs: 0,
      protein: 31,
      fat: 3.6,
      sugar: 0,
      sodium: 74,
      cholesterol: 85,
    },
    purchaseUrl: '#',
    price: 1200,
  },
  {
    id: 'chicken-breast-2',
    name: '프리미엄 닭가슴살',
    brand: '체리부로',
    category: '닭가슴살',
    image: '/chicken_breast.webp',
    weight: 120,
    nutrition: {
      calories: 158,
      carbs: 0.5,
      protein: 32.5,
      fat: 2.8,
      sugar: 0,
      sodium: 65,
      cholesterol: 78,
    },
    purchaseUrl: '#',
    price: 1500,
  },
  {
    id: 'chicken-breast-3',
    name: '무염 닭가슴살',
    brand: '정육각',
    category: '닭가슴살',
    image: '/chicken_breast.webp',
    weight: 100,
    nutrition: {
      calories: 172,
      carbs: 0,
      protein: 30.8,
      fat: 4.2,
      sugar: 0,
      sodium: 45,
      cholesterol: 92,
    },
    purchaseUrl: '#',
    price: 1800,
  },
  {
    id: 'cereal-1',
    name: '꿀맛 콘플레이크',
    brand: '켈로그',
    category: '시리얼',
    image: '/cereal.webp',
    weight: 300,
    nutrition: {
      calories: 379,
      carbs: 84.2,
      protein: 7.8,
      fat: 1.2,
      sugar: 35.6,
      sodium: 890,
      cholesterol: 0,
    },
    purchaseUrl: '#',
    price: 4500,
  },
  {
    id: 'cereal-2',
    name: '현미 그래놀라',
    brand: '오가닉스토리',
    category: '시리얼',
    image: '/cereal.webp',
    weight: 400,
    nutrition: {
      calories: 456,
      carbs: 68.4,
      protein: 12.3,
      fat: 15.8,
      sugar: 18.2,
      sodium: 320,
      cholesterol: 0,
    },
    purchaseUrl: '#',
    price: 8900,
  },
  {
    id: 'cookie-1',
    name: '초코칩 쿠키',
    brand: '오리온',
    category: '과자',
    image: '/cookie.webp',
    weight: 160,
    nutrition: {
      calories: 502,
      carbs: 62.8,
      protein: 6.2,
      fat: 24.8,
      sugar: 28.4,
      sodium: 420,
      cholesterol: 12,
    },
    purchaseUrl: '#',
    price: 2800,
  },
  {
    id: 'cookie-2',
    name: '통밀 비스킷',
    brand: '크라운',
    category: '과자',
    image: '/biscuits.webp',
    weight: 200,
    nutrition: {
      calories: 445,
      carbs: 58.6,
      protein: 8.9,
      fat: 19.2,
      sugar: 12.4,
      sodium: 580,
      cholesterol: 0,
    },
    purchaseUrl: '#',
    price: 3200,
  },
  {
    id: 'yogurt-1',
    name: '그릭 요거트',
    brand: '덴마크',
    category: '유제품',
    image: '/yogurt.webp',
    weight: 170,
    nutrition: {
      calories: 97,
      carbs: 6.8,
      protein: 9.2,
      fat: 4.1,
      sugar: 6.2,
      sodium: 52,
      cholesterol: 15,
    },
    purchaseUrl: '#',
    price: 1900,
  },
  {
    id: 'yogurt-2',
    name: '플레인 요거트',
    brand: '매일유업',
    category: '유제품',
    image: '/yogurt.webp',
    weight: 150,
    nutrition: {
      calories: 89,
      carbs: 8.4,
      protein: 7.8,
      fat: 3.2,
      sugar: 7.8,
      sodium: 68,
      cholesterol: 18,
    },
    purchaseUrl: '#',
    price: 1400,
  },
  {
    id: 'bread-1',
    name: '통밀 식빵',
    brand: '삼립',
    category: '빵',
    image: '/bread.webp',
    weight: 350,
    nutrition: {
      calories: 265,
      carbs: 48.2,
      protein: 9.8,
      fat: 4.2,
      sugar: 3.8,
      sodium: 520,
      cholesterol: 0,
    },
    purchaseUrl: '#',
    price: 2500,
  },
];

export const getProductById = (id: string): Product | undefined => {
  return mockProducts.find(product => product.id === id);
};

export const searchProducts = (query: string): Product[] => {
  if (!query.trim()) return mockProducts;
  
  const lowercaseQuery = query.toLowerCase();
  return mockProducts.filter(
    product => 
      product.name.toLowerCase().includes(lowercaseQuery) ||
      product.brand.toLowerCase().includes(lowercaseQuery) ||
      product.category.toLowerCase().includes(lowercaseQuery)
  );
};

export const getProductsByCategory = (category: string): Product[] => {
  return mockProducts.filter(product => product.category === category);
};

export const nutritionLabels = {
  calories: '칼로리',
  carbs: '탄수화물',
  protein: '단백질',
  fat: '지방',
  sugar: '당류',
  sodium: '나트륨',
  cholesterol: '콜레스테롤',
} as const;

export const nutritionUnits = {
  calories: 'kcal',
  carbs: 'g',
  protein: 'g',
  fat: 'g',
  sugar: 'g',
  sodium: 'mg',
  cholesterol: 'mg',
} as const;