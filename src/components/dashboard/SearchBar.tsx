'use client';

import React from 'react';
import { Search, LayoutGrid, List } from 'lucide-react';
import { IconButton } from '@/components/ui/IconButton';
import { cn } from '@/lib/utils';

interface SearchBarProps {
  value: string;
  onSearch: (query: string) => void;
  placeholder?: string;
  className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onSearch,
  placeholder = 'Search grids and workbooks...',
  className,
}) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onSearch(event.target.value);
  };

  const handleClear = () => {
    onSearch('');
  };

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className="relative flex-1" data-tour="search-bar">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <input
          type="search"
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          autoComplete="off"
          spellCheck={false}
          className="w-full rounded-full border border-gray-200 bg-white py-1.5 pl-9 pr-8 text-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-500 sm:py-2"
        />
        {/* {value && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 top-1/2 flex h-4 w-4 -translate-y-1/2 items-center justify-center rounded-full bg-gray-200 text-[10px] text-gray-600 transition hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
            aria-label="Clear search"
          >
            ×
          </button>
        )} */}
      </div>
      <div className="hidden gap-1 rounded-full border border-gray-200 p-1 text-gray-500 dark:border-gray-700 dark:text-gray-200 sm:flex" data-tour="grid-list-toggle">
        <IconButton
          icon={<LayoutGrid className="h-4 w-4" />}
          size="sm"
          variant="ghost"
          className="text-gray-500 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800"
        />
        <IconButton
          icon={<List className="h-4 w-4" />}
          size="sm"
          variant="ghost"
          className="bg-gray-900 text-white hover:bg-gray-800 dark:bg-white dark:text-gray-900"
        />
      </div>
    </div>
  );
};

