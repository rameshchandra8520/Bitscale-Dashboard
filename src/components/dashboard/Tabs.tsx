'use client';

import React from 'react';
import { cn } from '@/lib/utils';

const tabs = [
  { id: 'my-grids', label: 'My Grids' },
  { id: 'starred', label: 'Starred' },
] as const;

export type TabId = (typeof tabs)[number]['id'];

interface TabsProps {
  activeTab: TabId;
  onTabChange: (tabId: TabId) => void;
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({ activeTab, onTabChange, className }) => {
  return (
    <div
      data-tour="tabs"
      className={cn(
        'flex max-w-full flex-wrap items-center gap-3 overflow-x-auto whitespace-nowrap text-[13px] font-medium sm:flex-nowrap sm:gap-4 sm:text-sm',
        className
      )}
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={cn(
            'relative pb-2 transition-colors',
            activeTab === tab.id
              ? 'text-gray-900 dark:text-white'
              : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
          )}
        >
          {tab.label}
          {activeTab === tab.id && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-600" />
          )}
        </button>
      ))}
    </div>
  );
};

