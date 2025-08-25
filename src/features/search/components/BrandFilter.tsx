'use client';

import { useState } from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

interface BrandFilterProps {
  brands: Array<{ value: string; label: string; count?: number }>;
  selectedBrands: string[];
  onBrandChange: (brands: string[]) => void;
  className?: string;
}

export function BrandFilter({
  brands,
  selectedBrands,
  onBrandChange,
  className = '',
}: BrandFilterProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBrands = brands.filter(brand =>
    brand.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleBrand = (brandValue: string) => {
    if (selectedBrands.includes(brandValue)) {
      onBrandChange(selectedBrands.filter(b => b !== brandValue));
    } else {
      onBrandChange([...selectedBrands, brandValue]);
    }
  };

  const clearAll = () => {
    onBrandChange([]);
  };

  const selectAll = () => {
    onBrandChange(filteredBrands.map(b => b.value));
  };

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">브랜드</h3>
        {selectedBrands.length > 0 && (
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

      {brands.length > 5 && (
        <div className="relative">
          <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="text"
            placeholder="브랜드 검색..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="h-8 pl-8 text-xs"
          />
        </div>
      )}

      <div className="space-y-2 max-h-48 overflow-y-auto">
        {filteredBrands.length === 0 ? (
          <p className="text-sm text-muted-foreground">검색 결과가 없습니다</p>
        ) : (
          filteredBrands.map(brand => (
            <div key={brand.value} className="flex items-center space-x-2">
              <Checkbox
                id={`brand-${brand.value}`}
                checked={selectedBrands.includes(brand.value)}
                onCheckedChange={() => toggleBrand(brand.value)}
              />
              <Label
                htmlFor={`brand-${brand.value}`}
                className="flex-1 cursor-pointer text-sm font-normal"
              >
                <span className="flex items-center justify-between">
                  <span>{brand.label}</span>
                  {brand.count !== undefined && (
                    <span className="text-xs text-muted-foreground">
                      ({brand.count})
                    </span>
                  )}
                </span>
              </Label>
            </div>
          ))
        )}
      </div>

      {filteredBrands.length > 0 && (
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={selectAll}
            className="h-7 text-xs"
          >
            전체 선택
          </Button>
        </div>
      )}
    </div>
  );
}
