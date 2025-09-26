'use client';

import { Food } from '@/types/food';
import Image from 'next/image';
import { getSeriesColor } from '@/constants/chart';

interface ComparisonTableProps {
  foods: Food[];
}

export default function ComparisonTable({ foods }: ComparisonTableProps) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full bg-white rounded-lg overflow-hidden">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="sticky left-0 bg-gray-50 px-3 py-2 text-left text-sm font-semibold text-gray-900 hidden md:table-cell">
              제품명
            </th>
            {foods.map((food, index) => (
              <th
                key={food.id}
                className="px-2 py-2 text-center align-bottom min-w-[120px] sm:min-w-[140px] md:min-w-[160px]"
              >
                <div className="flex flex-col items-center justify-center gap-1">
                  {food.image ? (
                    <div className="relative w-24 h-24 md:w-28 md:h-28">
                      <Image
                        src={food.image}
                        alt={food.name}
                        fill
                        className="object-contain"
                        sizes="(min-width: 768px) 112px, 96px"
                      />
                    </div>
                  ) : null}
                  <span className="text-sm font-semibold text-gray-900 truncate flex items-center gap-1">
                    {food.name}
                    <span
                      className="inline-block w-2 h-2 rounded-full"
                      style={{ backgroundColor: getSeriesColor(index).stroke }}
                      aria-label="차트 색상 표시"
                    />
                  </span>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {/* 제조사 */}
          <tr className="border-b border-gray-100">
            <td className="sticky left-0 bg-white px-3 py-2 text-sm font-medium text-gray-700 hidden md:table-cell">
              제조사
            </td>
            {foods.map((food) => (
              <td key={food.id} className="px-2 py-2 text-center">
                <div className="md:hidden text-[10px] text-gray-500 mb-1">
                  제조사
                </div>
                <span className="text-sm font-medium text-gray-900">
                  {food.brand || '-'}
                </span>
              </td>
            ))}
          </tr>

          {/* 영양 정보 (순서: 열량, 나트륨, 탄수화물, 당류, 지방, 트랜스지방, 포화지방, 콜레스테롤, 단백질) */}
          {/* 열량 */}
          <tr className="border-b border-gray-100">
            <td className="sticky left-0 bg-white px-3 py-2 text-sm font-medium text-gray-700 hidden md:table-cell">
              열량
            </td>
            {foods.map((food) => (
              <td key={food.id} className="px-2 py-2 text-center">
                <div className="md:hidden text-[10px] text-gray-500 mb-1">
                  열량
                </div>
                <span className="text-sm font-semibold text-gray-900">
                  {food.nutrition.calories}
                </span>
                <span className="text-xs text-gray-500 ml-1">kcal</span>
              </td>
            ))}
          </tr>

          {/* 나트륨 (색상 제거) */}
          <tr className="border-b border-gray-100">
            <td className="sticky left-0 bg-white px-3 py-2 text-sm font-medium text-gray-700 hidden md:table-cell">
              나트륨
            </td>
            {foods.map((food) => (
              <td key={food.id} className="px-2 py-2 text-center">
                <div className="md:hidden text-[10px] text-gray-500 mb-1">
                  나트륨
                </div>
                <span className="text-sm font-semibold text-gray-900">
                  {food.nutrition.sodium}
                </span>
                <span className="text-xs text-gray-500 ml-1">mg</span>
              </td>
            ))}
          </tr>

          {/* 탄수화물 */}
          <tr className="border-b border-gray-100">
            <td className="sticky left-0 bg-white px-3 py-2 text-sm font-medium text-gray-700 hidden md:table-cell">
              탄수화물
            </td>
            {foods.map((food) => (
              <td key={food.id} className="px-2 py-2 text-center">
                <div className="md:hidden text-[10px] text-gray-500 mb-1">
                  탄수화물
                </div>
                <span className="text-sm font-medium text-gray-900">
                  {food.nutrition.carbohydrates}
                </span>
                <span className="text-xs text-gray-500 ml-1">g</span>
              </td>
            ))}
          </tr>

          {/* 당류 */}
          <tr className="border-b border-gray-100">
            <td className="sticky left-0 bg-white px-3 py-2 text-sm font-medium text-gray-700 hidden md:table-cell">
              당류
            </td>
            {foods.map((food) => (
              <td key={food.id} className="px-2 py-2 text-center">
                <div className="md:hidden text-[10px] text-gray-500 mb-1">
                  당류
                </div>
                <span className="text-sm font-medium text-gray-900">
                  {food.nutrition.sugar}
                </span>
                <span className="text-xs text-gray-500 ml-1">g</span>
              </td>
            ))}
          </tr>

          {/* 지방 */}
          <tr className="border-b border-gray-100">
            <td className="sticky left-0 bg-white px-3 py-2 text-sm font-medium text-gray-700 hidden md:table-cell">
              지방
            </td>
            {foods.map((food) => (
              <td key={food.id} className="px-2 py-2 text-center">
                <div className="md:hidden text-[10px] text-gray-500 mb-1">
                  지방
                </div>
                <span className="text-sm font-medium text-gray-900">
                  {food.nutrition.fat}
                </span>
                <span className="text-xs text-gray-500 ml-1">g</span>
              </td>
            ))}
          </tr>

          {/* 트랜스지방 */}
          <tr className="border-b border-gray-100">
            <td className="sticky left-0 bg-white px-3 py-2 text-sm font-medium text-gray-700 hidden md:table-cell">
              트랜스지방
            </td>
            {foods.map((food) => (
              <td key={food.id} className="px-2 py-2 text-center">
                <div className="md:hidden text-[10px] text-gray-500 mb-1">
                  트랜스지방
                </div>
                <span className="text-sm font-medium text-gray-900">
                  {food.nutrition.fatrn ?? 0}
                </span>
                <span className="text-xs text-gray-500 ml-1">g</span>
              </td>
            ))}
          </tr>

          {/* 포화지방 */}
          <tr className="border-b border-gray-100">
            <td className="sticky left-0 bg-white px-3 py-2 text-sm font-medium text-gray-700 hidden md:table-cell">
              포화지방
            </td>
            {foods.map((food) => (
              <td key={food.id} className="px-2 py-2 text-center">
                <div className="md:hidden text-[10px] text-gray-500 mb-1">
                  포화지방
                </div>
                <span className="text-sm font-medium text-gray-900">
                  {food.nutrition.fasat ?? 0}
                </span>
                <span className="text-xs text-gray-500 ml-1">g</span>
              </td>
            ))}
          </tr>

          {/* 콜레스테롤 */}
          <tr className="border-b border-gray-100">
            <td className="sticky left-0 bg-white px-3 py-2 text-sm font-medium text-gray-700 hidden md:table-cell">
              콜레스테롤
            </td>
            {foods.map((food) => (
              <td key={food.id} className="px-2 py-2 text-center">
                <div className="md:hidden text-[10px] text-gray-500 mb-1">
                  콜레스테롤
                </div>
                <span className="text-sm font-medium text-gray-900">
                  {food.nutrition.cholesterol}
                </span>
                <span className="text-xs text-gray-500 ml-1">mg</span>
              </td>
            ))}
          </tr>

          {/* 단백질 */}
          <tr className="border-b border-gray-100">
            <td className="sticky left-0 bg-white px-3 py-2 text-sm font-medium text-gray-700 hidden md:table-cell">
              단백질
            </td>
            {foods.map((food) => (
              <td key={food.id} className="px-2 py-2 text-center">
                <div className="md:hidden text-[10px] text-gray-500 mb-1">
                  단백질
                </div>
                <span className="text-sm font-medium text-gray-900">
                  {food.nutrition.protein}
                </span>
                <span className="text-xs text-gray-500 ml-1">g</span>
              </td>
            ))}
          </tr>

          {/* 가격 정보 */}
          {foods.some((f) => f.price) && (
            <tr className="border-b border-gray-100 bg-gray-50/50">
              <td className="sticky left-0 bg-gray-50/50 px-3 py-2 text-sm font-medium text-gray-700 hidden md:table-cell">
                가격
              </td>
              {foods.map((food) => (
                <td key={food.id} className="px-2 py-2 text-center">
                  <div className="md:hidden text-[10px] text-gray-500 mb-1">
                    가격
                  </div>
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
        </tbody>
      </table>
    </div>
  );
}
