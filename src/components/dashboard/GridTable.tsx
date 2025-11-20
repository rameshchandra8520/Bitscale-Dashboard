'use client';

import React, { useState } from 'react';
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

interface GridTableProps {
  items: GridItem[];
}

export const GridTable: React.FC<GridTableProps> = ({ items }) => {
  const [gridItems, setGridItems] = useState(items);

  const handleStarToggle = (id: string) => {
    setGridItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, starred: !item.starred } : item
      )
    );
  };

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
      {/* Table Header */}
      <div className="hidden border-b border-gray-200 bg-gray-50 px-6 py-3 dark:border-gray-800 dark:bg-gray-800/50 md:grid md:grid-cols-[auto_1fr_auto_auto_auto] md:gap-4">
        <div className="w-10"></div>
        <div className="text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
          Name
        </div>
        <div className="text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
          Edited by
        </div>
        <div className="text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
          Last edited
        </div>
        <div className="w-10 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-400">
          Actions
        </div>
      </div>

      {/* Table Body */}
      <div className="divide-y divide-gray-200 dark:divide-gray-800">
        {gridItems.map((item) => (
          <TableRow
            key={item.id}
            item={item}
            onStarToggle={() => handleStarToggle(item.id)}
          />
        ))}
      </div>
    </div>
  );
};


