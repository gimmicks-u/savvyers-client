import data from './lib/mock-products.json';
import type { Product, Nutrition } from './types';

// Raw types according to provided mock schema
interface RawHaccpData {
  id: number | null;
  imgurl1: string | null;
  imgurl2: string | null;
  manufacture: string | null;
  prdlstNm: string | null;
}

interface RawProduct {
  id: number;
  foodNm: string;
  enerc?: number; // kcal
  prot?: number; // g
  fatce?: number; // g
  chocdf?: number; // g (carbs)
  chole?: number; // mg (cholesterol)
  sugar?: number; // g
  sodium?: number; // mg (not in sample, optional)
  mfrNm?: string;
  haccpData?: RawHaccpData | null;
}

interface RawResponse {
  content: RawProduct[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number; // page index (0-based)
}

const FALLBACK_IMAGE = (id: number) => `https://picsum.photos/seed/${id}/400/300`;

export function mapRawToProduct(raw: RawProduct): Product {
  const images = [raw.haccpData?.imgurl1, raw.haccpData?.imgurl2].filter(
    (v): v is string => typeof v === 'string' && v.length > 0
  );

  const nutrition: Nutrition = {
    calories: raw.enerc,
    carbs: raw.chocdf,
    protein: raw.prot,
    fat: raw.fatce,
    sugars: raw.sugar,
    sodium: raw.sodium, // often missing in sample
    cholesterol: raw.chole,
  };

  return {
    id: raw.id,
    name: raw.foodNm,
    manufacturer: raw.mfrNm ?? raw.haccpData?.manufacture ?? undefined,
    images: images.length > 0 ? images : [FALLBACK_IMAGE(raw.id)],
    nutrition,
  };
}

function getDataset(): RawResponse {
  // The mock file structure is trusted; minimal validation here
  return data as unknown as RawResponse;
}

export async function searchProducts(
  keyword: string,
  page = 1,
  size = 20
): Promise<{ items: Product[]; total: number; totalPages: number; page: number; size: number }> {
  const { content, totalElements } = getDataset();
  const normalizedKeyword = keyword.trim().toLowerCase();

  const filtered = normalizedKeyword
    ? content.filter((p) => p.foodNm.toLowerCase().includes(normalizedKeyword))
    : [];

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / size));
  const start = (Math.max(1, page) - 1) * size;
  const end = start + size;
  const pageItems = filtered.slice(start, end).map(mapRawToProduct);

  // Simulate network delay
  await new Promise((r) => setTimeout(r, 150));

  return { items: pageItems, total, totalPages, page, size };
}

export async function getProductById(id: number): Promise<Product | null> {
  const { content } = getDataset();
  const raw = content.find((p) => p.id === id);
  await new Promise((r) => setTimeout(r, 120));
  return raw ? mapRawToProduct(raw) : null;
}

