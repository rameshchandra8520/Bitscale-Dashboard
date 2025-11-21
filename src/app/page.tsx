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
      <div className="space-y-5 sm:space-y-6 lg:space-y-8">
        <WelcomeHeader userName="Yash" className="!mb-0" />

        {/* Top Cards Section */}
        <section className="grid grid-cols-1 gap-4 md:auto-rows-fr md:grid-cols-2">
          <LatestFromBitscale />
          <ChecklistCard />
        </section>

        {/* Grids Section */}
        <section className="rounded-2xl border border-gray-200 bg-white p-3 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-4">
          <div className="flex flex-col gap-3 border-b border-gray-100 pb-3 dark:border-gray-800 md:flex-row md:items-center md:justify-between">
            <Tabs activeTab={activeTab} onTabChange={setActiveTab} className="w-full md:w-auto" />
            <SearchBar
              value={searchQuery}
              onSearch={setSearchQuery}
              className="w-full md:max-w-sm"
            />
          </div>

          {filteredItems.length ? (
            <GridTable items={filteredItems} onStarToggle={handleStarToggle} />
          ) : (
            <div className="flex flex-col items-center gap-2 px-4 py-10 text-center text-sm text-gray-500 dark:text-gray-400 sm:py-12">
              <p className="text-base font-semibold text-gray-900 dark:text-gray-100">
                No grids match your filters
              </p>
              <p>Try a different search term or switch tabs to see more results.</p>
            </div>
          )}
        </section>
      </div>
    </MainLayout>
  );
}
