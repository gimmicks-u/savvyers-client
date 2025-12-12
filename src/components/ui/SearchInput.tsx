'use client';

import { Search, X } from 'lucide-react';
import { useState, useEffect } from 'react';

interface SearchInputProps {
  placeholder?: string;
  onSearch?: (query: string) => void;
  className?: string;
  variant?: 'solid' | 'translucent';
  fullWidth?: boolean; // 컨테이너 최대 너비로 확장 여부
  initialValue?: string; // 초기 검색어 값
}

export default function SearchInput({
  placeholder = '가공식품을 검색해보세요',
  onSearch,
  className = '',
  variant = 'solid',
  fullWidth = false,
  initialValue = '',
}: SearchInputProps) {
  const [query, setQuery] = useState(initialValue);

  // initialValue가 변경될 때 내부 상태 동기화
  useEffect(() => {
    setQuery(initialValue);
  }, [initialValue]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch && query.trim()) {
      onSearch(query.trim());
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`w-full ${fullWidth ? 'max-w-none' : 'max-w-2xl'} mx-auto ${className}`}
    >
      {(() => {
        const wrapperClasses =
          'flex items-center rounded-full border border-gray-200 backdrop-blur-md shadow-[4px_4px_12px_rgba(0,0,0,0.15)] px-6 py-1.5 sm:px-8 sm:py-2 transition-all duration-200 hover:shadow-[4px_4px_16px_rgba(0,0,0,0.2)] focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-opacity-50 ' +
          (variant === 'translucent' ? 'bg-white/40' : 'bg-white');
        return (
          <div className={wrapperClasses}>
            <Search
              className="w-5 h-5 sm:w-6 sm:h-6 text-gray-500 mr-3 sm:mr-4 flex-shrink-0"
              aria-hidden="true"
            />

            <input
              type="text"
              value={query}
              onChange={handleInputChange}
              placeholder={placeholder}
              className="flex-1 bg-transparent border-none outline-none text-gray-900 placeholder-gray-500 text-base sm:text-lg font-medium"
              aria-label="가공식품 검색"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="ml-2 p-1 text-gray-400 hover:text-gray-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-full"
                aria-label="입력 지우기"
                title="입력 지우기"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
              </button>
            )}
          </div>
        );
      })()}
    </form>
  );
}
