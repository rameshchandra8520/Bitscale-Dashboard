'use client';

import { useCallback, useMemo, useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { WelcomeHeader } from '@/components/dashboard/WelcomeHeader';
import { LatestFromBitscale } from '@/components/dashboard/LatestVideoCard';
import { ChecklistCard } from '@/components/dashboard/ChecklistCard';
import { Tabs, type TabId } from '@/components/dashboard/Tabs';
import { SearchBar } from '@/components/dashboard/SearchBar';
import { GridTable, type GridItem } from '@/components/dashboard/GridTable';
import gridsData from '@/data/sampleGrids.json';

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabId>('my-grids');
  const [searchQuery, setSearchQuery] = useState('');
  const [gridItems, setGridItems] = useState<GridItem[]>(gridsData as GridItem[]);

  const handleStarToggle = useCallback((id: string) => {
    setGridItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, starred: !item.starred } : item
      )
    );
  }, []);

  const filteredItems = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return gridItems.filter((item) => {
      if (activeTab === 'starred' && !item.starred) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      return (
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.editorName.toLowerCase().includes(normalizedQuery) ||
        item.lastEdited.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [activeTab, gridItems, searchQuery]);

  return (
    <MainLayout>
      <WelcomeHeader userName="Yash" className="mb-6" />

      {/* Top Cards Section */}
      <div className="mb-5 grid gap-4 lg:grid-cols-2">
        <LatestFromBitscale />
        <ChecklistCard />
      </div>

      {/* Grids Section */}
      <div className="rounded-2xl border border-gray-200 bg-white p-3 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-4">
        <div className="flex flex-col gap-3 border-b border-gray-100 pb-3 dark:border-gray-800 md:flex-row md:items-center md:justify-between">
          <Tabs activeTab={activeTab} onTabChange={setActiveTab} />
          <SearchBar
            value={searchQuery}
            onSearch={setSearchQuery}
            className="w-full md:max-w-sm"
          />
        </div>
        <GridTable items={filteredItems} onStarToggle={handleStarToggle} />
      </div>
    </MainLayout>
  );
}
