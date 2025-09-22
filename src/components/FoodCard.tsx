'use client';

import { Food } from '@/types/food';
import { useComparisonStore } from '@/store/comparisonStore';
import { motion } from 'framer-motion';
import { Check, Plus } from 'lucide-react';
import Image from 'next/image';
import { toast } from '@/hooks/use-toast';
import { useEffect, useState } from 'react';

interface FoodCardProps {
  food: Food;
  onClick?: () => void;
}

export default function FoodCard({ food, onClick }: FoodCardProps) {
  const { addFood, removeFood, isSelected, isFull } = useComparisonStore();
  const [selected, setSelected] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      setSelected(isSelected(food.id));
    }
  }, [mounted, isSelected, food.id]);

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
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className={`relative bg-white rounded-xl overflow-hidden cursor-pointer transition-all duration-200 ${
        mounted && selected
          ? 'ring-2 ring-blue-500 shadow-lg shadow-blue-100'
          : 'shadow-md hover:shadow-xl'
      }`}
      onClick={onClick}
    >
      {/* 선택된 상태 표시 */}
      {mounted && selected && (
        <div className="absolute top-3 right-3 z-10 bg-blue-500 rounded-full p-1.5">
          <Check className="w-4 h-4 text-white" />
        </div>
      )}

      {/* 이미지 영역 */}
      <div className="relative h-48 bg-gray-50 flex items-center justify-center overflow-hidden">
        {food.image ? (
          <div className="relative w-32 h-32">
            <Image
              src={food.image}
              alt={food.name}
              fill
              className="object-contain"
              sizes="128px"
            />
          </div>
        ) : (
          <div className="relative w-32 h-32 flex items-center justify-center text-gray-400 text-sm">
            이미지 없음
          </div>
        )}
      </div>

      {/* 정보 영역 */}
      <div className="p-4 space-y-3">
        {/* 브랜드 & 카테고리 */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-gray-500">
            {food.brand}
          </span>
          <span className="text-xs text-gray-400">•</span>
          <span className="text-xs text-gray-500">{food.category}</span>
        </div>

        {/* 제품명 */}
        <h3 className="font-bold text-gray-900 leading-tight line-clamp-2">
          {food.name}
        </h3>

        {/* 주요 영양 정보 하이라이트 */}
        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-gray-100">
          <div className="text-center">
            <p className="text-xs text-gray-500">칼로리</p>
            <p className="text-sm font-semibold text-gray-900">
              {food.nutrition.calories}
              <span className="text-xs font-normal">kcal</span>
            </p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-500">단백질</p>
            <p className="text-sm font-semibold text-gray-900">
              {food.nutrition.protein}
              <span className="text-xs font-normal">g</span>
            </p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-500">나트륨</p>
            <p className="text-sm font-semibold text-gray-900">
              {food.nutrition.sodium}
              <span className="text-xs font-normal">mg</span>
            </p>
          </div>
        </div>

        {/* 가격 & 비교하기 버튼 */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          {food.price && (
            <p className="font-bold text-lg text-gray-900">
              {food.price.toLocaleString()}원
            </p>
          )}

          <button
            onClick={handleCompareClick}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
              mounted && selected
                ? 'bg-blue-500 text-white hover:bg-blue-600'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {mounted && selected ? (
              <>
                <Check className="w-4 h-4" />
                <span>선택됨</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                <span>비교하기</span>
              </>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
