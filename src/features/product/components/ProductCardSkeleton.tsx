'use client';

import { Card, CardContent, CardFooter } from '@/components/ui/card';

interface ProductCardSkeletonProps {
  className?: string;
}

export function ProductCardSkeleton({ className = '' }: ProductCardSkeletonProps) {
  return (
    <Card className={`overflow-hidden ${className}`}>
      <div className="relative aspect-square overflow-hidden bg-gray-200 animate-pulse" />
      
      <CardContent className="p-4">
        <div className="mb-2">
          <div className="h-4 w-20 bg-gray-200 rounded animate-pulse mb-2" />
          <div className="h-5 bg-gray-200 rounded animate-pulse mb-1" />
          <div className="h-5 w-3/4 bg-gray-200 rounded animate-pulse" />
        </div>

        <div className="mb-3">
          <div className="h-6 w-24 bg-gray-200 rounded animate-pulse" />
        </div>

        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex justify-between">
              <div className="h-4 w-16 bg-gray-200 rounded animate-pulse" />
              <div className="h-4 w-12 bg-gray-200 rounded animate-pulse" />
            </div>
          ))}
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0 space-x-2">
        <div className="flex-1 h-9 bg-gray-200 rounded animate-pulse" />
        <div className="flex-1 h-9 bg-gray-200 rounded animate-pulse" />
      </CardFooter>
    </Card>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
