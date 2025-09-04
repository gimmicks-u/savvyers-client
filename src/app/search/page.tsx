'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useState, Suspense } from 'react';
import { searchFoods, getCategories } from '@/data/mockFoods';
import { Food } from '@/types/food';
import FoodCard from '@/components/FoodCard';
import ComparisonBar from '@/components/ComparisonBar';
import SearchInput from '@/components/ui/SearchInput';
import { motion } from 'framer-motion';
import { Filter, Search } from 'lucide-react';
import { useComparisonHydration } from '@/hooks/use-comparison';

function SearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.get('q') || '';
  
  const [searchResults, setSearchResults] = useState<Food[]>([]);
  const [searchQuery, setSearchQuery] = useState(query);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  
  const categories = getCategories();
  
  // Store hydration
  useComparisonHydration();

  useEffect(() => {
    // 검색 실행 (실제로는 API 호출)
    setIsLoading(true);
    const timer = setTimeout(() => {
      const results = searchFoods(searchQuery);
      
      // 카테고리 필터 적용
      const filteredResults = selectedCategory
        ? results.filter(food => food.category === selectedCategory)
        : results;
      
      setSearchResults(filteredResults);
      setIsLoading(false);
    }, 300); // 디바운싱

    return () => clearTimeout(timer);
  }, [searchQuery, selectedCategory]);

  const handleSearch = (newQuery: string) => {
    setSearchQuery(newQuery);
    // URL 업데이트
    router.push(`/search?q=${encodeURIComponent(newQuery)}`);
  };

  const handleFoodClick = (food: Food) => {
    // 개별 제품 상세 페이지로 이동 (추후 구현)
    router.push(`/product/${food.id}`);
  };

  return (
    <>
      {/* 상단 검색 영역 */}
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col gap-4">
            {/* 검색 입력 */}
            <SearchInput
              placeholder="가공식품을 검색해보세요"
              onSearch={handleSearch}
              className="max-w-3xl mx-auto"
            />
            
            {/* 카테고리 필터 */}
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
              <Filter className="w-4 h-4 text-gray-500 flex-shrink-0" />
              <button
                onClick={() => setSelectedCategory('')}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === ''
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                전체
              </button>
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                    selectedCategory === category
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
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
                ({searchResults.length}개)
              </span>
            </h1>
          )}
        </div>

        {/* 검색 결과 그리드 */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="bg-gray-100 rounded-xl h-96 animate-pulse"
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
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {searchResults.map((food) => (
              <motion.div
                key={food.id}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                <FoodCard
                  food={food}
                  onClick={() => handleFoodClick(food)}
                />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
            <Search className="w-16 h-16 text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              검색 결과가 없습니다
            </h3>
            <p className="text-gray-500 text-center max-w-md">
              다른 검색어로 시도해보시거나<br />
              카테고리를 변경해보세요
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
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-500">검색 중...</p>
        </div>
      </div>
    }>
      <SearchContent />
    </Suspense>
  );
}
