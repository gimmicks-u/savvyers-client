'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useComparisonStore } from '@/store/comparisonStore';
import dynamic from 'next/dynamic';
import ComparisonTable from '@/components/ComparisonTable';
import { ArrowLeft, Share2, Download, Link2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from '@/hooks/use-toast';
import { useComparisonHydration } from '@/hooks/use-comparison';

// 동적 임포트로 차트 컴포넌트 로드 (SSR 비활성화)
const NutritionRadarChart = dynamic(
  () => import('@/components/charts/NutritionRadarChart'),
  { 
    ssr: false,
    loading: () => (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="w-8 h-8 border-3 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
          <p className="text-sm text-gray-500">차트 로딩 중...</p>
        </div>
      </div>
    )
  }
);

const NutrientBarChartGroup = dynamic(
  () => import('@/components/charts/NutrientBarChart').then(mod => ({ default: mod.NutrientBarChartGroup })),
  { 
    ssr: false,
    loading: () => (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="w-8 h-8 border-3 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
          <p className="text-sm text-gray-500">차트 로딩 중...</p>
        </div>
      </div>
    )
  }
);

export default function ComparePage() {
  const router = useRouter();
  const { selectedFoods, clearAll } = useComparisonStore();
  const [isClient, setIsClient] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  
  // Store hydration
  useComparisonHydration();

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    // 비교할 제품이 없으면 검색 페이지로 리다이렉트
    if (isClient && selectedFoods.length < 2) {
      toast({
        title: '비교할 제품을 선택해주세요',
        description: '최소 2개 이상의 제품을 선택해야 합니다',
        variant: 'destructive',
      });
      router.push('/search');
    }
  }, [isClient, selectedFoods.length, router]);

  // 공유 기능 구현
  const handleShare = async (type: 'download' | 'copy' | 'kakao') => {
    setIsSharing(true);
    
    try {
      const element = document.getElementById('comparison-content');
      if (!element) return;

      if (type === 'download') {
        // 동적으로 html2canvas 임포트
        const html2canvas = (await import('html2canvas')).default;
        const canvas = await html2canvas(element, {
          scale: 2,
          backgroundColor: '#ffffff',
        });
        
        const link = document.createElement('a');
        link.download = `nutrition-comparison-${Date.now()}.png`;
        link.href = canvas.toDataURL();
        link.click();
        
        toast({
          title: '이미지가 저장되었습니다',
          description: '다운로드 폴더를 확인해주세요',
        });
      } else if (type === 'copy') {
        // 링크 복사
        const url = window.location.href;
        await navigator.clipboard.writeText(url);
        
        toast({
          title: '링크가 복사되었습니다',
          description: '원하는 곳에 붙여넣기 하세요',
        });
      } else if (type === 'kakao') {
        // 카카오톡 공유 (실제 구현시 Kakao SDK 필요)
        toast({
          title: '카카오톡 공유',
          description: '카카오톡 공유 기능은 준비 중입니다',
        });
      }
    } catch (error) {
      toast({
        title: '공유 실패',
        description: '다시 시도해주세요',
        variant: 'destructive',
      });
    } finally {
      setIsSharing(false);
    }
  };

  // SSR 방지
  if (!isClient) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-500">비교 데이터 로딩 중...</p>
        </div>
      </div>
    );
  }

  if (selectedFoods.length < 2) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 네비게이션과 겹치지 않도록 상단 공간 확보 */}
      <div className="h-[calc(theme(spacing.4)+theme(spacing.12))] sm:h-[calc(theme(spacing.4)+theme(spacing.14))]" aria-hidden="true" />

      {/* 헤더 */}
      <div className="sticky top-[calc(theme(spacing.4)+theme(spacing.12))] sm:top-[calc(theme(spacing.4)+theme(spacing.14))] z-40 bg-transparent">
        <div className="w-full max-w-4xl mx-auto px-4 py-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => router.back()}
                className="shrink-0 flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-gray-200 bg-white/40 backdrop-blur-md shadow-[4px_4px_12px_rgba(0,0,0,0.15)] text-gray-700 hover:bg-white/50 transition-all"
              >
                <ArrowLeft className="w-5 h-5" />
                <span className="font-medium">돌아가기</span>
              </button>
              
              <div className="h-5 w-px bg-gray-300" />
              
              <h1 className="text-xl font-bold text-gray-900">
                영양성분 비교
                <span className="ml-2 text-base font-normal text-gray-500">
                  ({selectedFoods.length}개 제품)
                </span>
              </h1>
            </div>
            
            {/* 공유 버튼들 */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleShare('download')}
                disabled={isSharing}
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">이미지 저장</span>
              </button>
              
              <button
                onClick={() => handleShare('copy')}
                disabled={isSharing}
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
              >
                <Link2 className="w-4 h-4" />
                <span className="hidden sm:inline">링크 복사</span>
              </button>
              
              <button
                onClick={() => handleShare('kakao')}
                disabled={isSharing}
                className="flex items-center gap-1.5 px-4 py-2 bg-yellow-400 text-gray-900 text-sm font-medium rounded-full hover:bg-yellow-500 transition-colors"
              >
                <Share2 className="w-4 h-4" />
                <span>공유하기</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 비교 컨텐츠 */}
      <div id="comparison-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          {/* 레이더 차트 섹션 */}
          <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              영양 밸런스 비교
            </h2>
            <p className="text-sm text-gray-600 mb-6">
              각 제품의 영양 성분을 한눈에 비교해보세요. 
              면적이 넓을수록 해당 영양소 함량이 높습니다.
            </p>
            <NutritionRadarChart foods={selectedFoods} />
          </section>

          {/* 바 차트 섹션 */}
          <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              영양소별 상세 비교
            </h2>
            <p className="text-sm text-gray-600 mb-6">
              각 영양소별로 제품을 비교해보세요.
            </p>
            <NutrientBarChartGroup foods={selectedFoods} />
          </section>

          {/* 상세 정보 테이블 섹션 */}
          <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              상세 정보
            </h2>
            <p className="text-sm text-gray-600 mb-6">
              제품별 영양 정보와 구매 링크를 확인하세요.
            </p>
            <ComparisonTable foods={selectedFoods} />
          </section>

          {/* 액션 버튼 */}
          <div className="flex justify-center gap-4 py-8">
            <button
              onClick={() => {
                clearAll();
                router.push('/search');
              }}
              className="px-6 py-3 bg-gray-100 text-gray-700 font-medium rounded-full hover:bg-gray-200 transition-colors"
            >
              새로운 비교 시작
            </button>
            
            <button
              onClick={() => router.push('/search')}
              className="px-6 py-3 bg-blue-500 text-white font-medium rounded-full hover:bg-blue-600 transition-colors"
            >
              계속 검색하기
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
