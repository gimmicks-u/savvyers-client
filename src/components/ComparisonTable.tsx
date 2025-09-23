'use client';

import { Food } from '@/types/food';
import Image from 'next/image';
import { ExternalLink } from 'lucide-react';

interface ComparisonTableProps {
  foods: Food[];
}

// 색상 아이콘 제거하여 심플하게
const COLORS = ['#9CA3AF', '#9CA3AF', '#9CA3AF', '#9CA3AF'];

export default function ComparisonTable({ foods }: ComparisonTableProps) {
  const handlePurchase = (url?: string) => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full bg-white rounded-lg overflow-hidden">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="sticky left-0 bg-gray-50 px-4 py-3 text-left text-sm font-semibold text-gray-900">
              구분
            </th>
            {foods.map((food, index) => (
              <th key={food.id} className="px-4 py-3 text-center min-w-[200px]">
                <div className="flex items-center justify-center gap-2">
                  {/* 색 아이콘 제거 */}
                  <span className="text-sm font-semibold text-gray-900 truncate">
                    {food.name}
                  </span>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {/* 제품 이미지 */}
          <tr className="border-b border-gray-100">
            <td className="sticky left-0 bg-white px-4 py-4 text-sm font-medium text-gray-700">
              제품
            </td>
            {foods.map((food) => (
              <td key={food.id} className="px-4 py-4">
                <div className="flex flex-col items-center gap-2">
                  <div className="relative w-20 h-20">
                    {food.image ? (
                      <Image
                        src={food.image}
                        alt={food.name}
                        fill
                        className="object-contain"
                        sizes="80px"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-[10px] text-gray-400">
                        이미지 없음
                      </div>
                    )}
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-600 font-medium">
                      {food.brand}
                    </p>
                    {/* 카테고리 제거 */}
                  </div>
                </div>
              </td>
            ))}
          </tr>

          {/* 용량 정보 제거 */}

          {/* 영양 정보 */}
          <tr className="border-b border-gray-100">
            <td className="sticky left-0 bg-white px-4 py-3 text-sm font-medium text-gray-700">
              열량
            </td>
            {foods.map((food) => (
              <td key={food.id} className="px-4 py-3 text-center">
                <span className="text-sm font-semibold text-gray-900">
                  {food.nutrition.calories}
                </span>
                <span className="text-xs text-gray-500 ml-1">kcal</span>
              </td>
            ))}
          </tr>

          <tr className="border-b border-gray-100">
            <td className="sticky left-0 bg-white px-4 py-3 text-sm font-medium text-gray-700">
              탄수화물
            </td>
            {foods.map((food) => (
              <td key={food.id} className="px-4 py-3 text-center">
                <span className="text-sm font-medium text-gray-900">
                  {food.nutrition.carbohydrates}
                </span>
                <span className="text-xs text-gray-500 ml-1">g</span>
              </td>
            ))}
          </tr>

          {/* 순서 정렬: 열량, 나트륨, 탄수화물, 당류, 지방, 트랜스지방, 포화지방, 콜레스테롤, 단백질 */}

          <tr className="border-b border-gray-100">
            <td className="sticky left-0 bg-white px-4 py-3 text-sm font-medium text-gray-700">
              지방
            </td>
            {foods.map((food) => (
              <td key={food.id} className="px-4 py-3 text-center">
                <span className="text-sm font-medium text-gray-900">
                  {food.nutrition.fat}
                </span>
                <span className="text-xs text-gray-500 ml-1">g</span>
              </td>
            ))}
          </tr>

          {/* 트랜스지방 */}
          <tr className="border-b border-gray-100">
            <td className="sticky left-0 bg-white px-4 py-3 text-sm font-medium text-gray-700">
              트랜스지방
            </td>
            {foods.map((food) => (
              <td key={food.id} className="px-4 py-3 text-center">
                <span className="text-sm font-medium text-gray-900">
                  {food.nutrition.fatrn ?? 0}
                </span>
                <span className="text-xs text-gray-500 ml-1">g</span>
              </td>
            ))}
          </tr>

          {/* 포화지방 */}
          <tr className="border-b border-gray-100">
            <td className="sticky left-0 bg-white px-4 py-3 text-sm font-medium text-gray-700">
              포화지방
            </td>
            {foods.map((food) => (
              <td key={food.id} className="px-4 py-3 text-center">
                <span className="text-sm font-medium text-gray-900">
                  {food.nutrition.fasat ?? 0}
                </span>
                <span className="text-xs text-gray-500 ml-1">g</span>
              </td>
            ))}
          </tr>

          <tr className="border-b border-gray-100">
            <td className="sticky left-0 bg-white px-4 py-3 text-sm font-medium text-gray-700">
              당류
            </td>
            {foods.map((food) => (
              <td key={food.id} className="px-4 py-3 text-center">
                <span className="text-sm font-medium text-gray-900">
                  {food.nutrition.sugar}
                </span>
                <span className="text-xs text-gray-500 ml-1">g</span>
              </td>
            ))}
          </tr>

          <tr className="border-b border-gray-100 bg-orange-50/30">
            <td className="sticky left-0 bg-orange-50/30 px-4 py-3 text-sm font-medium text-gray-700">
              나트륨
            </td>
            {foods.map((food) => (
              <td key={food.id} className="px-4 py-3 text-center">
                <span className="text-sm font-semibold text-gray-900">
                  {food.nutrition.sodium}
                </span>
                <span className="text-xs text-gray-500 ml-1">mg</span>
              </td>
            ))}
          </tr>

          <tr className="border-b border-gray-100">
            <td className="sticky left-0 bg-white px-4 py-3 text-sm font-medium text-gray-700">
              콜레스테롤
            </td>
            {foods.map((food) => (
              <td key={food.id} className="px-4 py-3 text-center">
                <span className="text-sm font-medium text-gray-900">
                  {food.nutrition.cholesterol}
                </span>
                <span className="text-xs text-gray-500 ml-1">mg</span>
              </td>
            ))}
          </tr>

          {/* 가격 정보 */}
          {foods.some((f) => f.price) && (
            <tr className="border-b border-gray-100 bg-gray-50/50">
              <td className="sticky left-0 bg-gray-50/50 px-4 py-3 text-sm font-medium text-gray-700">
                가격
              </td>
              {foods.map((food) => (
                <td key={food.id} className="px-4 py-3 text-center">
                  {food.price ? (
                    <span className="text-sm font-bold text-gray-900">
                      {food.price.toLocaleString()}원
                    </span>
                  ) : (
                    <span className="text-sm text-gray-400">-</span>
                  )}
                </td>
              ))}
            </tr>
          )}

          {/* 구매하기 버튼 */}
          <tr>
            <td className="sticky left-0 bg-white px-4 py-4 text-sm font-medium text-gray-700">
              구매
            </td>
            {foods.map((food) => (
              <td key={food.id} className="px-4 py-4 text-center">
                {food.purchaseUrl ? (
                  <button
                    onClick={() => handlePurchase(food.purchaseUrl)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-500 text-white text-sm font-medium rounded-full hover:bg-blue-600 transition-colors"
                  >
                    <span>구매하기</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <span className="text-sm text-gray-400">구매 링크 없음</span>
                )}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
