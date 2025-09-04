'use client';

import Image from 'next/image';
import type { Product, NutritionInfo } from '@/features/product/lib/mockData';
import { nutritionLabels, nutritionUnits } from '@/features/product/lib/mockData';
import { Button } from '@/components/ui/button';
import { ShoppingCart, ExternalLink } from 'lucide-react';

interface ComparisonTableProps {
  products: Product[];
  className?: string;
}

const productColors = [
  '#3b82f6', // Blue
  '#10b981', // Green  
  '#f59e0b', // Orange
  '#8b5cf6', // Purple
];

// Get best/worst indicators for each metric
const getBestWorstIndicators = (products: Product[], metric: keyof NutritionInfo) => {
  const values = products.map(p => p.nutrition[metric]);
  
  // For protein, higher is better. For others, lower is usually better
  const isHigherBetter = metric === 'protein';
  
  const bestValue = isHigherBetter ? Math.max(...values) : Math.min(...values);
  const worstValue = isHigherBetter ? Math.min(...values) : Math.max(...values);
  
  return { bestValue, worstValue };
};

export default function ComparisonTable({ products, className = '' }: ComparisonTableProps) {
  const nutritionMetrics: (keyof NutritionInfo)[] = [
    'calories', 'carbs', 'protein', 'fat', 'sugar', 'sodium', 'cholesterol'
  ];

  const handlePurchase = (product: Product) => {
    if (product.purchaseUrl) {
      window.open(product.purchaseUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className={`bg-white rounded-2xl border border-gray-200 shadow-[4px_4px_12px_rgba(0,0,0,0.15)] p-6 overflow-hidden ${className}`}>
      <h3 className="text-lg font-bold text-gray-900 mb-6">상세 비교표</h3>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left p-4 font-medium text-gray-700 w-32">구분</th>
              {products.map((product, index) => (
                <th key={product.id} className="text-center p-4 min-w-[160px]">
                  <div className="space-y-3">
                    {/* Product Image */}
                    <div className="w-16 h-16 mx-auto relative bg-gray-50 rounded-lg overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-contain p-2"
                      />
                    </div>
                    
                    {/* Product Info */}
                    <div>
                      <div 
                        className="font-semibold text-gray-900 text-sm mb-1"
                        style={{ color: productColors[index % productColors.length] }}
                      >
                        {product.name}
                      </div>
                      <div className="text-xs text-gray-600 mb-2">
                        {product.brand}
                      </div>
                      <div className="text-xs text-gray-500">
                        {product.weight}g
                      </div>
                      {product.price && (
                        <div className="text-sm font-semibold text-gray-900 mt-1">
                          {product.price.toLocaleString()}원
                        </div>
                      )}
                    </div>

                    {/* Purchase Button */}
                    <Button
                      onClick={() => handlePurchase(product)}
                      size="sm"
                      className="w-full bg-green-600 hover:bg-green-700 text-white"
                    >
                      <ShoppingCart className="w-3 h-3 mr-1" />
                      구매하기
                      <ExternalLink className="w-3 h-3 ml-1" />
                    </Button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          
          <tbody>
            {nutritionMetrics.map((metric) => {
              const { bestValue, worstValue } = getBestWorstIndicators(products, metric);
              const isHigherBetter = metric === 'protein';
              
              return (
                <tr key={metric} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-700">
                    {nutritionLabels[metric]}
                    <div className="text-xs text-gray-500 mt-1">
                      ({nutritionUnits[metric]})
                    </div>
                  </td>
                  {products.map((product, index) => {
                    const value = product.nutrition[metric];
                    const isBest = value === bestValue && bestValue !== worstValue;
                    const isWorst = value === worstValue && bestValue !== worstValue;
                    
                    return (
                      <td key={product.id} className="p-4 text-center">
                        <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold ${
                          isBest 
                            ? 'bg-green-100 text-green-800 border border-green-200'
                            : isWorst
                            ? 'bg-red-100 text-red-800 border border-red-200'
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {isBest && <span className="text-xs">🏆</span>}
                          {isWorst && <span className="text-xs">⚠️</span>}
                          {value}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-4 p-3 bg-gray-50 rounded-xl">
        <p className="text-xs text-gray-600">
          * 영양성분은 100g 기준입니다 | 🏆 최고값 ⚠️ 주의값 (단백질은 높을수록, 나머지는 낮을수록 좋습니다)
        </p>
      </div>
    </div>
  );
}