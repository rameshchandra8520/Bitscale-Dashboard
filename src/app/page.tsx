'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { WelcomeHeader } from '@/components/dashboard/WelcomeHeader';
import { LatestFromBitscale } from '@/components/dashboard/LatestVideoCard';
import { ChecklistCard } from '@/components/dashboard/ChecklistCard';
import { Tabs, type TabId } from '@/components/dashboard/Tabs';
import { SearchBar } from '@/components/dashboard/SearchBar';
import { GridTable, type GridItem } from '@/components/dashboard/GridTable';
import gridsData from '@/data/sampleGrids.json';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const ITEMS_PER_PAGE = 10;

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabId>('my-grids');
  const [searchQuery, setSearchQuery] = useState('');
  const [gridItems, setGridItems] = useState<GridItem[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading with 1 second delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setGridItems(gridsData as GridItem[]);
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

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

  // Reset to page 1 when filters change
  useMemo(() => {
    setCurrentPage(1);
  }, [activeTab, searchQuery]);

  const totalPages = Math.ceil(filteredItems.length / ITEMS_PER_PAGE);
  const paginatedItems = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return filteredItems.slice(startIndex, endIndex);
  }, [filteredItems, currentPage]);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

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

          <div className="min-h-[600px]">
            {isLoading || filteredItems.length ? (
              <>
                <GridTable items={paginatedItems} onStarToggle={handleStarToggle} isLoading={isLoading} />
                
                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-4 flex flex-col items-center justify-between gap-4 border-t border-gray-100 pt-4 dark:border-gray-800 sm:flex-row" data-tour="pagination">
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1} to {Math.min(currentPage * ITEMS_PER_PAGE, filteredItems.length)} of {filteredItems.length} grids
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="flex items-center gap-1 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                      aria-label="Previous page"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span className="hidden sm:inline">Previous</span>
                    </button>
                    
                    <div className="flex items-center gap-1">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                        // Show first page, last page, current page, and pages around current
                        if (
                          page === 1 ||
                          page === totalPages ||
                          (page >= currentPage - 1 && page <= currentPage + 1)
                        ) {
                          return (
                            <button
                              key={page}
                              onClick={() => handlePageChange(page)}
                              className={`min-w-[2.5rem] rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${
                                currentPage === page
                                  ? 'border-blue-500 bg-blue-50 text-blue-600 dark:border-blue-400 dark:bg-blue-900/30 dark:text-blue-400'
                                  : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
                              }`}
                              aria-label={`Go to page ${page}`}
                              aria-current={currentPage === page ? 'page' : undefined}
                            >
                              {page}
                            </button>
                          );
                        } else if (
                          page === currentPage - 2 ||
                          page === currentPage + 2
                        ) {
                          return (
                            <span key={page} className="px-2 text-gray-500 dark:text-gray-400">
                              ...
                            </span>
                          );
                        }
                        return null;
                      })}
                    </div>
                    
                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className="flex items-center gap-1 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                      aria-label="Next page"
                    >
                      <span className="hidden sm:inline">Next</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                  </div>
                )}
              </>
            ) : (
              !isLoading && (
                <div className="flex min-h-[300px] flex-col items-center justify-center gap-2 px-4 py-10 text-center text-sm text-gray-500 dark:text-gray-400 sm:py-12">
                  <p className="text-base font-semibold text-gray-900 dark:text-gray-100">
                    No grids match your filters
                  </p>
                  <p>Try a different search term or switch tabs to see more results.</p>
                </div>
              )
            )}
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
