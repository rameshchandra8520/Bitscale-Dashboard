'use client';

import { MainLayout } from '@/components/layout/MainLayout';
import { WelcomeHeader } from '@/components/dashboard/WelcomeHeader';
import { LatestVideoCard } from '@/components/dashboard/LatestVideoCard';
import { ChecklistCard } from '@/components/dashboard/ChecklistCard';
import { Tabs } from '@/components/dashboard/Tabs';
import { SearchBar } from '@/components/dashboard/SearchBar';
import { GridTable } from '@/components/dashboard/GridTable';
import gridsData from '@/data/sampleGrids.json';

export default function Home() {
  return (
    <MainLayout>
      <WelcomeHeader userName="Tim" />

      {/* Top Cards Section */}
      <div className="mb-8 grid gap-4 lg:grid-cols-2">
        <LatestVideoCard />
        <ChecklistCard />
      </div>

      {/* Grids Section */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <Tabs />
        <SearchBar />
        <GridTable items={gridsData} />
      </div>
    </MainLayout>
  );
}
