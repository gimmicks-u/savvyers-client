'use client';

import { Product } from '@/types';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  onCompareAdd?: (product: Product) => void;
  onPurchase?: (product: Product) => void;
  compareList?: string[]; // 비교 목록에 있는 제품 ID들
  className?: string;
}

export function ProductGrid({
  products,
  onCompareAdd,
  onPurchase,
  compareList = [],
  className = '',
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">검색 결과가 없습니다.</p>
      </div>
    );
  }

  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 ${className}`}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onCompareAdd={onCompareAdd}
          onPurchase={onPurchase}
          isInCompareList={compareList.includes(product.id)}
        />
      ))}
    </div>
  );
}
