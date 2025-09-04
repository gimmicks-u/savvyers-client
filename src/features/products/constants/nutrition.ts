import type { NutritionMetricKey } from '../types';

export const METRICS: readonly NutritionMetricKey[] = [
  'calories',
  'carbs',
  'protein',
  'fat',
  'sugars',
  'sodium',
  'cholesterol',
] as const;

export const METRIC_LABELS: Record<NutritionMetricKey, string> = {
  calories: '칼로리',
  carbs: '탄수화물',
  protein: '단백질',
  fat: '지방',
  sugars: '당류',
  sodium: '나트륨',
  cholesterol: '콜레스테롤',
};

export const METRIC_UNITS: Record<NutritionMetricKey, string> = {
  calories: 'kcal',
  carbs: 'g',
  protein: 'g',
  fat: 'g',
  sugars: 'g',
  sodium: 'mg',
  cholesterol: 'mg',
};

// true means lower is better (we will invert on the radar)
export const METRIC_LOWER_IS_BETTER: Record<NutritionMetricKey, boolean> = {
  calories: true,
  carbs: true,
  protein: false,
  fat: true,
  sugars: true,
  sodium: true,
  cholesterol: true,
};

export const CHART_COLORS = ['#2563eb', '#f59e0b', '#10b981', '#ef4444'] as const;

export const MAX_COMPARE = 4 as const;

