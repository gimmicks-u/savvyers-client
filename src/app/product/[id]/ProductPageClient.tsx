'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import SearchInput from '@/components/ui/SearchInput';
import ProductHeader from '@/features/product/components/ProductHeader';
import ProductActions from '@/features/product/components/ProductActions';
import NutritionOverview from '@/components/nutrition/NutritionOverview';
import NutritionDetails from '@/components/nutrition/NutritionDetails';
import type { Product } from '@/features/product/lib/mockData';

interface ProductPageClientProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductPageClient({ product, relatedProducts }: ProductPageClientProps) {
  const router = useRouter();

  const handleSearch = (query: string) => {
    router.push(`/search?q=${encodeURIComponent(query)}`);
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
        {/* Product Header */}
        <ProductHeader product={product} />

        {/* Nutrition Overview with Radar Chart */}
        <NutritionOverview product={product} />

        {/* Detailed Nutrition Information */}
        <NutritionDetails 
          nutrition={product.nutrition}
          weight={product.weight}
        />

        {/* Product Actions */}
        <ProductActions product={product} />

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="bg-white rounded-2xl border border-gray-200 shadow-[4px_4px_12px_rgba(0,0,0,0.15)] p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              같은 카테고리 제품
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {relatedProducts.map((relatedProduct) => (
                <div
                  key={relatedProduct.id}
                  onClick={() => router.push(`/product/${relatedProduct.id}`)}
                  className="group cursor-pointer bg-gray-50 hover:bg-gray-100 rounded-xl p-4 transition-colors"
                >
                  <div className="text-center space-y-2">
                    <div className="w-16 h-16 mx-auto bg-white rounded-lg relative overflow-hidden">
                      <Image
                        src={relatedProduct.image}
                        alt={relatedProduct.name}
                        fill
                        className="object-contain p-2"
                      />
                    </div>
                    <div>
                      <div className="font-medium text-gray-900 text-sm truncate">
                        {relatedProduct.name}
                      </div>
                      <div className="text-xs text-gray-600">
                        {relatedProduct.brand}
                      </div>
                      {relatedProduct.price && (
                        <div className="text-xs font-semibold text-gray-900 mt-1">
                          {relatedProduct.price.toLocaleString()}원
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}