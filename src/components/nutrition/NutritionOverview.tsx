'use client';

import NutritionRadarChart from '@/components/charts/RadarChart';
import type { Product } from '@/features/product/lib/mockData';
import { nutritionLabels, nutritionUnits } from '@/features/product/lib/mockData';

interface NutritionOverviewProps {
  product: Product;
  className?: string;
}

export default function NutritionOverview({ product, className = '' }: NutritionOverviewProps) {
  const { nutrition } = product;

  // Get key nutrition highlights
  const getHighlights = () => {
    const highlights = [];

    // High protein (good)
    if (nutrition.protein >= 20) {
      highlights.push({
        icon: '💪',
        text: `고단백 ${nutrition.protein}${nutritionUnits.protein}`,
        type: 'positive' as const
      });
    }

    // Low sodium (good)
    if (nutrition.sodium <= 120) {
      highlights.push({
        icon: '💚',
        text: `저나트륨 ${nutrition.sodium}${nutritionUnits.sodium}`,
        type: 'positive' as const
      });
    }

    // Low sugar (good)
    if (nutrition.sugar <= 5) {
      highlights.push({
        icon: '✨',
        text: `저당 ${nutrition.sugar}${nutritionUnits.sugar}`,
        type: 'positive' as const
      });
    }

    // High calorie (neutral/warning)
    if (nutrition.calories >= 400) {
      highlights.push({
        icon: '⚠️',
        text: `고칼로리 ${nutrition.calories}${nutritionUnits.calories}`,
        type: 'warning' as const
      });
    }

    // High sodium (warning)
    if (nutrition.sodium >= 500) {
      highlights.push({
        icon: '🧂',
        text: `나트륨 주의 ${nutrition.sodium}${nutritionUnits.sodium}`,
        type: 'warning' as const
      });
    }

    return highlights;
  };

  const highlights = getHighlights();
  const radarData = [{
    id: product.id,
    name: product.name,
    color: '#3b82f6',
    nutrition: product.nutrition
  }];

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Key Highlights */}
      {highlights.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-[4px_4px_12px_rgba(0,0,0,0.15)] p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">영양 특징</h3>
          <div className="flex flex-wrap gap-3">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className={`inline-flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium ${
                  highlight.type === 'positive'
                    ? 'bg-green-50 text-green-800 border border-green-200'
                    : 'bg-orange-50 text-orange-800 border border-orange-200'
                }`}
              >
                <span className="text-base">{highlight.icon}</span>
                {highlight.text}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Radar Chart */}
      <NutritionRadarChart 
        products={radarData}
        height={350}
      />
    </div>
  );
}