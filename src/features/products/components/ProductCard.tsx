"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useMemo } from 'react';
import type { Product } from '../../products/types';
import { METRIC_LABELS, METRIC_UNITS, MAX_COMPARE } from '../../products/constants/nutrition';
import { useCompareStore } from '../../products/hooks/useCompareStore';

interface ProductCardProps {
  product: Product;
  className?: string;
}

function formatValue(value?: number, unit?: string) {
  if (value === undefined || value === null) return '—';
  // Keep decimals when needed, otherwise show integer
  const isInt = Number.isInteger(value);
  return `${isInt ? value : value.toFixed(1)}${unit ? unit : ''}`;
}

export default function ProductCard({ product, className = '' }: ProductCardProps) {
  const { items, add, remove, has, canAdd } = useCompareStore();
  const selected = has(product.id);
  const disableAdd = !selected && !canAdd(product.id);

  const cover = product.images?.[0];

  const summary = useMemo(() => {
    const n = product.nutrition;
    return [
      `${formatValue(n.calories, METRIC_UNITS.calories)}`,
      `${formatValue(n.protein, METRIC_UNITS.protein)}`,
      `${formatValue(n.carbs, METRIC_UNITS.carbs)}`,
      `${formatValue(n.fat, METRIC_UNITS.fat)}`,
      `${formatValue(n.sugars, METRIC_UNITS.sugars)}`,
      `${formatValue(n.cholesterol, METRIC_UNITS.cholesterol)}`,
    ].join(' · ');
  }, [product.nutrition]);

  return (
    <div
      className={`group rounded-2xl border border-gray-200 bg-white/60 backdrop-blur-md shadow-sm hover:shadow-md transition p-3 flex flex-col ${className}`}
    >
      <Link href={`/products/${product.id}`} className="block rounded-xl overflow-hidden border border-gray-100 bg-white">
        <div className="relative w-full aspect-[4/3]">
          {cover ? (
            <Image src={cover} alt={product.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
          ) : (
            <div className="w-full h-full bg-gray-100" />
          )}
        </div>
      </Link>

      <div className="flex-1 pt-3">
        <Link href={`/products/${product.id}`} className="line-clamp-2 font-semibold text-gray-900">
          {product.name}
        </Link>
        <div className="text-sm text-gray-500 mt-0.5 line-clamp-1">{product.manufacturer ?? '제조사 정보 없음'}</div>
        <div className="text-sm text-gray-600 mt-2 line-clamp-2">{summary}</div>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <Link
          href={`/products/${product.id}`}
          className="flex-1 text-center rounded-full border border-gray-200 bg-white/60 px-3 py-2 text-sm font-medium text-gray-900 hover:bg-white"
        >
          자세히
        </Link>
        <button
          type="button"
          onClick={() => (selected ? remove(product.id) : add(product))}
          disabled={disableAdd}
          className={`rounded-full px-3 py-2 text-sm font-semibold transition border ${
            selected
              ? 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700'
              : disableAdd
              ? 'bg-gray-200 text-gray-500 border-gray-200 cursor-not-allowed'
              : 'bg-white text-gray-900 border-gray-200 hover:bg-gray-50'
          }`}
          aria-pressed={selected}
          aria-label={selected ? '비교 목록에서 제거' : '비교 목록에 추가'}
          title={disableAdd && !selected ? `최대 ${MAX_COMPARE}개까지 비교할 수 있습니다.` : ''}
        >
          {selected ? '선택됨' : '비교하기'}
        </button>
      </div>
    </div>
  );
}

