'use client';

import { ProductCategory } from '@/types';
import { CATEGORY_LABELS } from '@/constants';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

interface CategoryFilterProps {
  selectedCategories: ProductCategory[];
  onCategoryChange: (categories: ProductCategory[]) => void;
  categoryCounts?: Record<string, number>;
  className?: string;
}

export function CategoryFilter({
  selectedCategories,
  onCategoryChange,
  categoryCounts = {},
  className = '',
}: CategoryFilterProps) {
  const toggleCategory = (category: ProductCategory) => {
    if (selectedCategories.includes(category)) {
      onCategoryChange(selectedCategories.filter(c => c !== category));
    } else {
      onCategoryChange([...selectedCategories, category]);
    }
  };

  const clearAll = () => {
    onCategoryChange([]);
  };

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">카테고리</h3>
        {selectedCategories.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAll}
            className="h-auto px-2 py-1 text-xs"
          >
            전체 해제
          </Button>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {Object.entries(CATEGORY_LABELS).map(([value, label]) => {
          const category = value as ProductCategory;
          const isSelected = selectedCategories.includes(category);
          const count = categoryCounts[category] || 0;

          return (
            <Badge
              key={category}
              variant={isSelected ? 'default' : 'outline'}
              className={`cursor-pointer transition-colors ${
                isSelected ? '' : 'hover:bg-secondary'
              }`}
              onClick={() => toggleCategory(category)}
            >
              <span className="flex items-center gap-1">
                {isSelected && <Check className="h-3 w-3" />}
                {label}
                {count > 0 && (
                  <span className="ml-1 text-xs opacity-70">({count})</span>
                )}
              </span>
            </Badge>
          );
        })}
      </div>
    </div>
  );
}
