'use client';

import React from 'react';
import { Coins, Menu, Moon, Sun } from 'lucide-react';
import { Avatar } from '@/components/ui/Avatar';
import { IconButton } from '@/components/ui/IconButton';

interface TopNavbarProps {
  onMobileMenuToggle: () => void;
  isDarkMode: boolean;
  onDarkModeToggle: () => void;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({
  onMobileMenuToggle,
  isDarkMode,
  onDarkModeToggle,
}) => {
  return (
    <div className="sticky top-0 z-30 h-[65px] border-b border-gray-200 bg-white/80 backdrop-blur-md dark:border-gray-800 dark:bg-gray-900/80">
      <div className="flex h-full flex-wrap items-center justify-between gap-3 px-4 py-2.5 lg:px-6">
        {/* Left Section */}
        <div className="flex flex-1 items-center gap-3 sm:flex-none">
          <button
            onClick={onMobileMenuToggle}
            className="lg:hidden"
          >
            <Menu className="h-6 w-6" />
          </button>
          <div className="block text-lg font-semibold text-gray-900 dark:text-gray-300 sm:hidden">
            Bitscale
          </div>
        </div>

        {/* Right Section */}
        <div className="flex flex-row items-center justify-end gap-1 sm:flex-none sm:gap-2">
          {/* Credits + Booster Plan Card */}
          <div className="order-1 flex w-fit items-center justify-between rounded-2xl bg-green-50/80 px-3 py-1 text-xs text-green-900 shadow-sm dark:bg-emerald-900/30 dark:text-emerald-100 sm:order-none sm:w-auto sm:gap-4 sm:rounded-full sm:px-4 sm:py-2 sm:text-sm">
            <div className="flex items-center gap-2">
              <Coins className="h-4 w-4 text-green-600 dark:text-emerald-300" />
              <span>
                450000
                <span className="hidden sm:inline">/5500000</span>
              </span>
            </div>
            <button className="hidden rounded-full bg-green-700 px-3 py-1 text-[11px] tracking-wide text-white shadow-inner shadow-green-600/40 transition hover:bg-green-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500/70 dark:bg-emerald-600 dark:hover:bg-emerald-500 sm:inline-block sm:text-xs">
              Booster Plan
            </button>
          </div>

          {/* Dark Mode Toggle */}
          <div className="order-2 sm:order-none">
            <IconButton
              icon={isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              onClick={onDarkModeToggle}
              variant="ghost"
            />
          </div>

          {/* User Avatar */}
          <div className="order-3 sm:order-none">
            <Avatar
              src="https://i.pravatar.cc/80?img=33"
              alt="User avatar"
              fallback="TM"
              size="md"
              className="h-9 w-9 sm:h-10 sm:w-10"
            />
          </div>
        </div>
      </div>
    </div>
  );
};


