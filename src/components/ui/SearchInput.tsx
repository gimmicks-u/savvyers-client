'use client';

import { Search } from 'lucide-react';
import { useState } from 'react';

interface SearchInputProps {
  placeholder?: string;
  onSearch?: (query: string) => void;
  className?: string;
}

export default function SearchInput({
  placeholder = '가공식품을 검색해보세요',
  onSearch,
  className = '',
}: SearchInputProps) {
  const [query, setQuery] = useState('');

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
      className={`w-full max-w-5xl mx-auto ${className}`}
    >
      <div className='flex items-center rounded-full border border-gray-200 bg-white/10 backdrop-blur-md shadow-[4px_4px_12px_rgba(0,0,0,0.15)] px-6 py-1.5 sm:px-8 sm:py-2 transition-all duration-200 hover:shadow-[4px_4px_16px_rgba(0,0,0,0.2)] focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-opacity-50'>
        <Search
          className='w-5 h-5 sm:w-6 sm:h-6 text-gray-500 mr-3 sm:mr-4 flex-shrink-0'
          aria-hidden='true'
        />

        <input
          type='text'
          value={query}
          onChange={handleInputChange}
          placeholder={placeholder}
          className='flex-1 bg-transparent border-none outline-none text-gray-900 placeholder-gray-500 text-base sm:text-lg font-medium'
          aria-label='가공식품 검색'
        />

        <button
          type='submit'
          className='ml-3 sm:ml-4 px-5 py-1.5 bg-white/30 backdrop-blur-sm text-gray-700 text-sm font-semibold rounded-full hover:bg-white/40 border border-gray-200 transition-all duration-200 flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed'
          disabled={!query.trim()}
          aria-label='검색 실행'
        >
          검색
        </button>
      </div>
    </form>
  );
}
