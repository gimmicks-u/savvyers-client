'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import SearchInput from '@/components/ui/SearchInput';
import { searchProducts, mockProducts } from '@/features/product/lib/mockData';
import type { Product } from '@/features/product/lib/mockData';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { useComparisonStore } from '@/features/compare/hooks/useComparisonStore';
import { Check, Plus, ShoppingCart, ExternalLink } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQuery = searchParams.get('q') || '';
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const { toast } = useToast();

  const { 
    addProduct, 
    removeProduct, 
    isProductSelected, 
    canAddMore,
    getSelectedCount 
  } = useComparisonStore();

  useEffect(() => {
    if (initialQuery) {
      const results = searchProducts(initialQuery);
      setSearchResults(results);
    } else {
      setSearchResults(mockProducts);
    }
  }, [initialQuery]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    const results = searchProducts(query);
    setSearchResults(results);
    
    // Update URL without page reload
    const newUrl = query.trim() 
      ? `/search?q=${encodeURIComponent(query)}`
      : '/search';
    window.history.pushState({}, '', newUrl);
  };

  const handleCompareToggle = (product: Product) => {
    const isSelected = isProductSelected(product.id);
    
    if (isSelected) {
      removeProduct(product.id);
      toast({
        title: "비교에서 제거됨",
        description: `${product.name}이(가) 비교 목록에서 제거되었습니다.`,
      });
    } else if (canAddMore()) {
      addProduct(product);
      toast({
        title: "비교에 추가됨",
        description: `${product.name}이(가) 비교 목록에 추가되었습니다. (${getSelectedCount() + 1}/4)`,
      });
    } else {
      toast({
        title: "비교 목록이 가득참",
        description: "최대 4개 제품까지 비교할 수 있습니다.",
        variant: "destructive",
      });
    }
  };

  const handlePurchase = (product: Product) => {
    if (product.purchaseUrl) {
      window.open(product.purchaseUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Persistent Search */}
      <div className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <SearchInput
            onSearch={handleSearch}
            placeholder="가공식품을 검색해보세요"
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        {/* Search Results Header */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-[4px_4px_12px_rgba(0,0,0,0.15)] p-6">
          <h1 className="text-xl font-bold text-gray-900 mb-2">
            {searchQuery ? `"${searchQuery}" 검색 결과` : '전체 가공식품'}
          </h1>
          <p className="text-gray-600">
            {searchResults.length}개의 제품을 찾았습니다
          </p>
        </div>

        {/* Product Grid */}
        {searchResults.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {searchResults.map((product) => {
              const isSelected = isProductSelected(product.id);
              const canAdd = canAddMore();
              
              return (
                <div
                  key={product.id}
                  className="bg-white rounded-2xl border border-gray-200 shadow-[4px_4px_12px_rgba(0,0,0,0.15)] overflow-hidden hover:shadow-[4px_4px_16px_rgba(0,0,0,0.2)] transition-shadow"
                >
                  {/* Product Image */}
                  <div 
                    className="relative h-48 bg-gray-50 cursor-pointer"
                    onClick={() => router.push(`/product/${product.id}`)}
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-contain p-6"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="p-6 space-y-4">
                    <div>
                      <div className="inline-flex items-center px-2 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-medium mb-2">
                        {product.brand}
                      </div>
                      <h3 
                        className="font-bold text-gray-900 text-lg cursor-pointer hover:text-blue-600 transition-colors"
                        onClick={() => router.push(`/product/${product.id}`)}
                      >
                        {product.name}
                      </h3>
                      <div className="text-sm text-gray-600 mt-1">
                        {product.category} • {product.weight}g
                      </div>
                      {product.price && (
                        <div className="text-lg font-bold text-gray-900 mt-2">
                          {product.price.toLocaleString()}원
                        </div>
                      )}
                    </div>

                    {/* Key Nutrition Highlights */}
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="bg-blue-50 rounded-lg p-2 text-center">
                        <div className="text-blue-600 font-semibold">
                          {product.nutrition.calories}kcal
                        </div>
                        <div className="text-blue-700 text-xs">칼로리</div>
                      </div>
                      <div className="bg-green-50 rounded-lg p-2 text-center">
                        <div className="text-green-600 font-semibold">
                          {product.nutrition.protein}g
                        </div>
                        <div className="text-green-700 text-xs">단백질</div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      <Button
                        onClick={() => handleCompareToggle(product)}
                        variant={isSelected ? "default" : "secondary"}
                        size="sm"
                        className={`flex-1 ${
                          isSelected 
                            ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                            : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                        }`}
                        disabled={!canAdd && !isSelected}
                      >
                        {isSelected ? (
                          <>
                            <Check className="w-4 h-4 mr-1" />
                            선택됨
                          </>
                        ) : (
                          <>
                            <Plus className="w-4 h-4 mr-1" />
                            비교하기
                          </>
                        )}
                      </Button>

                      <Button
                        onClick={() => handlePurchase(product)}
                        size="sm"
                        className="bg-green-600 hover:bg-green-700 text-white"
                      >
                        <ShoppingCart className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-200 shadow-[4px_4px_12px_rgba(0,0,0,0.15)] p-12 text-center">
            <div className="text-gray-500 text-lg mb-2">검색 결과가 없습니다</div>
            <p className="text-gray-400">다른 검색어를 시도해보세요</p>
          </div>
        )}
      </div>
    </div>
  );
}