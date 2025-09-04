'use client';

import type { NutritionInfo } from '@/features/product/lib/mockData';
import { nutritionLabels, nutritionUnits } from '@/features/product/lib/mockData';

interface NutritionDetailsProps {
  nutrition: NutritionInfo;
  weight?: number; // total product weight to show per-package values
  className?: string;
}

export default function NutritionDetails({ 
  nutrition, 
  weight,
  className = '' 
}: NutritionDetailsProps) {
  const nutritionEntries = Object.entries(nutrition) as Array<[keyof NutritionInfo, number]>;

  // Calculate per-package nutrition if weight is provided
  const getPerPackageValue = (per100gValue: number): number => {
    if (!weight) return per100gValue;
    return Math.round((per100gValue * weight / 100) * 10) / 10; // Round to 1 decimal
  };

  // Get recommendation indicator for each nutrient
  const getRecommendationIndicator = (nutrient: keyof NutritionInfo, value: number) => {
    switch (nutrient) {
      case 'protein':
        return value >= 20 ? '🟢' : value >= 10 ? '🟡' : '🔴';
      case 'sodium':
        return value <= 120 ? '🟢' : value <= 300 ? '🟡' : '🔴';
      case 'sugar':
        return value <= 5 ? '🟢' : value <= 15 ? '🟡' : '🔴';
      case 'fat':
        return value <= 3 ? '🟢' : value <= 10 ? '🟡' : '🔴';
      default:
        return '⚪';
    }
  };

  return (
    <div className={`bg-white rounded-2xl border border-gray-200 shadow-[4px_4px_12px_rgba(0,0,0,0.15)] p-6 ${className}`}>
      <h3 className="text-lg font-bold text-gray-900 mb-4">영양성분 정보</h3>
      
      <div className="space-y-1">
        {nutritionEntries.map(([nutrient, value]) => (
          <div key={nutrient} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
            <div className="flex items-center gap-3">
              <span className="text-lg">
                {getRecommendationIndicator(nutrient, value)}
              </span>
              <span className="font-medium text-gray-900">
                {nutritionLabels[nutrient]}
              </span>
            </div>
            
            <div className="text-right">
              <div className="font-semibold text-gray-900">
                {value}
                <span className="text-sm font-normal text-gray-600 ml-1">
                  {nutritionUnits[nutrient]}
                </span>
              </div>
              {weight && (
                <div className="text-sm text-gray-500">
                  전체: {getPerPackageValue(value)}{nutritionUnits[nutrient]}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 p-3 bg-gray-50 rounded-xl">
        <p className="text-xs text-gray-600">
          * 영양성분은 100g 기준입니다 | 🟢 권장수준 🟡 보통 🔴 주의
        </p>
        {weight && (
          <p className="text-xs text-gray-600 mt-1">
            * 전체 용량: {weight}g 기준 수치도 함께 표시됩니다
          </p>
        )}
      </div>
    </div>
  );
}