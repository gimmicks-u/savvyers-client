'use client';

import Image from 'next/image';
import type { Product } from '@/features/product/lib/mockData';

interface ProductHeaderProps {
  product: Product;
}

export default function ProductHeader({ product }: ProductHeaderProps) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-[4px_4px_12px_rgba(0,0,0,0.15)] p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row gap-6 sm:gap-8">
        {/* Product Image */}
        <div className="flex-shrink-0">
          <div className="w-full sm:w-48 h-48 relative bg-gray-50 rounded-2xl overflow-hidden">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-contain p-4"
              priority
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="flex-1 space-y-4">
          {/* Brand */}
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-sm font-medium">
            {product.brand}
          </div>

          {/* Product Name */}
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
            {product.name}
          </h1>

          {/* Category & Weight */}
          <div className="flex flex-wrap gap-4 text-gray-600">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">카테고리:</span>
              <span className="text-sm">{product.category}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">용량:</span>
              <span className="text-sm">{product.weight}g</span>
            </div>
            {product.price && (
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">가격:</span>
                <span className="text-sm font-semibold text-gray-900">
                  {product.price.toLocaleString()}원
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}