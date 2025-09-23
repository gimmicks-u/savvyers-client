'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Food } from '@/types/food';
import { useComparisonStore } from '@/store/comparisonStore';
import ComparisonBar from '@/components/ComparisonBar';
import SearchInput from '@/components/ui/SearchInput';
import FoodCard from '@/components/FoodCard';
import Image from 'next/image';
import { ArrowLeft, Plus, Check, ExternalLink, Scale } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from '@/hooks/use-toast';
import { useComparisonHydration } from '@/hooks/use-comparison';
import { useProduct } from '@/features/products/hooks';
import { searchProducts } from '@/features/products/api';
import { getCategoryIcon } from '@/lib/categoryIcons';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const productId = params.id as string;

  const [product, setProduct] = useState<Food | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Food[]>([]);
  const { data, isPending, isError } = useProduct(productId);
  const [mounted, setMounted] = useState(false);

  const { addFood, removeFood, isSelected, isFull } = useComparisonStore();
  const [selected, setSelected] = useState(false);

  // Store hydration
  useComparisonHydration();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && product) {
      setSelected(isSelected(product.id));
    }
  }, [mounted, product, isSelected]);

  useEffect(() => {
    if (data) {
      setProduct(data);
      // 관련 제품: 제품명 키워드 기반 간단 추천 (카테고리 서버 정보가 없어 대체)
      const keyword = data.name.split(/\s+/)[0] ?? data.brand;
      searchProducts({ keyword, page: 0, size: 4 })
        .then((res) => {
          const related = res.items.filter((p) => p.id !== data.id).slice(0, 4);
          setRelatedProducts(related);
        })
        .catch(() => {
          setRelatedProducts([]);
        });
    }
  }, [data]);

  const handleCompareClick = () => {
    if (!product) return;

    if (selected) {
      removeFood(product.id);
      toast({
        title: '비교 목록에서 제거되었습니다',
        description: product.name,
      });
    } else {
      if (isFull()) {
        toast({
          title: '비교 목록이 가득 찼습니다',
          description: '최대 4개까지만 비교할 수 있습니다',
          variant: 'destructive',
        });
        return;
      }

      const added = addFood(product);
      if (added) {
        toast({
          title: '비교 목록에 추가되었습니다',
          description: product.name,
        });
      }
    }
  };

  const handlePurchase = () => {
    if (product?.purchaseUrl) {
      window.open(product.purchaseUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleSearch = (query: string) => {
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  if (isPending) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-500">제품 정보 로딩 중...</p>
        </div>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-gray-900 font-semibold mb-2">
            제품을 찾을 수 없습니다
          </p>
          <p className="text-gray-500 mb-4">잠시 후 다시 시도해주세요.</p>
          <button
            onClick={() => router.back()}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors"
          >
            돌아가기
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 네비게이션이 fixed(top-4)로 겹치므로 상단에 여유 공간 확보 */}
      <div
        className="h-[calc(theme(spacing.4)+theme(spacing.12))] sm:h-[calc(theme(spacing.4)+theme(spacing.14))]"
        aria-hidden="true"
      />

      {/* 상단 검색 영역 (항상 표시) - 네비게이션 높이만큼 offset */}
      <div className="sticky top-[calc(theme(spacing.4)+theme(spacing.12))] sm:top-[calc(theme(spacing.4)+theme(spacing.14))] z-40 bg-transparent">
        <div className="w-full max-w-4xl mx-auto px-4 py-2">
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => router.back()}
              className="shrink-0 flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-gray-200 bg-white/40 backdrop-blur-md shadow-[4px_4px_12px_rgba(0,0,0,0.15)] text-gray-700 hover:bg-white/50 transition-all"
              aria-label="돌아가기"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium hidden sm:inline">돌아가기</span>
            </button>

            <SearchInput
              placeholder="다른 제품 검색하기"
              onSearch={handleSearch}
              className="flex-1 max-w-none"
              variant="translucent"
            />
          </div>
        </div>
      </div>

      {/* 제품 상세 정보 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
        >
          {/* 제품 기본 정보 */}
          <div className="p-6 lg:p-8">
            {product.image ? (
              // 이미지가 있는 경우: 기존 2-column 레이아웃 (공간 최적화)
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* 왼쪽: 이미지 */}
                <div className="flex justify-center">
                  <div className="relative w-48 h-48 sm:w-64 sm:h-64 bg-gray-50 rounded-lg overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-contain p-4"
                      sizes="256px"
                    />
                  </div>
                </div>

                {/* 오른쪽: 제품 정보 */}
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm font-medium rounded-full">
                        {product.category}
                      </span>
                      <span className="text-gray-500 text-sm">
                        {product.brand}
                      </span>
                    </div>

                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                      {product.name}
                    </h1>

                    {product.description && (
                      <p className="text-gray-600 mb-4">
                        {product.description}
                      </p>
                    )}

                    {product.price && (
                      <div className="text-3xl font-bold text-blue-600 mb-6">
                        {product.price.toLocaleString()}원
                      </div>
                    )}
                  </div>

                  {/* 액션 버튼들 */}
                  <div className="flex gap-3">
                    <button
                      onClick={handleCompareClick}
                      className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                        selected
                          ? 'bg-blue-500 text-white hover:bg-blue-600'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {selected ? (
                        <>
                          <Check className="w-5 h-5" />
                          <span>비교 목록에 추가됨</span>
                        </>
                      ) : (
                        <>
                          <Scale className="w-5 h-5" />
                          <span>비교하기</span>
                        </>
                      )}
                    </button>

                    {product.purchaseUrl && (
                      <button
                        onClick={handlePurchase}
                        className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-500 text-white rounded-full font-medium hover:bg-blue-600 transition-colors"
                      >
                        <span>구매하기</span>
                        <ExternalLink className="w-5 h-5" />
                      </button>
                    )}
                  </div>

                  {/* 용량 정보 */}
                  <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="text-sm text-gray-500 mb-1">총 용량</p>
                      <p className="font-semibold text-gray-900">
                        {product.nutrition.totalSize}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">1회 제공량</p>
                      <p className="font-semibold text-gray-900">
                        {product.nutrition.servingSize}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              // 이미지가 없는 경우: 단일 컬럼으로 정보 중심 레이아웃
              <div className="space-y-6">
                {/* 상단: 제품 정보 및 카테고리 아이콘 */}
                <div className="flex gap-6">
                  {/* 카테고리 아이콘 */}
                  <div className="shrink-0 w-16 h-16 bg-gray-50 rounded-xl flex items-center justify-center">
                    {(() => {
                      const CategoryIcon = getCategoryIcon(product.category);
                      return <CategoryIcon className="w-8 h-8 text-gray-400" />;
                    })()}
                  </div>

                  {/* 제품 정보 */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm font-medium rounded-full">
                        {product.category}
                      </span>
                      <span className="text-gray-500 text-sm">
                        {product.brand}
                      </span>
                    </div>

                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                      {product.name}
                    </h1>

                    {product.description && (
                      <p className="text-gray-600 mb-4">
                        {product.description}
                      </p>
                    )}

                    {product.price && (
                      <div className="text-3xl font-bold text-blue-600">
                        {product.price.toLocaleString()}원
                      </div>
                    )}
                  </div>
                </div>

                {/* 액션 버튼들 */}
                <div className="flex gap-3">
                  <button
                    onClick={handleCompareClick}
                    className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                      selected
                        ? 'bg-blue-500 text-white hover:bg-blue-600'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {selected ? (
                      <>
                        <Check className="w-5 h-5" />
                        <span>비교 목록에 추가됨</span>
                      </>
                    ) : (
                      <>
                        <Scale className="w-5 h-5" />
                        <span>비교하기</span>
                      </>
                    )}
                  </button>

                  {product.purchaseUrl && (
                    <button
                      onClick={handlePurchase}
                      className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-500 text-white rounded-full font-medium hover:bg-blue-600 transition-colors"
                    >
                      <span>구매하기</span>
                      <ExternalLink className="w-5 h-5" />
                    </button>
                  )}
                </div>

                {/* 용량 정보 */}
                <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">총 용량</p>
                    <p className="font-semibold text-gray-900">
                      {product.nutrition.totalSize}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">1회 제공량</p>
                    <p className="font-semibold text-gray-900">
                      {product.nutrition.servingSize}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 영양성분 정보 */}
          <div className="border-t border-gray-200 p-6 lg:p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              영양성분 정보
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
              {[
                {
                  label: '칼로리',
                  value: product.nutrition.calories,
                  unit: 'kcal',
                  color: 'bg-blue-50 border-blue-200',
                },
                {
                  label: '탄수화물',
                  value: product.nutrition.carbohydrates,
                  unit: 'g',
                  color: 'bg-gray-50 border-gray-200',
                },
                {
                  label: '단백질',
                  value: product.nutrition.protein,
                  unit: 'g',
                  color: 'bg-green-50 border-green-200',
                },
                {
                  label: '지방',
                  value: product.nutrition.fat,
                  unit: 'g',
                  color: 'bg-gray-50 border-gray-200',
                },
                {
                  label: '당류',
                  value: product.nutrition.sugar,
                  unit: 'g',
                  color: 'bg-gray-50 border-gray-200',
                },
                {
                  label: '나트륨',
                  value: product.nutrition.sodium,
                  unit: 'mg',
                  color: 'bg-orange-50 border-orange-200',
                },
                {
                  label: '콜레스테롤',
                  value: product.nutrition.cholesterol,
                  unit: 'mg',
                  color: 'bg-gray-50 border-gray-200',
                },
              ].map((nutrient) => (
                <div
                  key={nutrient.label}
                  className={`p-4 rounded-lg border ${nutrient.color} text-center`}
                >
                  <p className="text-xs text-gray-600 mb-1">{nutrient.label}</p>
                  <p className="text-lg font-bold text-gray-900">
                    {nutrient.value}
                    <span className="text-sm font-normal text-gray-500 ml-1">
                      {nutrient.unit}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* 관련 제품 추천 */}
        {relatedProducts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-12"
          >
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              같은 카테고리 제품
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((food) => (
                <FoodCard
                  key={food.id}
                  food={food}
                  onClick={() => router.push(`/product/${food.id}`)}
                />
              ))}
            </div>
          </motion.div>
        )}

        {/* 하단 여백 (ComparisonBar를 위한 공간) */}
        <div className="h-24" />
      </div>

      {/* 비교 바 */}
      <ComparisonBar />
    </div>
  );
}
