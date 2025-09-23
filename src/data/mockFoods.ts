import { Food } from '@/types/food';

export const mockFoods: Food[] = [
  // 닭가슴살 제품들
  {
    id: '1',
    name: '스팀 닭가슴살 오리지널',
    brand: '하림',
    image: '/chicken_breast.webp',
    nutrition: {
      calories: 110,
      carbohydrates: 1.5,
      protein: 23,
      fat: 1.8,
      sugar: 0.5,
      sodium: 320,
      cholesterol: 65,
      fasat: 0.5,
      fatrn: 0,
    },
    price: 3500,
    purchaseUrl: 'https://example.com/product/1',
    description: '100% 국내산 닭가슴살로 만든 스팀 닭가슴살',
  },
  {
    id: '2',
    name: '소프트 닭가슴살 갈릭',
    brand: '맛있닭',
    image: '/chicken_breast.webp',
    nutrition: {
      calories: 135,
      carbohydrates: 3.2,
      protein: 25,
      fat: 2.5,
      sugar: 1.2,
      sodium: 380,
      cholesterol: 70,
      fasat: 0.8,
      fatrn: 0,
    },
    price: 3800,
    purchaseUrl: 'https://example.com/product/2',
    description: '부드러운 식감의 갈릭 맛 닭가슴살',
  },
  {
    id: '3',
    name: '프로틴 닭가슴살 바',
    brand: '랭킹닭컴',
    image: '/chicken_breast.webp',
    nutrition: {
      calories: 118,
      carbohydrates: 2.0,
      protein: 22,
      fat: 2.8,
      sugar: 0.8,
      sodium: 290,
      cholesterol: 60,
      fasat: 0.7,
      fatrn: 0,
    },
    price: 4000,
    purchaseUrl: 'https://example.com/product/3',
    description: '운동 후 간편하게 먹는 프로틴 바',
  },

  // 시리얼 제품들
  {
    id: '4',
    name: '첵스 초코',
    brand: '켈로그',
    image: '/cereal.webp',
    nutrition: {
      calories: 385,
      carbohydrates: 85,
      protein: 7,
      fat: 2.5,
      sugar: 28,
      sodium: 480,
      cholesterol: 0,
      fasat: 0.5,
      fatrn: 0,
    },
    price: 5500,
    purchaseUrl: 'https://example.com/product/4',
    description: '초콜릿 맛 시리얼',
  },
  {
    id: '5',
    name: '콘푸로스트',
    brand: '켈로그',
    image: '/cereal.webp',
    nutrition: {
      calories: 370,
      carbohydrates: 87,
      protein: 6,
      fat: 0.9,
      sugar: 35,
      sodium: 280,
      cholesterol: 0,
      fasat: 0.2,
      fatrn: 0,
    },
    price: 4800,
    purchaseUrl: 'https://example.com/product/5',
    description: '설탕 코팅된 콘플레이크',
  },
  {
    id: '6',
    name: '그래놀라 오리지널',
    brand: '포스트',
    image: '/cereal.webp',
    nutrition: {
      calories: 450,
      carbohydrates: 62,
      protein: 10,
      fat: 18,
      sugar: 16,
      sodium: 190,
      cholesterol: 0,
      fasat: 6,
      fatrn: 0,
    },
    price: 8000,
    purchaseUrl: 'https://example.com/product/6',
    description: '견과류와 건조 과일이 들어간 그래놀라',
  },

  // 요거트 제품들
  {
    id: '7',
    name: '그릭요거트 플레인',
    brand: '빙그레',
    image: '/yogurt.webp',
    nutrition: {
      calories: 59,
      carbohydrates: 4.3,
      protein: 10,
      fat: 0.4,
      sugar: 3.5,
      sodium: 40,
      cholesterol: 5,
      fasat: 0.1,
      fatrn: 0,
    },
    price: 6000,
    purchaseUrl: 'https://example.com/product/7',
    description: '단백질 함량이 높은 그릭요거트',
  },
  {
    id: '8',
    name: '요플레 오리지널',
    brand: '빙그레',
    image: '/yogurt.webp',
    nutrition: {
      calories: 85,
      carbohydrates: 13,
      protein: 3.3,
      fat: 2.1,
      sugar: 10,
      sodium: 45,
      cholesterol: 8,
      fasat: 1.3,
      fatrn: 0,
    },
    price: 2800,
    purchaseUrl: 'https://example.com/product/8',
    description: '국민 요거트 요플레',
  },
  {
    id: '9',
    name: '불가리스',
    brand: '남양유업',
    image: '/yogurt.webp',
    nutrition: {
      calories: 88,
      carbohydrates: 14,
      protein: 3.5,
      fat: 2.3,
      sugar: 11,
      sodium: 50,
      cholesterol: 10,
      fasat: 1.5,
      fatrn: 0,
    },
    price: 3500,
    purchaseUrl: 'https://example.com/product/9',
    description: '발효유 불가리스',
  },

  // 라면 제품들
  {
    id: '10',
    name: '신라면',
    brand: '농심',
    image: '/noodle.webp',
    nutrition: {
      calories: 510,
      carbohydrates: 79,
      protein: 10,
      fat: 16,
      sugar: 3,
      sodium: 1790,
      cholesterol: 0,
      fasat: 7,
      fatrn: 0,
    },
    price: 1200,
    purchaseUrl: 'https://example.com/product/10',
    description: '한국인이 사랑하는 매운 라면',
  },
  {
    id: '11',
    name: '진라면 순한맛',
    brand: '오뚜기',
    image: '/noodle.webp',
    nutrition: {
      calories: 500,
      carbohydrates: 77,
      protein: 9,
      fat: 15,
      sugar: 4,
      sodium: 1680,
      cholesterol: 0,
      fasat: 7,
      fatrn: 0,
    },
    price: 1100,
    purchaseUrl: 'https://example.com/product/11',
    description: '진한 국물의 순한 라면',
  },
  {
    id: '12',
    name: '짜파게티',
    brand: '농심',
    image: '/noodle.webp',
    nutrition: {
      calories: 615,
      carbohydrates: 88,
      protein: 13,
      fat: 21,
      sugar: 7,
      sodium: 1320,
      cholesterol: 0,
      fasat: 9,
      fatrn: 0,
    },
    price: 1300,
    purchaseUrl: 'https://example.com/product/12',
    description: '짜장 맛이 나는 인스턴트 라면',
  },

  // 과자 제품들
  {
    id: '13',
    name: '새우깡',
    brand: '농심',
    image: '/potato_chips.webp',
    nutrition: {
      calories: 515,
      carbohydrates: 62,
      protein: 5,
      fat: 27,
      sugar: 7,
      sodium: 680,
      cholesterol: 0,
      fasat: 12,
      fatrn: 0,
    },
    price: 1500,
    purchaseUrl: 'https://example.com/product/13',
    description: '고소한 새우맛 과자',
  },
  {
    id: '14',
    name: '포카칩 오리지널',
    brand: '오리온',
    image: '/potato_chips.webp',
    nutrition: {
      calories: 540,
      carbohydrates: 52,
      protein: 6,
      fat: 34,
      sugar: 3,
      sodium: 430,
      cholesterol: 0,
      fasat: 10,
      fatrn: 0,
    },
    price: 1800,
    purchaseUrl: 'https://example.com/product/14',
    description: '얇고 바삭한 감자칩',
  },
  {
    id: '15',
    name: '초코파이',
    brand: '오리온',
    image: '/cookie.webp',
    nutrition: {
      calories: 170,
      carbohydrates: 22,
      protein: 2,
      fat: 8,
      sugar: 12,
      sodium: 85,
      cholesterol: 15,
      fasat: 4,
      fatrn: 0,
    },
    price: 3500,
    purchaseUrl: 'https://example.com/product/15',
    description: '마시멜로가 들어간 초콜릿 파이',
  },

  // 음료 제품들
  {
    id: '16',
    name: '코카콜라',
    brand: '코카콜라',
    image: '/coke.webp',
    nutrition: {
      calories: 139,
      carbohydrates: 35,
      protein: 0,
      fat: 0,
      sugar: 35,
      sodium: 30,
      cholesterol: 0,
      fasat: 0,
      fatrn: 0,
    },
    price: 1500,
    purchaseUrl: 'https://example.com/product/16',
    description: '세계인이 사랑하는 콜라',
  },
  {
    id: '17',
    name: '제로 콜라',
    brand: '코카콜라',
    image: '/coke.webp',
    nutrition: {
      calories: 0,
      carbohydrates: 0,
      protein: 0,
      fat: 0,
      sugar: 0,
      sodium: 28,
      cholesterol: 0,
      fasat: 0,
      fatrn: 0,
    },
    price: 1500,
    purchaseUrl: 'https://example.com/product/17',
    description: '칼로리 제로 콜라',
  },
  {
    id: '18',
    name: '오렌지 주스',
    brand: '델몬트',
    image: '/orange_juice.webp',
    nutrition: {
      calories: 110,
      carbohydrates: 26,
      protein: 2,
      fat: 0,
      sugar: 22,
      sodium: 10,
      cholesterol: 0,
      fasat: 0,
      fatrn: 0,
    },
    price: 4500,
    purchaseUrl: 'https://example.com/product/18',
    description: '100% 오렌지 주스',
  },
];

// 카테고리별로 필터링하는 헬퍼 함수
export const getFoodsByCategory = (category: string): Food[] => {
  return mockFoods;
};

// 검색어로 필터링하는 헬퍼 함수
export const searchFoods = (query: string): Food[] => {
  const lowerQuery = query.toLowerCase();
  return mockFoods.filter(
    (food) =>
      food.name.toLowerCase().includes(lowerQuery) ||
      food.brand.toLowerCase().includes(lowerQuery) ||
      false,
  );
};

// ID로 음식 찾기
export const getFoodById = (id: string): Food | undefined => {
  return mockFoods.find((food) => food.id === id);
};

// 카테고리 목록 가져오기
export const getCategories = (): string[] => {
  return [];
};

// 브랜드 목록 가져오기
export const getBrands = (): string[] => {
  return Array.from(new Set(mockFoods.map((food) => food.brand)));
};
