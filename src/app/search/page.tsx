'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useState, Suspense } from 'react';
import { Food } from '@/types/food';
import FoodCard from '@/components/FoodCard';
import ComparisonBar from '@/components/ComparisonBar';
import SearchInput from '@/components/ui/SearchInput';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { useComparisonHydration } from '@/hooks/use-comparison';
import { useSearchProducts } from '@/features/products/hooks';
import { Button } from '@/components/ui/button';

function SearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.get('q') || '';
  const pageParam = Number(searchParams.get('page') || '1') || 1;
  const PAGE_SIZE = 24;

  const [searchQuery, setSearchQuery] = useState(query);

  const { data, isPending } = useSearchProducts(
    { keyword: searchQuery, page: Math.max(0, pageParam - 1), size: PAGE_SIZE },
    Boolean(searchQuery),
  );
  const searchResults: Food[] = data?.items ?? [];
  const totalCount = data?.total ?? 0;
  const totalPages =
    data?.totalPages ??
    (totalCount && PAGE_SIZE ? Math.ceil(totalCount / PAGE_SIZE) : 0);
  const currentPage = data ? data.page + 1 : pageParam;

  // Store hydration
  useComparisonHydration();

  useEffect(() => {
    // URL의 쿼리 파라미터 변화에 따른 내부 상태 동기화
    setSearchQuery(query);
  }, [query]);

  useEffect(() => {
    // 페이지 변경 시 상단으로 스크롤 (모바일 체감 개선)
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pageParam]);

  const handleSearch = (newQuery: string) => {
    setSearchQuery(newQuery);
    // 새 검색 시 1페이지로 이동. size 유지
    router.push(`/search?q=${encodeURIComponent(newQuery)}&page=1`);
  };

  const goToPage = (nextPage: number) => {
    const safePage = Math.max(1, Math.min(nextPage, Math.max(1, totalPages)));
    router.push(
      `/search?q=${encodeURIComponent(searchQuery)}&page=${safePage}`,
    );
  };

  const handlePrev = () => goToPage(currentPage - 1);
  const handleNext = () => goToPage(currentPage + 1);

  const handleFoodClick = (food: Food) => {
    // 개별 제품 상세 페이지로 이동 (추후 구현)
    router.push(`/product/${food.id}`);
  };

  return (
    <>
      {/* 네비게이션이 fixed(top-4)로 떠 있기 때문에, 페이지 상단에 여유 공간을 둬서 콘텐츠가 가려지지 않도록 처리 */}
      <div
        className="h-[calc(theme(spacing.4)+theme(spacing.12))] sm:h-[calc(theme(spacing.4)+theme(spacing.14))]"
        aria-hidden="true"
      />

      {/* 상단 검색 영역 - 네비게이션 높이만큼 offset을 주어 겹침 방지 */}
      <div className="sticky top-[calc(theme(spacing.4)+theme(spacing.12))] sm:top-[calc(theme(spacing.4)+theme(spacing.14))] z-40 bg-transparent">
        <div className="w-full max-w-4xl mx-auto px-4 py-2">
          {/* 검색 입력 */}
          <SearchInput
            placeholder="가공식품을 검색해보세요"
            onSearch={handleSearch}
            className="w-full"
            variant="translucent"
            fullWidth
            initialValue={query}
          />
        </div>
      </div>

      {/* 검색 결과 영역 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 검색 결과 헤더 */}
        <div className="mb-6">
          {searchQuery && (
            <h1 className="text-2xl font-bold text-gray-900">
              "{searchQuery}" 검색 결과
              <span className="ml-2 text-lg font-normal text-gray-500">
                ({totalCount}개)
              </span>
            </h1>
          )}
        </div>

        {/* 검색 결과 그리드 - 3열 레이아웃 */}
        {isPending ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="bg-gray-100 rounded-xl h-32 animate-pulse"
              />
            ))}
          </div>
        ) : searchResults.length > 0 ? (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.05,
                },
              },
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
          >
            {searchResults.map((food) => (
              <motion.div
                key={food.id}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                <FoodCard food={food} onClick={() => handleFoodClick(food)} />
              </motion.div>
            ))}
          </motion.div>
        ) : searchQuery ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Search className="w-16 h-16 text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              검색 결과가 없습니다
            </h3>
            <p className="text-gray-500 text-center max-w-md">
              다른 검색어로 시도해보시거나
              <br />
              카테고리를 변경해보세요
            </p>
          </div>
        ) : null}

        {/* 페이지네이션 */}
        {searchQuery && totalPages > 0 && (
          <div className="mt-8">
            <div className="flex items-center justify-end gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handlePrev}
                disabled={currentPage <= 1}
                aria-label="이전 페이지"
              >
                이전
              </Button>
              <div className="flex items-center gap-1">
                {(() => {
                  const windowSize = 5;
                  const half = Math.floor(windowSize / 2);
                  const start = Math.max(
                    1,
                    Math.min(
                      currentPage - half,
                      Math.max(1, totalPages - windowSize + 1),
                    ),
                  );
                  const end = Math.min(totalPages, start + windowSize - 1);
                  const pages = Array.from(
                    { length: end - start + 1 },
                    (_, i) => start + i,
                  );
                  return pages.map((pageNum) => {
                    const isActive = pageNum === currentPage;
                    return (
                      <Button
                        key={pageNum}
                        variant={isActive ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => goToPage(pageNum)}
                        aria-current={isActive ? 'page' : undefined}
                        aria-label={`${pageNum} 페이지로 이동`}
                      >
                        {pageNum}
                      </Button>
                    );
                  });
                })()}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleNext}
                disabled={currentPage >= totalPages}
                aria-label="다음 페이지"
              >
                다음
              </Button>
            </div>
            <p className="mt-2 text-sm text-gray-500 text-right">
              총 {totalCount.toLocaleString()}개 · {currentPage}/{totalPages}{' '}
              페이지
            </p>
          </div>
        )}

        {/* 하단 여백 (ComparisonBar를 위한 공간) */}
        <div className="h-24" />
      </div>

      {/* 비교 바 */}
      <ComparisonBar />
    </>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-500">검색 중...</p>
          </div>
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  );
}
