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
    <div className="sticky top-0 z-30 border-b border-gray-200 bg-white/80 backdrop-blur-md dark:border-gray-800 dark:bg-gray-900/80">
      <div className="flex items-center justify-between px-4 py-2.5 lg:px-6">
        {/* Left Section */}
        <div className="flex items-center gap-4">
          <button
            onClick={onMobileMenuToggle}
            className="lg:hidden"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3">
          {/* Credits + Booster Plan Card */}
          <div className="hidden items-center gap-4 rounded-full bg-green-50 px-4 py-2 text-sm text-green-900 shadow-[0_4px_12px_rgba(16,185,129,0.15)] dark:bg-emerald-900/40 dark:text-emerald-100 sm:flex">
            <div className="flex items-center gap-2">
              <Coins className="h-4 w-4 text-green-600 dark:text-emerald-300" />
              <span>450000/5500000</span>
            </div>
            <button className="rounded-full bg-green-700 px-3 py-1 text-xs tracking-wide text-white shadow-inner shadow-green-600/40 transition hover:bg-green-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500/70 dark:bg-emerald-600 dark:hover:bg-emerald-500">
              Booster Plan
            </button>
          </div>

          {/* Dark Mode Toggle */}
          <IconButton
            icon={isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            onClick={onDarkModeToggle}
            variant="ghost"
          />

          {/* User Avatar */}
          <Avatar
            src="https://i.pravatar.cc/80?img=33"
            alt="User avatar"
            fallback="TM"
            size="md"
          />
        </div>
      </div>
    </div>
  );
};


