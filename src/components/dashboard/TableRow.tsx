'use client';

import React from 'react';
import {
  Star,
  MoreHorizontal,
  FileText,
  Linkedin,
  Compass,
  Building2,
  Upload,
  Users,
  MapPin,
  Search,
  Percent,
  List,
} from 'lucide-react';
import { Avatar } from '@/components/ui/Avatar';
import { IconButton } from '@/components/ui/IconButton';
import { Dropdown, DropdownItem } from '@/components/ui/Dropdown';
import { cn } from '@/lib/utils';
import type { GridItem } from './GridTable';

interface TableRowProps {
  item: GridItem;
  onStarToggle: () => void;
}

const iconMap: Record<string, React.ElementType> = {
  'file-text': FileText,
  linkedin: Linkedin,
  compass: Compass,
  'building-2': Building2,
  upload: Upload,
  users: Users,
  'map-pin': MapPin,
  search: Search,
  percentage: Percent,
  list: List,
};

export const TableRow: React.FC<TableRowProps> = ({ item, onStarToggle }) => {
  const IconComponent = iconMap[item.icon] || FileText;
  const avatarUrl = `https://i.pravatar.cc/96?u=${encodeURIComponent(item.editorName)}`;

  return (
    <div className="group flex flex-col gap-1 rounded-xl px-2.5 py-2 text-sm transition-colors hover:bg-white dark:hover:bg-gray-800/70 sm:px-3 md:grid md:grid-cols-[auto_minmax(0,1.6fr)_minmax(0,1fr)_140px_52px] md:items-center">
      {/* Primary row */}
      <div className="flex items-center justify-between gap-2 md:col-span-2 md:col-start-1 md:row-start-1">
        <div className="flex flex-1 items-center gap-2.5">
          <button
            onClick={onStarToggle}
            className="rounded-full p-1 transition hover:bg-gray-100 dark:hover:bg-gray-800"
            aria-label={item.starred ? 'Unstar grid' : 'Star grid'}
          >
            <Star
              className={cn(
                'h-4 w-4 transition-colors',
                item.starred
                  ? 'fill-yellow-400 text-yellow-400'
                  : 'text-gray-400 hover:text-yellow-400'
              )}
            />
          </button>
          <div
            className={cn(
              'flex h-8 w-8 items-center justify-center rounded-lg shadow-sm dark:shadow-none',
              item.icon === 'linkedin' && 'bg-blue-100 text-blue-600 dark:bg-blue-900/30',
              item.icon === 'compass' && 'bg-blue-100 text-blue-600 dark:bg-blue-900/30',
              item.icon === 'building-2' && 'bg-orange-100 text-orange-600 dark:bg-orange-900/30',
              item.icon === 'upload' && 'bg-orange-100 text-orange-600 dark:bg-orange-900/30',
              item.icon === 'users' && 'bg-orange-100 text-orange-600 dark:bg-orange-900/30',
              item.icon === 'map-pin' && 'bg-gray-100 text-gray-600 dark:bg-gray-800',
              item.icon === 'search' && 'bg-gray-100 text-gray-600 dark:bg-gray-800',
              item.icon === 'percentage' && 'bg-red-100 text-red-600 dark:bg-red-900/30',
              item.icon === 'list' && 'bg-orange-100 text-orange-600 dark:bg-orange-900/30',
              item.icon === 'file-text' && 'bg-gray-100 text-gray-600 dark:bg-gray-800'
            )}
          >
            <IconComponent className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[13px] font-semibold text-gray-900 dark:text-white sm:text-sm">
                {item.name}
              </span>
              {/* {item.name.includes('Workbook') && (
                <span className="rounded bg-gray-100 px-1.5 py-0.5 text-[11px] text-gray-600 dark:bg-gray-800 dark:text-gray-400">
                  📁
                </span>
              )} */}
            </div>
            <div className="text-[11px] text-gray-500 dark:text-gray-400 md:hidden">
              Last edited {item.lastEdited}
            </div>
          </div>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-1.5 md:hidden">
          <Dropdown
            trigger={
              <IconButton
                icon={<MoreHorizontal className="h-4 w-4" />}
                variant="ghost"
                size="sm"
              />
            }
            align="right"
          >
            <DropdownItem>Edit</DropdownItem>
            <DropdownItem>Duplicate</DropdownItem>
            <DropdownItem>Share</DropdownItem>
            <DropdownItem className="text-red-600 dark:text-red-400">
              Delete
            </DropdownItem>
          </Dropdown>
        </div>
      </div>

      {/* Editor */}
      <div className="hidden items-center gap-1.5 text-xs font-medium text-gray-500 dark:text-gray-400 md:flex md:text-sm">
        <Avatar src={avatarUrl} fallback={item.editorAvatar} size="sm" />
        <span className="truncate">{item.editorName}</span>
      </div>

      {/* Last Edited */}
      <div className="hidden text-xs text-gray-500 dark:text-gray-400 md:block md:text-sm">
        {item.lastEdited}
      </div>

      {/* Actions */}
      <div className="hidden items-center justify-end md:flex">
        <Dropdown
          trigger={
            <IconButton
              icon={<MoreHorizontal className="h-4 w-4" />}
              variant="ghost"
              size="sm"
            />
          }
          align="right"
        >
          <DropdownItem>Edit</DropdownItem>
          <DropdownItem>Duplicate</DropdownItem>
          <DropdownItem>Share</DropdownItem>
          <DropdownItem className="text-red-600 dark:text-red-400">
            Delete
          </DropdownItem>
        </Dropdown>
      </div>

      {/* Mobile meta */}
      <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-gray-500 dark:text-gray-400 md:hidden">
        <Avatar src={avatarUrl} fallback={item.editorAvatar} size="sm" className="h-6 w-6 text-[10px]" />
        <span className="font-medium text-gray-900 dark:text-gray-100">{item.editorName}</span>
      </div>
    </div>
  );
};


