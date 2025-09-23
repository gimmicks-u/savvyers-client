'use client';

import {
  useComparisonStore,
  MAX_COMPARISON_ITEMS,
} from '@/store/comparisonStore';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { toast } from '@/hooks/use-toast';
import { useEffect, useState } from 'react';

export default function ComparisonBar() {
  const router = useRouter();
  const {
    selectedFoods,
    removeFood,
    clearAll,
    getCount,
    isDrawerOpen,
    toggleDrawer,
  } = useComparisonStore();
  const [isClient, setIsClient] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isClient) {
      setCount(getCount());
    }
  }, [isClient, getCount, selectedFoods]);

  const handleCompare = () => {
    if (count < 2) {
      toast({
        title: '최소 2개 이상 선택해주세요',
        description: '비교하려면 2개 이상의 제품을 선택해야 합니다',
        variant: 'destructive',
      });
      return;
    }
    router.push('/compare');
  };

  const handleClearAll = () => {
    clearAll();
    toast({
      title: '비교 목록이 초기화되었습니다',
    });
  };

  // 클라이언트 사이드가 아니면 렌더링하지 않음
  if (!isClient) return null;

  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-0 left-0 right-0 z-50"
        >
          {/* 토글 버튼 - 네비게이션 바와 동일한 디자인 */}
          <div className="flex justify-center pb-2">
            <button
              onClick={toggleDrawer}
              className="flex items-center gap-2 px-6 py-2.5 rounded-full border border-gray-200 bg-white/40 backdrop-blur-md shadow-[4px_4px_12px_rgba(0,0,0,0.15)] hover:bg-white/60 transition-colors"
            >
              <span className="text-sm font-bold text-gray-900 tracking-tight">
                비교 제품 {count}개
              </span>
              {isDrawerOpen ? (
                <ChevronDown className="w-4 h-4 text-gray-600" />
              ) : (
                <ChevronUp className="w-4 h-4 text-gray-600" />
              )}
            </button>
          </div>

          {/* 메인 드로어 */}
          <div className="bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-[0_-4px_24px_rgba(0,0,0,0.1)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* 메인 드로어 컨텐츠 */}
              <AnimatePresence>
                {isDrawerOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="py-4">
                      <div className="flex items-center justify-between gap-4">
                        {/* 왼쪽: 선택된 제품 목록 */}
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-gray-600 whitespace-nowrap">
                              비교 제품
                            </span>
                            <span className="inline-flex items-center justify-center w-6 h-6 text-xs font-bold text-white bg-blue-500 rounded-full">
                              {count}
                            </span>
                          </div>

                          {/* 선택된 제품 썸네일 */}
                          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide py-2">
                            {selectedFoods.map((food, index) => (
                              <motion.div
                                key={food.id}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ delay: index * 0.05 }}
                                className="relative flex-shrink-0 group"
                              >
                                <div className="relative w-16 h-16 sm:w-20 sm:h-20 bg-gray-50 rounded-lg overflow-hidden border border-gray-200 group-hover:border-gray-300 transition-colors">
                                  {food.image ? (
                                    <Image
                                      src={food.image}
                                      alt={food.name}
                                      fill
                                      className="object-contain p-2"
                                      sizes="80px"
                                    />
                                  ) : (
                                    <div className="absolute inset-0 flex items-center justify-center p-2">
                                      <span className="text-[9px] sm:text-[10px] text-gray-600 font-medium text-center leading-tight line-clamp-3">
                                        {food.name}
                                      </span>
                                    </div>
                                  )}
                                </div>

                                {/* 제거 버튼 - 컴포넌트 외부에 배치 */}
                                <button
                                  onClick={() => removeFood(food.id)}
                                  className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 shadow-md z-10"
                                  aria-label={`${food.name} 제거`}
                                >
                                  <X className="w-3 h-3 text-white" />
                                </button>

                                {/* 제품명 툴팁 (호버 시) */}
                                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                                  {food.name}
                                </div>
                              </motion.div>
                            ))}

                            {/* 빈 슬롯 표시 */}
                            {Array.from({
                              length: MAX_COMPARISON_ITEMS - count,
                            }).map((_, index) => (
                              <div
                                key={`empty-${index}`}
                                className="flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center"
                              >
                                <span className="text-2xl text-gray-400">
                                  +
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* 오른쪽: 액션 버튼들 */}
                        <div className="flex items-center gap-2">
                          {/* 전체 삭제 버튼 */}
                          <button
                            onClick={handleClearAll}
                            className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-gray-600 hover:text-red-600 transition-colors"
                            aria-label="전체 삭제"
                          >
                            <Trash2 className="w-4 h-4" />
                            <span className="hidden sm:inline">전체 삭제</span>
                          </button>

                          {/* 비교하기 버튼 */}
                          <button
                            onClick={handleCompare}
                            disabled={count < 2}
                            className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 rounded-full font-medium transition-all duration-200 ${
                              count >= 2
                                ? 'bg-blue-500 text-white hover:bg-blue-600 shadow-lg hover:shadow-xl'
                                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                            }`}
                          >
                            <span>비교하기</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
