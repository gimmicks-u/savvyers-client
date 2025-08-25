'use client';

import { Product } from '@/types';
import { NUTRITION_LABELS, NutritionKey, CATEGORY_LABELS } from '@/constants';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface ComparisonTableProps {
  products: Product[];
  className?: string;
}

export function ComparisonTable({ products, className = '' }: ComparisonTableProps) {
  // 영양성분별 최고/최저값 찾기
  const findBestWorst = (nutritionKey: NutritionKey) => {
    const values = products.map(p => p.nutritionInfo[nutritionKey]);
    const max = Math.max(...values);
    const min = Math.min(...values);
    return { max, min };
  };

  // 값에 따른 하이라이트 클래스 결정
  const getHighlightClass = (value: number, nutritionKey: NutritionKey) => {
    const { max, min } = findBestWorst(nutritionKey);
    
    // 나트륨, 콜레스테롤, 당류는 낮을수록 좋음
    const lowerIsBetter = ['sodium', 'cholesterol', 'sugar'].includes(nutritionKey);
    
    if (value === max && !lowerIsBetter) return 'text-green-600 font-semibold';
    if (value === min && lowerIsBetter) return 'text-green-600 font-semibold';
    if (value === max && lowerIsBetter) return 'text-red-600 font-semibold';
    if (value === min && !lowerIsBetter) return 'text-red-600 font-semibold';
    
    return '';
  };

  const handlePurchase = (product: Product) => {
    window.open(product.shopUrl, '_blank');
  };

  return (
    <div className={`overflow-x-auto ${className}`}>
      <div className="mb-4">
        <h3 className="text-lg font-semibold">상세 정보 비교</h3>
        <p className="text-sm text-muted-foreground">
          제품별 상세 정보 및 영양성분 비교표
        </p>
      </div>

      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="text-left p-4 border-b font-medium">항목</th>
            {products.map((product) => (
              <th key={product.id} className="p-4 border-b">
                <div className="text-center">
                  <div className="relative w-24 h-24 mx-auto mb-2 rounded overflow-hidden">
                    <Image
                      src={product.imageUrl}
                      alt={product.name}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                  <h4 className="font-semibold text-sm line-clamp-2">{product.name}</h4>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {/* 기본 정보 */}
          <tr className="border-b">
            <td className="p-4 font-medium">브랜드</td>
            {products.map((product) => (
              <td key={product.id} className="p-4 text-center">
                {product.brand}
              </td>
            ))}
          </tr>
          
          <tr className="border-b">
            <td className="p-4 font-medium">카테고리</td>
            {products.map((product) => (
              <td key={product.id} className="p-4 text-center">
                <Badge variant="outline">
                  {CATEGORY_LABELS[product.category]}
                </Badge>
              </td>
            ))}
          </tr>
          
          <tr className="border-b">
            <td className="p-4 font-medium">가격</td>
            {products.map((product) => (
              <td key={product.id} className="p-4 text-center font-semibold">
                {product.price.toLocaleString()}원
              </td>
            ))}
          </tr>
          
          <tr className="border-b">
            <td className="p-4 font-medium">총 용량</td>
            {products.map((product) => (
              <td key={product.id} className="p-4 text-center">
                {product.nutritionInfo.totalSize}g
              </td>
            ))}
          </tr>
          
          <tr className="border-b">
            <td className="p-4 font-medium">1회 제공량</td>
            {products.map((product) => (
              <td key={product.id} className="p-4 text-center">
                {product.nutritionInfo.servingSize}g
              </td>
            ))}
          </tr>

          {/* 영양성분 정보 */}
          <tr className="bg-muted/50">
            <td colSpan={products.length + 1} className="p-2 font-semibold text-sm">
              영양성분 정보 (1회 제공량 기준)
            </td>
          </tr>

          {Object.entries(NUTRITION_LABELS).map(([key, label]) => {
            const nutritionKey = key as NutritionKey;
            return (
              <tr key={key} className="border-b">
                <td className="p-4 font-medium">
                  {label.label} ({label.unit})
                </td>
                {products.map((product) => {
                  const value = product.nutritionInfo[nutritionKey];
                  return (
                    <td
                      key={product.id}
                      className={cn(
                        "p-4 text-center",
                        getHighlightClass(value, nutritionKey)
                      )}
                    >
                      {value}{label.unit}
                    </td>
                  );
                })}
              </tr>
            );
          })}

          {/* 태그 */}
          <tr className="border-b">
            <td className="p-4 font-medium">태그</td>
            {products.map((product) => (
              <td key={product.id} className="p-4">
                <div className="flex flex-wrap gap-1 justify-center">
                  {product.tags?.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </td>
            ))}
          </tr>

          {/* 구매 버튼 */}
          <tr>
            <td className="p-4 font-medium">구매하기</td>
            {products.map((product) => (
              <td key={product.id} className="p-4 text-center">
                <Button
                  size="sm"
                  onClick={() => handlePurchase(product)}
                  className="w-full max-w-[120px]"
                >
                  <ShoppingCart className="h-4 w-4 mr-1" />
                  구매하기
                </Button>
              </td>
            ))}
          </tr>
        </tbody>
      </table>

      <div className="mt-4 text-sm text-muted-foreground">
        <p>* 녹색: 영양성분별 최적값 (단백질은 높을수록, 나트륨/당류/콜레스테롤은 낮을수록 좋음)</p>
        <p>* 빨간색: 영양성분별 주의값</p>
      </div>
    </div>
  );
}
