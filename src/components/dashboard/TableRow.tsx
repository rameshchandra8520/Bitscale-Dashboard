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

  return (
    <div className="group grid grid-cols-1 gap-2.5 px-3 py-2.5 text-sm transition-colors hover:bg-white dark:hover:bg-gray-800/70 sm:px-4 sm:py-3 md:grid-cols-[auto_minmax(0,1.6fr)_minmax(0,1fr)_140px_52px] md:items-center">
      {/* Icon and Star */}
      <div className="flex items-center gap-2.5">
        <button
          onClick={onStarToggle}
          className="transition-transform hover:scale-110"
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
            'flex h-7 w-7 items-center justify-center rounded-lg',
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
      </div>

      {/* Name */}
      <div className="md:col-span-1">
        <div className="flex items-center gap-2">
          <span className="text-[13px] text-gray-900 dark:text-white sm:text-sm">
            {item.name}
          </span>
          {item.name.includes('Workbook') && (
            <span className="rounded bg-gray-100 px-1 py-0.5 text-[11px] text-gray-600 dark:bg-gray-800 dark:text-gray-400">
              📁
            </span>
          )}
        </div>
      </div>

      {/* Editor */}
      <div className="flex items-center gap-2 text-xs font-medium text-gray-500 dark:text-gray-400 sm:text-sm">
        <Avatar fallback={item.editorAvatar} size="sm" />
        <span>{item.editorName}</span>
      </div>

      {/* Last Edited */}
      <div className="text-xs text-gray-500 dark:text-gray-400 sm:text-sm">
        {item.lastEdited}
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end">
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
  );
};


