'use client';

import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, ArrowUpDown } from 'lucide-react';
import { TableRow } from './TableRow';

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
}

export const GridTable: React.FC<GridTableProps> = ({ items, onStarToggle }) => {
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
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
      {/* Table Header */}
      <div className="hidden border-b border-gray-200 bg-gray-50 px-4 py-2 text-xs dark:border-gray-800 dark:bg-gray-800/50 md:grid md:grid-cols-[auto_1fr_auto_auto_auto] md:gap-4">
        <div className="w-8"></div>
        <button
          type="button"
          onClick={() => handleSort('name')}
          className="flex items-center text-left font-semibold uppercase tracking-wide text-gray-600 transition hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
        >
          Name
          <SortIndicator column="name" />
        </button>
        <button
          type="button"
          onClick={() => handleSort('editorName')}
          className="flex items-center text-left font-semibold uppercase tracking-wide text-gray-600 transition hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
        >
          Edited by
          <SortIndicator column="editorName" />
        </button>
        <button
          type="button"
          onClick={() => handleSort('lastEdited')}
          className="flex items-center text-left font-semibold uppercase tracking-wide text-gray-600 transition hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
        >
          Last edited
          <SortIndicator column="lastEdited" />
        </button>
        <div className="w-8 font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
          Actions
        </div>
      </div>

      {/* Table Body */}
      <div className="divide-y divide-gray-200 dark:divide-gray-800">
        {sortedItems.map((item) => (
          <TableRow
            key={item.id}
            item={item}
            onStarToggle={() => onStarToggle(item.id)}
          />
        ))}
      </div>
    </div>
  );
};


