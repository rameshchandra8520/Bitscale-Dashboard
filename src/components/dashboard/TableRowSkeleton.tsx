'use client';

import React from 'react';
import { Skeleton } from '@/components/ui/Skeleton';

export const TableRowSkeleton: React.FC = () => {
  return (
    <div className="group flex flex-col gap-1 rounded-xl px-2.5 py-2 sm:px-3 md:grid md:grid-cols-[auto_minmax(0,1.6fr)_minmax(0,1fr)_140px_52px] md:items-center">
      {/* Primary row */}
      <div className="flex items-center justify-between gap-2 md:col-span-2 md:col-start-1 md:row-start-1">
        <div className="flex flex-1 items-center gap-2.5">
          <Skeleton className="h-6 w-6 rounded-full" />
          <Skeleton className="h-8 w-8 rounded-lg" />
          <div className="min-w-0 flex-1">
            <Skeleton className="mb-1 h-4 w-32 sm:w-48" />
            <div className="md:hidden">
              <Skeleton className="h-3 w-24" />
            </div>
          </div>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-1.5 md:hidden">
          <Skeleton className="h-8 w-8 rounded-lg" />
        </div>
      </div>

      {/* Editor */}
      <div className="hidden items-center gap-1.5 md:flex">
        <Skeleton className="h-6 w-6 rounded-full" />
        <Skeleton className="h-4 w-20" />
      </div>

      {/* Last Edited */}
      <div className="hidden md:block">
        <Skeleton className="h-4 w-24" />
      </div>

      {/* Actions */}
      <div className="hidden items-center justify-end md:flex">
        <Skeleton className="h-8 w-8 rounded-lg" />
      </div>

      {/* Mobile meta */}
      <div className="flex flex-wrap items-center gap-1.5 md:hidden">
        <Skeleton className="h-6 w-6 rounded-full" />
        <Skeleton className="h-3 w-16" />
      </div>
    </div>
  );
};

