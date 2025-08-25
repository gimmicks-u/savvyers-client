'use client';

import { useCompareStore } from '../store/compareStore';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { X, ChevronUp, ChevronDown, Trash2, BarChart3 } from 'lucide-react';
import Image from 'next/image';
import { MAX_COMPARE_PRODUCTS } from '@/constants';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';

export function CompareBar() {
  const router = useRouter();
  const products = useCompareStore((state) => state.products);
  const isOpen = useCompareStore((state) => state.isOpen);
  const removeProduct = useCompareStore((state) => state.removeProduct);
  const clearAll = useCompareStore((state) => state.clearAll);
  const toggleOpen = useCompareStore((state) => state.toggleOpen);
  const setOpen = useCompareStore((state) => state.setOpen);

  if (products.length === 0) {
    return null;
  }

  const handleCompare = () => {
    const productIds = products.map(p => p.id).join(',');
    router.push(`/compare?products=${productIds}`);
  };

  return (
    <>
      {/* 모바일 뷰 - 플로팅 버튼 */}
      <div className="fixed bottom-4 right-4 z-40 md:hidden">
        <Button
          onClick={() => setOpen(true)}
          size="lg"
          className="rounded-full shadow-lg"
        >
          <BarChart3 className="mr-2 h-5 w-5" />
          비교 ({products.length})
        </Button>
      </div>

      {/* 데스크톱 뷰 - 하단 바 */}
      <div className={cn(
        "fixed bottom-0 left-0 right-0 z-40 transform transition-transform duration-300 md:block hidden",
        isOpen ? "translate-y-0" : "translate-y-full"
      )}>
        <div className="bg-background border-t shadow-lg">
          {/* 토글 버튼 */}
          <button
            onClick={toggleOpen}
            className="absolute -top-10 left-1/2 -translate-x-1/2 bg-background border border-b-0 rounded-t-lg px-4 py-2 hover:bg-accent transition-colors"
          >
            {isOpen ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <div className="flex items-center gap-2">
                <ChevronUp className="h-4 w-4" />
                <span className="text-sm">비교 ({products.length}/{MAX_COMPARE_PRODUCTS})</span>
              </div>
            )}
          </button>

          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between gap-4">
              {/* 제품 목록 */}
              <div className="flex-1 overflow-x-auto">
                <div className="flex gap-3">
                  {products.map((product) => (
                    <div
                      key={product.id}
                      className="relative flex-shrink-0 group"
                    >
                      <div className="flex items-center gap-2 bg-secondary rounded-lg p-2 pr-3">
                        <div className="relative w-16 h-16 rounded overflow-hidden">
                          <Image
                            src={product.imageUrl}
                            alt={product.name}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>
                        <div className="max-w-[150px]">
                          <p className="text-sm font-medium line-clamp-1">
                            {product.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {product.brand}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => removeProduct(product.id)}
                        className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                  
                  {/* 빈 슬롯 표시 */}
                  {Array.from({ length: MAX_COMPARE_PRODUCTS - products.length }).map((_, index) => (
                    <div
                      key={`empty-${index}`}
                      className="flex-shrink-0 w-[200px] h-20 border-2 border-dashed border-muted-foreground/30 rounded-lg flex items-center justify-center"
                    >
                      <span className="text-xs text-muted-foreground">
                        제품 추가
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 액션 버튼들 */}
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="whitespace-nowrap">
                  {products.length}/{MAX_COMPARE_PRODUCTS}
                </Badge>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearAll}
                  className="whitespace-nowrap"
                >
                  <Trash2 className="h-4 w-4 mr-1" />
                  전체 삭제
                </Button>
                
                <Button
                  onClick={handleCompare}
                  disabled={products.length < 2}
                  className="whitespace-nowrap"
                >
                  <BarChart3 className="h-4 w-4 mr-1" />
                  비교하기
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 모바일 전체 화면 오버레이 */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-background md:hidden">
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="text-lg font-semibold">
                비교 목록 ({products.length}/{MAX_COMPARE_PRODUCTS})
              </h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setOpen(false)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              <div className="space-y-3">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-3 bg-secondary rounded-lg p-3"
                  >
                    <div className="relative w-20 h-20 rounded overflow-hidden flex-shrink-0">
                      <Image
                        src={product.imageUrl}
                        alt={product.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium line-clamp-2">{product.name}</p>
                      <p className="text-sm text-muted-foreground">{product.brand}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeProduct(product.id)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 border-t space-y-2">
              <Button
                onClick={handleCompare}
                disabled={products.length < 2}
                className="w-full"
                size="lg"
              >
                <BarChart3 className="h-5 w-5 mr-2" />
                비교하기
              </Button>
              <Button
                variant="outline"
                onClick={clearAll}
                className="w-full"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                전체 삭제
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
