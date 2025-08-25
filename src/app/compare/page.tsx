'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Product } from '@/types';
import { getProductById } from '@/features/product/api';
import { NutritionRadarChart } from '@/features/compare/components/NutritionRadarChart';
import { NutritionBarChart } from '@/features/compare/components/NutritionBarChart';
import { ComparisonTable } from '@/features/compare/components/ComparisonTable';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';

function ComparePageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);

      try {
        const productIds = searchParams.get('products')?.split(',') || [];
        
        if (productIds.length < 2) {
          setError('비교하려면 최소 2개 이상의 제품이 필요합니다.');
          return;
        }

        if (productIds.length > 4) {
          setError('최대 4개까지 비교할 수 있습니다.');
          return;
        }

        const productPromises = productIds.map(id => getProductById(id));
        const responses = await Promise.all(productPromises);
        const fetchedProducts = responses.map(res => res.data);
        
        setProducts(fetchedProducts);
      } catch (err) {
        setError('제품 정보를 불러오는 중 오류가 발생했습니다.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [searchParams]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">제품 정보를 불러오는 중...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <p className="text-destructive mb-4">{error}</p>
            <Button onClick={() => router.push('/products')}>
              제품 목록으로 돌아가기
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* 헤더 */}
      <div className="mb-8">
        <Button
          variant="ghost"
          onClick={() => router.back()}
          className="mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          뒤로 가기
        </Button>
        
        <h1 className="text-3xl font-bold mb-2">제품 비교</h1>
        <p className="text-muted-foreground">
          선택한 {products.length}개 제품의 영양성분을 비교합니다
        </p>
      </div>

      {/* 비교 콘텐츠 */}
      <Tabs defaultValue="overview" className="space-y-8">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">전체 개요</TabsTrigger>
          <TabsTrigger value="charts">상세 차트</TabsTrigger>
          <TabsTrigger value="table">상세 비교표</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-8">
          {/* 레이더 차트 */}
          <Card className="p-6">
            <NutritionRadarChart products={products} />
          </Card>

          {/* 간단한 요약 정보 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {products.map((product) => (
              <Card key={product.id} className="p-4">
                <h3 className="font-semibold text-sm mb-2 line-clamp-2">
                  {product.name}
                </h3>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">칼로리</span>
                    <span className="font-medium">{product.nutritionInfo.calories}kcal</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">단백질</span>
                    <span className="font-medium">{product.nutritionInfo.protein}g</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">가격</span>
                    <span className="font-medium">{product.price.toLocaleString()}원</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="charts" className="space-y-8">
          <Card className="p-6">
            <NutritionBarChart products={products} />
          </Card>
        </TabsContent>

        <TabsContent value="table">
          <Card className="p-6">
            <ComparisonTable products={products} />
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default function ComparePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ComparePageContent />
    </Suspense>
  );
}
