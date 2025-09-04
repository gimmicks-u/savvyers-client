"use client";

import Image from 'next/image';
import { use, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import SearchInput from '@/components/ui/SearchInput';
import { useProductById } from '@/features/products/hooks/useProductById';
import { useCompareStore } from '@/features/products/hooks/useCompareStore';
import { METRICS, METRIC_LABELS, METRIC_UNITS } from '@/features/products/constants/nutrition';
import CompareBar from '@/features/products/components/CompareBar';

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { id } = use(params);
  const numId = Number(id);
  const { data: product, isLoading, isError } = useProductById(Number.isNaN(numId) ? undefined : numId);
  const { add, remove, has, canAdd } = useCompareStore();

  const selected = product ? has(product.id) : false;
  const disableAdd = product ? !selected && !canAdd(product.id) : true;

  return (
    <div className="min-h-screen pt-28 pb-28 px-4">
      <div className="mx-auto w-full max-w-4xl">
        <div className="mb-6">
          <SearchInput onSearch={(query) => router.push(`/search?q=${encodeURIComponent(query)}`)} />
        </div>

        {isLoading && <div className="text-center text-gray-500 py-24">불러오는 중...</div>}
        {isError && <div className="text-center text-red-600 py-24">오류가 발생했습니다.</div>}
        {!isLoading && !product && <div className="text-center text-gray-500 py-24">제품을 찾을 수 없습니다.</div>}

        {product && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-gray-200 bg-white/60 backdrop-blur-md p-3 sm:p-4">
              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-gray-100">
                {product.images?.[0] && (
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 768px"
                    className="object-cover"
                  />)
                }
              </div>
              <div className="mt-4">
                <h1 className="text-2xl font-bold text-gray-900">{product.name}</h1>
                <div className="text-gray-600">{product.manufacturer ?? '제조사 정보 없음'}</div>
              </div>
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => (selected ? remove(product.id) : add(product))}
                  disabled={disableAdd}
                  className={`rounded-full px-4 py-2 text-sm font-semibold border ${
                    selected
                      ? 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700'
                      : disableAdd
                      ? 'bg-gray-200 text-gray-500 border-gray-200 cursor-not-allowed'
                      : 'bg-white text-gray-900 border-gray-200 hover:bg-gray-50'
                  }`}
                  aria-pressed={selected}
                >
                  {selected ? '비교 목록에서 제거' : '비교하기에 추가'}
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white/60 backdrop-blur-md p-3 sm:p-4">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">영양 정보</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {METRICS.map((m) => {
                  const val = product.nutrition[m as keyof typeof product.nutrition];
                  const unit = METRIC_UNITS[m as keyof typeof METRIC_UNITS];
                  const label = METRIC_LABELS[m as keyof typeof METRIC_LABELS];
                  const display = val === undefined ? '—' : Number.isInteger(val) ? String(val) : String(Number(val).toFixed(1));
                  return (
                    <div key={m} className="rounded-xl border border-gray-200 bg-white p-3 flex flex-col">
                      <div className="text-xs text-gray-500">{label}</div>
                      <div className="text-base font-semibold text-gray-900">{display}{val === undefined ? '' : unit}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      <CompareBar />
    </div>
  );
}

