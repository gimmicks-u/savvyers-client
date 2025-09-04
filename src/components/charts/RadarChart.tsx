'use client';

import { useRef, useEffect } from 'react';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js';
import { Radar } from 'react-chartjs-2';
import type { NutritionInfo } from '@/features/product/lib/mockData';
import { nutritionLabels } from '@/features/product/lib/mockData';

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

interface ProductRadarData {
  id: string;
  name: string;
  color: string;
  nutrition: NutritionInfo;
}

interface NutritionRadarChartProps {
  products: ProductRadarData[];
  className?: string;
  height?: number;
}

const productColors = [
  '#3b82f6', // Blue
  '#10b981', // Green  
  '#f59e0b', // Orange
  '#8b5cf6', // Purple
];

// Normalize nutrition values to 0-100 scale for radar chart
const normalizeNutritionValue = (value: number, metric: keyof NutritionInfo): number => {
  const maxValues = {
    calories: 600,    // kcal per 100g
    carbs: 90,       // g per 100g
    protein: 40,     // g per 100g
    fat: 40,         // g per 100g
    sugar: 50,       // g per 100g
    sodium: 2000,    // mg per 100g
    cholesterol: 200, // mg per 100g
  };

  const max = maxValues[metric];
  return Math.min(Math.round((value / max) * 100), 100);
};

export default function NutritionRadarChart({ 
  products, 
  className = '',
  height = 400 
}: NutritionRadarChartProps) {
  const metrics: (keyof NutritionInfo)[] = ['calories', 'carbs', 'protein', 'fat', 'sugar', 'sodium'];
  
  const data = {
    labels: metrics.map(metric => nutritionLabels[metric]),
    datasets: products.map((product, index) => ({
      label: product.name,
      data: metrics.map(metric => normalizeNutritionValue(product.nutrition[metric], metric)),
      backgroundColor: `${productColors[index % productColors.length]}20`,
      borderColor: productColors[index % productColors.length],
      borderWidth: 2,
      pointBackgroundColor: productColors[index % productColors.length],
      pointBorderColor: '#fff',
      pointHoverBackgroundColor: '#fff',
      pointHoverBorderColor: productColors[index % productColors.length],
    }))
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          padding: 20,
          font: {
            size: 14,
            weight: '500' as const,
          },
          color: '#374151',
        },
      },
      tooltip: {
        callbacks: {
          label: (context: any) => {
            const product = products[context.datasetIndex];
            const metric = metrics[context.dataIndex];
            const actualValue = product.nutrition[metric];
            const unit = metric === 'calories' ? 'kcal' : 
                        metric === 'sodium' || metric === 'cholesterol' ? 'mg' : 'g';
            return `${context.dataset.label}: ${actualValue}${unit}`;
          },
        },
      },
    },
    scales: {
      r: {
        angleLines: {
          color: '#e5e7eb',
        },
        grid: {
          color: '#e5e7eb',
        },
        pointLabels: {
          color: '#374151',
          font: {
            size: 12,
            weight: '500' as const,
          },
        },
        ticks: {
          display: false,
        },
        suggestedMin: 0,
        suggestedMax: 100,
      },
    },
  };

  return (
    <div className={`bg-white rounded-2xl border border-gray-200 shadow-[4px_4px_12px_rgba(0,0,0,0.15)] p-6 ${className}`}>
      <div className="mb-4">
        <h3 className="text-lg font-bold text-gray-900 mb-2">영양성분 균형</h3>
        <p className="text-sm text-gray-600">
          각 영양성분의 상대적 비율을 나타냅니다. (단백질은 높을수록, 나트륨/당류는 낮을수록 좋습니다)
        </p>
      </div>

      <div style={{ height: `${height}px` }}>
        <Radar data={data} options={options} />
      </div>
    </div>
  );
}