'use client';

import type { Product, NutritionInfo } from '@/features/product/lib/mockData';
import { nutritionLabels, nutritionUnits } from '@/features/product/lib/mockData';

interface NutritionCardProps {
  product: Product;
}

interface NutritionItemProps {
  label: string;
  value: number;
  unit: string;
  isHighlight?: boolean;
}

function NutritionItem({ label, value, unit, isHighlight = false }: NutritionItemProps) {
  return (
    <div className={`p-4 rounded-xl border transition-colors ${
      isHighlight 
        ? 'border-blue-200 bg-blue-50' 
        : 'border-gray-100 bg-gray-50'
    }`}>
      <div className="text-sm text-gray-600 mb-1">{label}</div>
      <div className="text-xl font-bold text-gray-900">
        {value}
        <span className="text-sm font-normal text-gray-600 ml-1">{unit}</span>
      </div>
    </div>
  );
}

export default function NutritionCard({ product }: NutritionCardProps) {
  const { nutrition } = product;
  
  const nutritionItems = [
    { key: 'calories', label: nutritionLabels.calories, value: nutrition.calories, unit: nutritionUnits.calories, isHighlight: true },
    { key: 'protein', label: nutritionLabels.protein, value: nutrition.protein, unit: nutritionUnits.protein, isHighlight: true },
    { key: 'carbs', label: nutritionLabels.carbs, value: nutrition.carbs, unit: nutritionUnits.carbs },
    { key: 'fat', label: nutritionLabels.fat, value: nutrition.fat, unit: nutritionUnits.fat },
    { key: 'sugar', label: nutritionLabels.sugar, value: nutrition.sugar, unit: nutritionUnits.sugar },
    { key: 'sodium', label: nutritionLabels.sodium, value: nutrition.sodium, unit: nutritionUnits.sodium },
    { key: 'cholesterol', label: nutritionLabels.cholesterol, value: nutrition.cholesterol, unit: nutritionUnits.cholesterol },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-[4px_4px_12px_rgba(0,0,0,0.15)] p-6 sm:p-8">
      <h2 className="text-xl font-bold text-gray-900 mb-6">영양성분 정보</h2>
      <div className="text-sm text-gray-600 mb-4">100g 기준</div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {nutritionItems.map((item) => (
          <NutritionItem
            key={item.key}
            label={item.label}
            value={item.value}
            unit={item.unit}
            isHighlight={item.isHighlight}
          />
        ))}
      </div>

      {/* Additional Info */}
      <div className="mt-6 pt-6 border-t border-gray-100">
        <div className="text-sm text-gray-500">
          * 영양성분 정보는 제조사가 제공한 데이터를 기준으로 합니다.
        </div>
      </div>
    </div>
  );
}