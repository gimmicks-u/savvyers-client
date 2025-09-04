export type NutritionMetricKey =
  | 'calories'
  | 'carbs'
  | 'protein'
  | 'fat'
  | 'sugars'
  | 'sodium'
  | 'cholesterol';

export type Nutrition = Partial<Record<NutritionMetricKey, number>>;

export type Product = {
  id: number;
  name: string;
  manufacturer?: string;
  images: string[];
  nutrition: Nutrition;
  affiliateUrl?: string;
};

export type SearchResult = {
  items: Product[];
  total: number;
  page: number;
  size: number;
  totalPages: number;
};

