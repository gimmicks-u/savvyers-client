"use client";

import Link from 'next/link';
import dynamic from 'next/dynamic';
import SearchInput from '@/components/ui/SearchInput';
import { useCompareStore } from '@/features/products/hooks/useCompareStore';
import CompareBar from '@/features/products/components/CompareBar';
import { useRouter } from 'next/navigation';

// Recharts는 개발 모드(Turbopack)에서 셀렉터 로딩 문제가 있을 수 있어 클라이언트 전용 동적 로딩으로 처리
const RadarNutritionChart = dynamic(
  () => import('@/features/products/components/RadarNutritionChart'),
  { ssr: false }
);

export default function ComparePage() {
  const router = useRouter();
  const { items } = useCompareStore();

  return (
    <div className="min-h-screen pt-28 pb-28 px-4">
      <div className="mx-auto w-full max-w-4xl">
        <div className="mb-6">
          <SearchInput onSearch={(query) => router.push(`/search?q=${encodeURIComponent(query)}`)} />
        </div>

        {items.length === 0 ? (
          <div className="text-center text-gray-500 py-24">
            비교할 제품이 없습니다. <Link href="/search" className="underline">검색하러 가기</Link>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="rounded-2xl border border-gray-200 bg-white/60 backdrop-blur-md p-3 sm:p-4">
              <h1 className="text-lg font-semibold text-gray-900 mb-3">영양 밸런스 (레이더 차트)</h1>
              <RadarNutritionChart products={items.slice(0, 4)} />
            </div>
          </div>
        )}
      </div>

      <CompareBar />
    </div>
  );
}

