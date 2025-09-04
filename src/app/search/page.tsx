"use client";

import { Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import SearchInput from '@/components/ui/SearchInput';
import { useProductSearch } from '@/features/products/hooks/useProductSearch';
import ProductGrid from '@/features/products/components/ProductGrid';
import CompareBar from '@/features/products/components/CompareBar';

export default function SearchPage() {
  return (
    <div className="min-h-screen pt-28 pb-28 px-4">
      <div className="mx-auto w-full max-w-4xl">
        <Suspense fallback={<div className="text-center text-gray-500 py-24">불러오는 중...</div>}>
          <SearchPageInner />
        </Suspense>
      </div>
      <CompareBar />
    </div>
  );
}

function SearchPageInner() {
  const params = useSearchParams();
  const router = useRouter();
  const q = (params.get('q') || '').trim();

  const { data, isLoading, isError } = useProductSearch(q, 1, 30);

  return (
    <>
      <div className="mb-6">
        <SearchInput
          placeholder="가공식품을 검색해보세요"
          defaultValue={q}
          onSearch={(query) => router.push(`/search?q=${encodeURIComponent(query)}`)}
        />
      </div>

      {!q && (
        <div className="text-center text-gray-500 py-24">검색어를 입력해 주세요.</div>
      )}

      {q && isLoading && (
        <div className="text-center text-gray-500 py-24">불러오는 중...</div>
      )}

      {q && isError && (
        <div className="text-center text-red-600 py-24">검색 중 오류가 발생했습니다.</div>
      )}

      {q && data && <ProductGrid products={data.items} />}
    </>
  );
}

