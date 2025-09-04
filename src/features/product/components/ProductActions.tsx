'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useComparisonStore } from '@/features/compare/hooks/useComparisonStore';
import type { Product } from '@/features/product/lib/mockData';
import { Check, Plus, ShoppingCart, ExternalLink } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ProductActionsProps {
  product: Product;
}

export default function ProductActions({ product }: ProductActionsProps) {
  const { 
    addProduct, 
    removeProduct, 
    isProductSelected, 
    canAddMore,
    getSelectedCount 
  } = useComparisonStore();
  const { toast } = useToast();
  
  const isSelected = isProductSelected(product.id);
  const canAdd = canAddMore();
  const selectedCount = getSelectedCount();

  const handleCompareToggle = () => {
    if (isSelected) {
      removeProduct(product.id);
      toast({
        title: "비교에서 제거됨",
        description: `${product.name}이(가) 비교 목록에서 제거되었습니다.`,
      });
    } else if (canAdd) {
      addProduct(product);
      toast({
        title: "비교에 추가됨",
        description: `${product.name}이(가) 비교 목록에 추가되었습니다. (${selectedCount + 1}/4)`,
      });
    } else {
      toast({
        title: "비교 목록이 가득참",
        description: "최대 4개 제품까지 비교할 수 있습니다.",
        variant: "destructive",
      });
    }
  };

  const handlePurchase = () => {
    if (product.purchaseUrl) {
      window.open(product.purchaseUrl, '_blank', 'noopener,noreferrer');
    } else {
      toast({
        title: "구매 링크 준비 중",
        description: "곧 구매 링크를 제공할 예정입니다.",
      });
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-[4px_4px_12px_rgba(0,0,0,0.15)] p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Compare Button */}
        <Button
          onClick={handleCompareToggle}
          variant={isSelected ? "default" : "secondary"}
          className={`flex-1 h-12 text-lg font-medium transition-all ${
            isSelected 
              ? 'bg-blue-600 hover:bg-blue-700 text-white' 
              : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
          }`}
          disabled={!canAdd && !isSelected}
        >
          {isSelected ? (
            <>
              <Check className="w-5 h-5 mr-2" />
              비교 목록에서 제거
            </>
          ) : (
            <>
              <Plus className="w-5 h-5 mr-2" />
              비교하기 {selectedCount > 0 && `(${selectedCount}/4)`}
            </>
          )}
        </Button>

        {/* Purchase Button */}
        <Button
          onClick={handlePurchase}
          className="flex-1 h-12 text-lg font-medium bg-green-600 hover:bg-green-700 text-white"
        >
          <ShoppingCart className="w-5 h-5 mr-2" />
          구매하기
          {product.price && (
            <span className="ml-2 text-sm opacity-90">
              {product.price.toLocaleString()}원
            </span>
          )}
          <ExternalLink className="w-4 h-4 ml-2 opacity-75" />
        </Button>
      </div>

      {/* Comparison Status */}
      {selectedCount > 0 && (
        <div className="mt-4 p-3 bg-blue-50 rounded-xl border border-blue-200">
          <div className="text-sm text-blue-800">
            📊 현재 <strong>{selectedCount}개</strong> 제품이 비교 목록에 있습니다.
            {selectedCount >= 2 && (
              <span className="ml-2">
                <a href="/compare" className="font-medium underline hover:no-underline">
                  지금 비교하기 →
                </a>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}