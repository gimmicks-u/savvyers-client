'use client';

import {
  Beef,
  Wheat,
  Milk,
  Cookie,
  Coffee,
  Package,
  Fish,
  Apple,
  Egg,
  Pizza,
} from 'lucide-react';
import { LucideIcon } from 'lucide-react';

// 카테고리별 아이콘 매핑
export const categoryIconMap: Record<string, LucideIcon> = {
  // 단백질류
  닭가슴살: Beef,
  소고기: Beef,
  돼지고기: Beef,
  생선: Fish,
  달걀: Egg,
  단백질: Beef,

  // 유제품
  요거트: Milk,
  우유: Milk,
  치즈: Milk,
  유제품: Milk,

  // 곡물류
  시리얼: Wheat,
  빵: Pizza,
  쌀: Wheat,
  곡물: Wheat,
  면: Wheat,

  // 과자/간식
  과자: Cookie,
  쿠키: Cookie,
  초콜릿: Cookie,
  사탕: Cookie,
  간식: Cookie,

  // 음료
  음료: Coffee,
  커피: Coffee,
  차: Coffee,
  주스: Coffee,

  // 과일/채소
  과일: Apple,
  채소: Apple,
  견과류: Apple,

  // 기타
  기타: Package,
  가공식품: Package,
  조미료: Package,
};

// 카테고리에 맞는 아이콘 반환 (기본값: Package)
export function getCategoryIcon(category: string): LucideIcon {
  // 정확한 매칭 시도
  if (categoryIconMap[category]) {
    return categoryIconMap[category];
  }

  // 부분 매칭 시도 (카테고리 이름에 키워드가 포함된 경우)
  for (const [keyword, icon] of Object.entries(categoryIconMap)) {
    if (category.includes(keyword) || keyword.includes(category)) {
      return icon;
    }
  }

  // 기본 아이콘
  return Package;
}

// 아이콘 색상 클래스
export const iconColorClasses = {
  default: 'text-gray-400',
  primary: 'text-blue-500',
  muted: 'text-gray-300',
};
