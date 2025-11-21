import React from 'react';
import { Lock, Search, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface ResultsPanelProps {
  onToggleFilters?: () => void;
  showFilterButton?: boolean;
  isSidebarOpen?: boolean;
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({
  onToggleFilters,
  showFilterButton,
  isSidebarOpen,
}) => {
  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-white dark:bg-gray-950">
      {/* Header Section */}
      <div className="border-b border-gray-200 px-4 py-3 dark:border-gray-800 sm:px-8">
        <div className="flex flex-col gap-2 text-sm text-gray-600 dark:text-gray-300">
          <div className="flex flex-col items-center justify-between gap-3 sm:gap-0 sm:flex-row">
            <div className="flex flex-col gap-2">
              {showFilterButton && onToggleFilters && (
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2 rounded-full text-xs hidden lg:inline-flex w-fit"
                  onClick={onToggleFilters}
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  {isSidebarOpen ? 'Hide Filters' : 'Show Filters'}
                </Button>
              )}
              <p className="flex-1 min-w-[220px] text-xs">Found 0 companies. Click preview to view results</p>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex justify-end">
                <span className="inline-flex items-center gap-2 mr-4 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-500 dark:border-orange-400/40 dark:bg-orange-400/10 dark:text-orange-200 w-fit">
                  <Search className="h-4 w-4" />
                  8000/50000
                </span>
              </div>
              <button className="inline-flex items-center gap-2 text-xs  text-orange-500 transition hover:text-orange-600 dark:text-orange-200 dark:hover:text-orange-100">
                <Lock className="h-4 w-4" />
                <span>Unlock 100,000 leads with Enterprise Plan*</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Table + Empty State */}
        <div className="flex h-full flex-col border border-gray-100 bg-white shadow-[0px_24px_60px_rgba(15,23,42,0.08)] dark:border-gray-800 dark:bg-gray-900 dark:shadow-[0px_24px_60px_rgba(0,0,0,0.35)]">
          {/* Table Header */}
          <div className="grid grid-cols-[90px_90px_110px_130px_110px_140px_170px] border-b border-gray-100 px-8 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-400 dark:border-gray-800 dark:text-gray-500">
            <span>Name</span>
            <span>Title</span>
            <span>Headline</span>
            <span>LinkedIn URL</span>
            <span>Company</span>
            <span>Company URL</span>
            <span>Company LinkedIn</span>
          </div>

          {/* Empty State */}
          <div className="flex flex-1 items-center justify-center px-10 py-12">
            <div className="max-w-lg text-center">
              <div className="mb-6 flex justify-center">
                <div className="relative">
                  <svg
                    className="h-48 w-48 text-blue-100"
                    viewBox="0 0 200 200"
                    fill="currentColor"
                  >
                    <rect x="40" y="40" width="120" height="140" rx="12" className="fill-current opacity-30" />
                    <rect x="55" y="62" width="90" height="10" rx="5" className="fill-blue-400 opacity-50" />
                    <rect x="55" y="84" width="70" height="10" rx="5" className="fill-blue-400 opacity-50" />
                    <rect x="55" y="106" width="85" height="10" rx="5" className="fill-blue-400 opacity-50" />
                    <circle cx="72" cy="146" r="6" className="fill-blue-400 opacity-60" />
                    <circle cx="72" cy="166" r="6" className="fill-blue-400 opacity-60" />
                    <rect x="88" y="142" width="52" height="8" rx="4" className="fill-current opacity-40" />
                    <rect x="88" y="162" width="52" height="8" rx="4" className="fill-current opacity-40" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg
                      className="h-20 w-20 text-blue-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.4}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                  </div>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                Start your Company search, preview, and import companies for enrichment by applying any filter in the left panel.
              </p>
              <p className="py-2 text-sm font-semibold tracking-[0.3em] text-gray-400 dark:text-gray-500">
                OR
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Import companies from saved Search.
              </p>
            </div>
          </div>
        </div>
      </div>
  );
};

