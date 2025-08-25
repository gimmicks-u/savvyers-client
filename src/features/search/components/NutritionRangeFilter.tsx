'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { NutritionRangeFilter as NutritionRange } from '@/types';
import { NUTRITION_LABELS, NutritionKey } from '@/constants';

interface NutritionRangeFilterProps {
  nutritionType: NutritionKey;
  value?: NutritionRange;
  onChange: (value: NutritionRange | undefined) => void;
  min?: number;
  max?: number;
  className?: string;
}

export function NutritionRangeFilter({
  nutritionType,
  value,
  onChange,
  min = 0,
  max = 1000,
  className = '',
}: NutritionRangeFilterProps) {
  const [tempMin, setTempMin] = useState(value?.min?.toString() || '');
  const [tempMax, setTempMax] = useState(value?.max?.toString() || '');

  const nutritionInfo = NUTRITION_LABELS[nutritionType];

  const handleApply = () => {
    const minValue = tempMin ? parseFloat(tempMin) : undefined;
    const maxValue = tempMax ? parseFloat(tempMax) : undefined;

    if (minValue === undefined && maxValue === undefined) {
      onChange(undefined);
    } else {
      onChange({ min: minValue, max: maxValue });
    }
  };

  const handleClear = () => {
    setTempMin('');
    setTempMax('');
    onChange(undefined);
  };

  const hasValue = value?.min !== undefined || value?.max !== undefined;

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">
          {nutritionInfo.label} ({nutritionInfo.unit})
        </h3>
        {hasValue && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClear}
            className="h-auto px-2 py-1 text-xs"
          >
            초기화
          </Button>
        )}
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <div className="flex-1">
            <Label htmlFor={`${nutritionType}-min`} className="text-xs">
              최소
            </Label>
            <Input
              id={`${nutritionType}-min`}
              type="number"
              min={min}
              max={max}
              value={tempMin}
              onChange={e => setTempMin(e.target.value)}
              placeholder={min.toString()}
              className="h-8"
            />
          </div>
          <span className="text-sm text-muted-foreground pt-5">~</span>
          <div className="flex-1">
            <Label htmlFor={`${nutritionType}-max`} className="text-xs">
              최대
            </Label>
            <Input
              id={`${nutritionType}-max`}
              type="number"
              min={min}
              max={max}
              value={tempMax}
              onChange={e => setTempMax(e.target.value)}
              placeholder={max.toString()}
              className="h-8"
            />
          </div>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={handleApply}
          className="w-full h-8"
          disabled={!tempMin && !tempMax}
        >
          적용
        </Button>
      </div>
    </div>
  );
}
