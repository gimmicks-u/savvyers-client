'use client';

import { ProductDTO } from './types';
import { Food, NutritionalInfo } from '@/types/food';

function toNutrition(dto: ProductDTO): NutritionalInfo {
  return {
    calories: dto.enerc ?? 0,
    carbohydrates: dto.chocdf ?? 0,
    protein: dto.prot ?? 0,
    fat: dto.fatce ?? 0,
    sugar: dto.sugar ?? 0,
    sodium: dto.nat ?? 0, // 백엔드 스키마에 명시된 필드 부재로 기본값 처리
    cholesterol: dto.chole ?? 0,
    servingSize: '1회 제공량 정보 없음',
    totalSize: '총 용량 정보 없음',
  };
}

function toImage(dto: ProductDTO): string | undefined {
  const url = dto.haccpData?.imgurl1 || dto.haccpData?.imgurl2;
  if (url && /^https?:\/\//.test(url)) return url;
  // 이미지가 없으면 undefined 반환 (렌더링하지 않음)
  return undefined;
}

export function mapProductDTOToFood(dto: ProductDTO): Food {
  const image = toImage(dto);
  return {
    id: String(dto.id),
    name: dto.foodNm,
    brand: dto.mfrNm,
    category: dto.haccpData?.prdlstNm || '가공식품',
    ...(image ? { image } : {}),
    nutrition: toNutrition(dto),
    // 비즈니스상 아직 가격/구매링크 없음
  } as Food;
}

export function mapProductListDTOToFoods(list: ProductDTO[]): Food[] {
  return list.map(mapProductDTOToFood);
}
