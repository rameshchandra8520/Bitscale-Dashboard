'use client';

import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, ArrowUpDown } from 'lucide-react';
import { TableRow } from './TableRow';
import { TableRowSkeleton } from './TableRowSkeleton';

export interface GridItem {
  id: string;
  name: string;
  icon: string;
  starred: boolean;
  editorName: string;
  editorAvatar: string;
  lastEdited: string;
}

type SortKey = 'name' | 'editorName' | 'lastEdited';
type SortDirection = 'asc' | 'desc';

interface GridTableProps {
  items: GridItem[];
  onStarToggle: (id: string) => void;
  isLoading?: boolean;
}

export const GridTable: React.FC<GridTableProps> = ({ items, onStarToggle, isLoading = false }) => {
  const [sortConfig, setSortConfig] = useState<{
    key: SortKey;
    direction: SortDirection;
  } | null>(null);

  const handleSort = (key: SortKey) => {
    setSortConfig((prev) => {
      if (prev?.key === key) {
        return {
          key,
          direction: prev.direction === 'asc' ? 'desc' : 'asc',
        };
      }

      return { key, direction: 'asc' };
    });
  };

  const sortedItems = useMemo(() => {
    if (!sortConfig) {
      return items;
    }

    const { key, direction } = sortConfig;
    const multiplier = direction === 'asc' ? 1 : -1;

    return [...items].sort((a, b) => {
      if (key === 'lastEdited') {
        const dateA = new Date(a.lastEdited).getTime();
        const dateB = new Date(b.lastEdited).getTime();
        return (dateA - dateB) * multiplier;
      }

      const valueA = a[key].toLowerCase();
      const valueB = b[key].toLowerCase();
      return valueA.localeCompare(valueB) * multiplier;
    });
  }, [items, sortConfig]);

  const SortIndicator = ({ column }: { column: SortKey }) => {
    if (sortConfig?.key !== column) {
      return <ArrowUpDown className="ml-1 h-3 w-3 text-gray-400" />;
    }

    return sortConfig.direction === 'asc' ? (
      <ChevronUp className="ml-1 h-3 w-3 text-gray-900 dark:text-gray-100" />
    ) : (
      <ChevronDown className="ml-1 h-3 w-3 text-gray-900 dark:text-gray-100" />
    );
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900" data-tour="table-list">
      {/* Table Header */}
      <div className="hidden border-b border-gray-100 bg-gray-50/60 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.08em] text-gray-500 dark:border-gray-800 dark:bg-gray-800/40 dark:text-gray-400 md:grid md:grid-cols-[auto_minmax(0,1.6fr)_minmax(0,1fr)_140px_56px] md:gap-4">
        <div className="w-9"></div>
        <button
          type="button"
          onClick={() => handleSort('name')}
          className="flex items-center text-left transition hover:text-gray-900 dark:hover:text-gray-100"
        >
          Name
          <SortIndicator column="name" />
        </button>
        <button
          type="button"
          onClick={() => handleSort('editorName')}
          className="flex items-center text-left transition hover:text-gray-900 dark:hover:text-gray-100"
        >
          Edited by
          <SortIndicator column="editorName" />
        </button>
        <button
          type="button"
          onClick={() => handleSort('lastEdited')}
          className="flex items-center text-left transition hover:text-gray-900 dark:hover:text-gray-100"
        >
          Last edited
          <SortIndicator column="lastEdited" />
        </button>
        <div className="w-9 text-left">
          Actions
        </div>
      </div>

      {/* Table Body */}
      <div className="min-h-[200px] divide-y divide-gray-100 dark:divide-gray-800 md:[&>div:nth-child(odd)]:bg-gray-50/40 md:[&>div:nth-child(odd)]:dark:bg-gray-800/40">
        {isLoading ? (
          <>
            {Array.from({ length: 5 }).map((_, index) => (
              <TableRowSkeleton key={`skeleton-${index}`} />
            ))}
          </>
        ) : (
          sortedItems.map((item) => (
            <TableRow
              key={item.id}
              item={item}
              onStarToggle={() => onStarToggle(item.id)}
            />
          ))
        )}
      </div>
    </div>
  );
};


