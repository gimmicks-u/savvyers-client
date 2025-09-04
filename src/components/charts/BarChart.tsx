'use client';

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import type { Product, NutritionInfo } from '@/features/product/lib/mockData';
import { nutritionLabels, nutritionUnits } from '@/features/product/lib/mockData';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface NutritionBarChartProps {
  products: Product[];
  className?: string;
}

const productColors = [
  '#3b82f6', // Blue
  '#10b981', // Green  
  '#f59e0b', // Orange
  '#8b5cf6', // Purple
];

export default function NutritionBarChart({ products, className = '' }: NutritionBarChartProps) {
  const metrics: (keyof NutritionInfo)[] = ['calories', 'carbs', 'protein', 'fat', 'sugar', 'sodium'];

  return (
    <div className={`bg-white rounded-2xl border border-gray-200 shadow-[4px_4px_12px_rgba(0,0,0,0.15)] p-6 ${className}`}>
      <div className="mb-6">
        <h3 className="text-lg font-bold text-gray-900 mb-2">영양성분별 상세 비교</h3>
        <p className="text-sm text-gray-600">
          각 영양성분별로 제품 간 수치를 직접 비교할 수 있습니다
        </p>
      </div>

      <div className="space-y-8">
        {metrics.map((metric) => {
          const data = {
            labels: products.map(p => p.name),
            datasets: [{
              label: nutritionLabels[metric],
              data: products.map(p => p.nutrition[metric]),
              backgroundColor: products.map((_, index) => 
                `${productColors[index % productColors.length]}40`
              ),
              borderColor: products.map((_, index) => 
                productColors[index % productColors.length]
              ),
              borderWidth: 2,
              borderRadius: 4,
            }]
          };

          const options = {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                display: false,
              },
              tooltip: {
                callbacks: {
                  label: (context: any) => {
                    return `${context.raw}${nutritionUnits[metric]}`;
                  },
                },
              },
            },
            scales: {
              y: {
                beginAtZero: true,
                ticks: {
                  font: {
                    size: 12,
                  },
                  color: '#6b7280',
                },
                grid: {
                  color: '#f3f4f6',
                },
              },
              x: {
                ticks: {
                  font: {
                    size: 12,
                  },
                  color: '#374151',
                  maxRotation: 45,
                },
                grid: {
                  display: false,
                },
              },
            },
          };

          return (
            <div key={metric} className="space-y-3">
              <h4 className="text-md font-semibold text-gray-800 flex items-center gap-2">
                {nutritionLabels[metric]}
                <span className="text-sm font-normal text-gray-500">
                  ({nutritionUnits[metric]})
                </span>
              </h4>
              
              <div style={{ height: '200px' }}>
                <Bar data={data} options={options} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}