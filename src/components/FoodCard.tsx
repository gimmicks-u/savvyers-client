'use client';

import { Food } from '@/types/food';
import { useComparisonStore } from '@/store/comparisonStore';
import { motion } from 'framer-motion';
import { Plus, Check } from 'lucide-react';
import Image from 'next/image';
import { toast } from '@/hooks/use-toast';
import { useEffect, useState } from 'react';
// 카테고리 아이콘/색상 제거

interface FoodCardProps {
  food: Food;
  onClick?: () => void;
}

export default function FoodCard({ food, onClick }: FoodCardProps) {
  const { addFood, removeFood, isSelected, isFull } = useComparisonStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // 마운트된 상태에서 직접 store의 isSelected 사용
  const selected = mounted ? isSelected(food.id) : false;

  const handleCompareClick = (e: React.MouseEvent) => {
    e.stopPropagation();

    if (selected) {
      removeFood(food.id);
      toast({
        title: '비교 목록에서 제거되었습니다',
        description: `${food.name}`,
      });
    } else {
      if (mounted && isFull()) {
        toast({
          title: '비교 목록이 가득 찼습니다',
          description: '최대 4개까지만 비교할 수 있습니다',
          variant: 'destructive',
        });
        return;
      }

      const added = addFood(food);
      if (added) {
        toast({
          title: '비교 목록에 추가되었습니다',
          description: `${food.name}`,
        });
      }
    }
  };

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className={`relative bg-white rounded-xl overflow-hidden cursor-pointer transition-all duration-200 ${
        mounted && selected
          ? 'ring-2 ring-blue-500 shadow-lg shadow-blue-100'
          : 'shadow-md hover:shadow-xl'
      }`}
      onClick={onClick}
    >
      {/* 통일된 가로 레이아웃 */}
      <div className="p-4">
        {/* 상단: 텍스트 정보 + (선택) 이미지 */}
        <div className="flex gap-4">
          {/* 정보 영역 */}
          <div className="flex-1 min-w-0 space-y-2">
            {/* 브랜드 + 기준 문구(오른쪽 정렬, 이미지가 있으면 이미지 왼쪽) */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-gray-500 truncate">
                {food.brand}
              </span>
              {food.nutConSrtrQua && (
                <span className="ml-auto text-[10px] text-gray-400 text-right">
                  {`${food.nutConSrtrQua} 기준`}
                </span>
              )}
            </div>

            {/* 제품명 */}
            <h3 className="font-bold text-gray-900 leading-tight line-clamp-2 text-base">
              {food.name}
            </h3>

            {/* 주요 영양 정보 - 4개 항목, 줄바꿈 방지 */}
            <div className="grid grid-cols-4 gap-1 pt-2">
              <div className="text-center min-w-0">
                <p className="text-xs text-gray-500 truncate">칼로리</p>
                <p className="text-xs font-semibold text-gray-900 truncate">
                  {food.nutrition.calories}
                  <span className="text-xs font-normal">kcal</span>
                </p>
              </div>
              <div className="text-center min-w-0">
                <p className="text-xs text-gray-500 truncate">단백질</p>
                <p className="text-xs font-semibold text-gray-900 truncate">
                  {food.nutrition.protein}
                  <span className="text-xs font-normal">g</span>
                </p>
              </div>
              <div className="text-center min-w-0">
                <p className="text-xs text-gray-500 truncate">탄수화물</p>
                <p className="text-xs font-semibold text-gray-900 truncate">
                  {food.nutrition.carbohydrates}
                  <span className="text-xs font-normal">g</span>
                </p>
              </div>
              <div className="text-center min-w-0">
                <p className="text-xs text-gray-500 truncate">나트륨</p>
                <p className="text-xs font-semibold text-gray-900 truncate">
                  {food.nutrition.sodium}
                  <span className="text-xs font-normal">mg</span>
                </p>
              </div>
            </div>
          </div>

          {/* 이미지 영역 - 이미지가 있을 때만 오른쪽에 표시 */}
          {food.image && (
            <div className="shrink-0 w-16 h-16 bg-gray-50 rounded-lg flex items-center justify-center">
              <div className="relative w-14 h-14">
                <Image
                  src={food.image}
                  alt={food.name}
                  fill
                  className="object-contain rounded"
                  sizes="56px"
                />
              </div>
            </div>
          )}
        </div>

        {/* 하단 전체 구분선 + 좌측 가격, 우측 버튼 정렬 */}
        <div className="flex items-center pt-3 mt-2 border-t border-gray-100">
          <div className="flex-1">
            {food.price && (
              <p className="font-bold text-base text-gray-900 truncate">
                {food.price.toLocaleString()}원
              </p>
            )}
          </div>

          <button
            onClick={handleCompareClick}
            className={`ml-auto flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 shrink-0 ${
              mounted && selected
                ? 'bg-blue-500 text-white hover:bg-blue-600'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {mounted && selected ? (
              <>
                <Check className="w-3 h-3" />
                <span>선택됨</span>
              </>
            ) : (
              <>
                <Plus className="w-3 h-3" />
                <span>비교하기</span>
              </>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
