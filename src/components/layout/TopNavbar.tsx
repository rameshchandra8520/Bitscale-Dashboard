'use client';

import React from 'react';
import { Coins, Menu, Moon, Sun, User, Settings, HelpCircle, LogOut, ChevronRight } from 'lucide-react';
import { Avatar } from '@/components/ui/Avatar';
import { IconButton } from '@/components/ui/IconButton';
import { Dropdown, DropdownItem } from '@/components/ui/Dropdown';
import { cn } from '@/lib/utils';

interface TopNavbarProps {
  onMobileMenuToggle: () => void;
  isDarkMode: boolean;
  onDarkModeToggle: () => void;
  onStartTour?: () => void;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({
  onMobileMenuToggle,
  isDarkMode,
  onDarkModeToggle,
  onStartTour,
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
          <div className="order-2 sm:order-none" data-tour="darkmode-toggle">
            <IconButton
              icon={isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              onClick={onDarkModeToggle}
              variant="ghost"
            />
          </div>

          {/* User Avatar */}
          <div className="order-3 sm:order-none" data-tour="profile-menu">
            <Dropdown
              trigger={
                <button
                  className="relative inline-flex items-center justify-center rounded-full transition-all duration-200 hover:ring-2 hover:ring-gray-200 dark:hover:ring-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
                  aria-label="Open user menu"
                >
                  <Avatar
                    src="https://i.pravatar.cc/80?img=33"
                    alt="User avatar"
                    fallback="TM"
                    size="md"
                    className="h-9 w-9 cursor-pointer sm:h-10 sm:w-10 flex-shrink-0"
                  />
                </button>
              }
              align="right"
              className="min-w-[280px]"
            >
              {/* Profile Header */}
              <div className="border-b border-gray-100 px-4 py-3 dark:border-gray-700">
                <div className="flex items-center gap-3">
                  <Avatar
                    src="https://i.pravatar.cc/80?img=33"
                    alt="User avatar"
                    fallback="TM"
                    size="md"
                    className="h-12 w-12"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                      Yash Sharma
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                      yash@bitscale.ai
                    </p>
                  </div>
                </div>
              </div>

              {/* Menu Items */}
              <div className="py-1">
                <DropdownItem
                  className="flex items-center justify-between px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <User className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                    <span>Profile</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-gray-400" />
                </DropdownItem>

                <DropdownItem
                  className="flex items-center justify-between px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Settings className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                    <span>Settings</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-gray-400" />
                </DropdownItem>

                <DropdownItem
                  className="flex items-center justify-between px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                    <span>Help & Support</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-gray-400" />
                </DropdownItem>

                {onStartTour && (
                  <DropdownItem
                    onClick={onStartTour}
                    className="flex items-center justify-between px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700/50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <HelpCircle className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                      <span>Replay Tutorial</span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-gray-400" />
                  </DropdownItem>
                )}
              </div>

              {/* Sign Out */}
              <div className="border-t border-gray-100 px-1 py-1 dark:border-gray-700">
                <DropdownItem
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Sign out</span>
                </DropdownItem>
              </div>
            </Dropdown>
          </div>
        </div>
      </div>
    </div>
  );
};


