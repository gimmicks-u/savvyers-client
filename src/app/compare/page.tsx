'use client';

import { useComparisonStore } from '@/features/compare/hooks/useComparisonStore';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import SearchInput from '@/components/ui/SearchInput';
import NutritionRadarChart from '@/components/charts/RadarChart';
import NutritionBarChart from '@/components/charts/BarChart';
import ComparisonTable from '@/components/comparison/ComparisonTable';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Share2 } from 'lucide-react';

const productColors = [
  '#3b82f6', // Blue
  '#10b981', // Green  
  '#f59e0b', // Orange
  '#8b5cf6', // Purple
];

export default function ComparePage() {
  const { selectedProducts, getSelectedCount } = useComparisonStore();
  const router = useRouter();
  const count = getSelectedCount();

  useEffect(() => {
    // Redirect if no products to compare
    if (count === 0) {
      router.push('/');
      return;
    }
  }, [count, router]);

  // Don't render until we have products
  if (count === 0) {
    return null;
  }

  // Prepare radar chart data
  const radarData = selectedProducts.map((product, index) => ({
    id: product.id,
    name: product.name,
    color: productColors[index % productColors.length],
    nutrition: product.nutrition
  }));

  const handleSearch = (query: string) => {
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: '가공식품 영양성분 비교 결과',
          text: `${selectedProducts.map(p => p.name).join(', ')}의 영양성분 비교`,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Share failed:', err);
      }
    } else {
      // Fallback: copy URL to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('링크가 클립보드에 복사되었습니다!');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Persistent Search */}
      <div className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <SearchInput
            onSearch={handleSearch}
            placeholder="다른 가공식품을 검색해보세요"
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        {/* Page Header */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-[4px_4px_12px_rgba(0,0,0,0.15)] p-6">
          <div className="flex items-center justify-between mb-4">
            <Button
              onClick={() => router.back()}
              variant="outline"
              className="text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              돌아가기
            </Button>
            
            <Button
              onClick={handleShare}
              variant="outline"
              className="text-gray-600 hover:text-gray-900"
            >
              <Share2 className="w-4 h-4 mr-2" />
              공유하기
            </Button>
          </div>
          
          <div className="text-center space-y-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
              영양성분 비교 결과
            </h1>
            <p className="text-gray-600">
              선택하신 {count}개 제품의 영양성분을 종합적으로 비교해보세요
            </p>
          </div>
        </div>

        {/* Multi-Product Radar Chart */}
        <NutritionRadarChart 
          products={radarData}
          height={450}
        />

        {/* Bar Chart Comparisons */}
        <NutritionBarChart products={selectedProducts} />

        {/* Detailed Comparison Table */}
        <ComparisonTable products={selectedProducts} />
      </div>
    </div>
  );
}