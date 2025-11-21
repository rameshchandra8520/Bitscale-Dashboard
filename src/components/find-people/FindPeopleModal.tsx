'use client';

import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { Dialog, DialogContent } from '@/components/ui/Dialog';
import { FilterSidebar } from './FilterSidebar';
import { ResultsPanel } from './ResultsPanel';
import { Button } from '@/components/ui/Button';
import { SlidersHorizontal, X } from 'lucide-react';

interface FindPeopleModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const FindPeopleModal: React.FC<FindPeopleModalProps> = ({ open, onOpenChange }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const prevIsDesktop = useRef(false);

  useEffect(() => {
    const updateSize = () => {
      if (typeof window === 'undefined') return;
      const width = window.innerWidth;
      setIsDesktop(width >= 1024);
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  useEffect(() => {
    if (!prevIsDesktop.current && isDesktop) {
      setSidebarOpen(true);
    }
    if (prevIsDesktop.current && !isDesktop) {
      setSidebarOpen(false);
    }
    prevIsDesktop.current = isDesktop;
  }, [isDesktop]);

  useEffect(() => {
    if (!open) {
      setSidebarOpen(isDesktop);
    }
  }, [open, isDesktop]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onOpenChange(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onOpenChange]);

  const handleClose = (value: boolean) => {
    if (!value) {
      setSidebarOpen(false);
    }
    onOpenChange(value);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent
        className={cn(
          // Mobile default
          'w-full h-full max-w-[90vw] max-h-[85vh]',
          // Small screens (≥640px)
          'sm:w-[90vw] sm:max-w-[1100px] sm:max-h-[88vh]',
          // Medium screens (≥768px)
          'md:max-w-[1200px] md:max-h-[85vh]',
          // Large desktops (≥1024px)
          'lg:max-w-[85vw] lg:max-h-[85vh]',

          // Full screen (≥1280px)
          'xl:max-w-[1300px] xl:max-h-[85vh]'
        )}
        showClose={true}
      >
        <div className="flex h-full flex-1 flex-col overflow-hidden lg:flex-row">
          {/* Header for mobile/tablet */}
          <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3 lg:hidden">
            <div className="flex flex-col">
              <span className="text-xs uppercase tracking-[0.2em] text-gray-500">Filters</span>
              <h2 className="text-base font-semibold text-gray-900 dark:text-white">Find People</h2>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="gap-2 rounded-full text-xs mr-8"
              onClick={() => setSidebarOpen((prev) => !prev)}
            >
              <SlidersHorizontal className="h-4 w-4" />
              {sidebarOpen ? 'Hide Filters' : 'Show Filters'}
            </Button>
          </div>

          {/* Sidebar rendering */}
          {isDesktop ? (
            sidebarOpen && (
              <div className="hidden h-full w-[320px] flex-shrink-0 border-r border-gray-100 bg-white dark:border-gray-800 dark:bg-gray-900 lg:flex">
                <FilterSidebar onClose={() => setSidebarOpen(false)} />
              </div>
            )
          ) : (
            <>
              {sidebarOpen && (
                <div
                  className="fixed inset-0 z-30 bg-black/40 lg:hidden"
                  onClick={() => setSidebarOpen(false)}
                />
              )}
              <div
                className={cn(
                  'fixed inset-y-0 left-0 z-40 w-[85vw] max-w-[320px] translate-x-[-100%] bg-white shadow-xl transition-transform duration-300 dark:bg-gray-900 lg:hidden',
                  sidebarOpen ? 'translate-x-0' : ''
                )}
              >
                <FilterSidebar onClose={() => setSidebarOpen(false)} />
                <button
                  className="absolute right-3 top-3 rounded-full p-1 text-gray-500 transition hover:bg-gray-100"
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Close filters"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </>
          )}

          {/* Results */}
          <div className="flex-1 overflow-hidden">
            <ResultsPanel
              onToggleFilters={() => setSidebarOpen((prev) => !prev)}
              isSidebarOpen={sidebarOpen}
              showFilterButton
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

