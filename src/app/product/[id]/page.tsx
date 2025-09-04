import { notFound } from 'next/navigation';
import Image from 'next/image';
import { getProductById, mockProducts } from '@/features/product/lib/mockData';
import type { Product } from '@/features/product/lib/mockData';
import ProductPageClient from './ProductPageClient';

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  // Get related products (same category, excluding current product)
  const relatedProducts = mockProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <ProductPageClient product={product} relatedProducts={relatedProducts} />
  );
}

