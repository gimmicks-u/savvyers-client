'use client';

import { Food } from '@/types/food';
import { lazy, Suspense } from 'react';
import ChartWrapper from './ChartWrapper';

// Recharts 컴포넌트를 lazy loading으로 임포트
const LazyChartContent = lazy(() => import('./RadarChartContent'));

interface NutritionRadarChartProps {
  foods: Food[];
}

// 차트 색상 팔레트
const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'];

export default function NutritionRadarChart({
  foods,
}: NutritionRadarChartProps) {
  return (
    <ChartWrapper>
      <Suspense
        fallback={
          <div className="flex items-center justify-center h-[400px]">
            <div className="text-center">
              <div className="w-8 h-8 border-3 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
              <p className="text-sm text-gray-500">차트 로딩 중...</p>
            </div>
          </div>
        }
      >
        <LazyChartContent foods={foods} />
      </Suspense>
    </ChartWrapper>
  );
}
