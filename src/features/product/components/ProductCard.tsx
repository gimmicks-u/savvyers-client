'use client';

import { Product } from '@/types';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { NUTRITION_LABELS } from '@/constants';
import { Plus, ShoppingCart } from 'lucide-react';
import Image from 'next/image';
import { useCompareStore } from '@/features/compare/store/compareStore';
import { useToast } from '@/hooks/use-toast';

interface ProductCardProps {
  product: Product;
  onCompareAdd?: (product: Product) => void;
  onPurchase?: (product: Product) => void;
  isInCompareList?: boolean;
  className?: string;
}

export function ProductCard({
  product,
  onCompareAdd,
  onPurchase,
  className = '',
}: ProductCardProps) {
  const { nutritionInfo } = product;
  const compareStore = useCompareStore();
  const { toast } = useToast();
  const isInCompareList = compareStore.hasProduct(product.id);

  const handleCompareAdd = () => {
    if (isInCompareList) {
      toast({
        title: "이미 비교 목록에 있습니다",
        description: product.name,
      });
      return;
    }

    if (!compareStore.canAdd()) {
      toast({
        title: "비교 목록이 가득 찼습니다",
        description: "최대 4개까지 비교할 수 있습니다",
        variant: "destructive",
      });
      return;
    }

    const added = compareStore.addProduct(product);
    if (added) {
      toast({
        title: "비교 목록에 추가되었습니다",
        description: product.name,
      });
      onCompareAdd?.(product);
    }
  };

  // 주요 영양성분 요약
  const mainNutrients = [
    { key: 'calories', value: nutritionInfo.calories },
    { key: 'protein', value: nutritionInfo.protein },
    { key: 'carbohydrates', value: nutritionInfo.carbohydrates },
  ];

  return (
    <Card className={`group overflow-hidden transition-all hover:shadow-lg ${className}`}>
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform group-hover:scale-105"
        />
        {product.tags && product.tags.length > 0 && (
          <div className="absolute top-2 left-2 flex flex-wrap gap-1">
            {product.tags.slice(0, 2).map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>

      <CardContent className="p-4">
        <div className="mb-2">
          <p className="text-sm text-muted-foreground">{product.brand}</p>
          <h3 className="font-semibold line-clamp-2">{product.name}</h3>
        </div>

        <div className="mb-3">
          <p className="text-lg font-bold text-primary">
            {product.price.toLocaleString()}원
          </p>
        </div>

        <div className="space-y-1">
          {mainNutrients.map(({ key, value }) => {
            const label = NUTRITION_LABELS[key as keyof typeof NUTRITION_LABELS];
            return (
              <div key={key} className="flex justify-between text-sm">
                <span className="text-muted-foreground">{label.label}</span>
                <span className="font-medium">
                  {value}{label.unit}
                </span>
              </div>
            );
          })}
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0 space-x-2">
        <Button
          variant={isInCompareList ? 'secondary' : 'outline'}
          size="sm"
          onClick={handleCompareAdd}
          className="flex-1"
          disabled={isInCompareList}
        >
          <Plus className="h-4 w-4 mr-1" />
          {isInCompareList ? '비교 목록에 추가됨' : '비교하기'}
        </Button>
        <Button
          variant="default"
          size="sm"
          onClick={() => onPurchase?.(product)}
          className="flex-1"
        >
          <ShoppingCart className="h-4 w-4 mr-1" />
          구매하기
        </Button>
      </CardFooter>
    </Card>
  );
}
