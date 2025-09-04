'use client';

import { useComparisonStore } from '@/features/compare/hooks/useComparisonStore';
import { Button } from '@/components/ui/button';
import { X, BarChart3, Trash2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function ComparisonBar() {
  const { selectedProducts, removeProduct, clearAll, getSelectedCount } = useComparisonStore();
  const count = getSelectedCount();

  // Don't render if no products selected
  if (count === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-t border-gray-200 shadow-[0_-4px_12px_rgba(0,0,0,0.15)]">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Selected Products */}
          <div className="flex items-center gap-4 flex-1 min-w-0">
            <div className="text-sm font-medium text-gray-900">
              비교 목록 ({count}/4)
            </div>
            
            <div className="flex items-center gap-2 flex-1 min-w-0 overflow-x-auto">
              {selectedProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex-shrink-0 relative group bg-white rounded-xl border border-gray-200 p-2 min-w-[80px]"
                >
                  {/* Remove Button */}
                  <button
                    onClick={() => removeProduct(product.id)}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity z-10"
                    aria-label={`${product.name} 제거`}
                  >
                    <X className="w-3 h-3" />
                  </button>

                  {/* Product Thumbnail */}
                  <div className="w-12 h-12 relative bg-gray-50 rounded-lg overflow-hidden mb-2">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-contain p-1"
                    />
                  </div>

                  {/* Product Name */}
                  <div className="text-xs text-gray-700 font-medium truncate">
                    {product.name}
                  </div>
                  <div className="text-xs text-gray-500 truncate">
                    {product.brand}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 ml-4">
            {/* Clear All Button */}
            <Button
              onClick={clearAll}
              variant="outline"
              size="sm"
              className="text-gray-600 hover:text-red-600 hover:border-red-300"
            >
              <Trash2 className="w-4 h-4 mr-1" />
              전체 삭제
            </Button>

            {/* Compare Button */}
            <Link href="/compare">
              <Button
                disabled={count < 2}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <BarChart3 className="w-4 h-4 mr-2" />
                비교하기
                {count >= 2 && (
                  <span className="ml-1 px-2 py-0.5 bg-blue-500 rounded-full text-xs">
                    {count}
                  </span>
                )}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}