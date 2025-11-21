import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CollapsibleProps {
  title: string;
  icon?: React.ReactNode;
  placeholder?: string;
  description?: string;
  children?: React.ReactNode;
  defaultOpen?: boolean;
}

export const Collapsible: React.FC<CollapsibleProps> = ({
  title,
  icon,
  placeholder,
  description,
  children,
  defaultOpen = false,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-gray-200 px-3 dark:border-gray-800">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between py-2.5 text-left transition-colors hover:text-gray-900 dark:hover:text-gray-100"
      >
        <div className="flex items-center gap-3">
          {icon && (
            <div className="text-gray-600 dark:text-gray-400">
              {icon}
            </div>
          )}
          <span className="text-[12px] font-medium text-gray-900 dark:text-white">
            {title}
          </span>
        </div>
        <ChevronDown
          className={cn(
            "h-4 w-4 text-gray-500 transition-transform duration-200",
            isOpen && "rotate-180"
          )}
        />
      </button>
      {description && (
        <p className="-mt-1 pb-2  text-[11px] text-gray-500 dark:text-gray-400">
          {description}
        </p>
      )}
      {isOpen && (
        <div className="pb-3 pl-2 pr-2 animate-slide-in-from-top-2">
          {children || (
            <input
              type="text"
              placeholder={placeholder}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-500"
            />
          )}
        </div>
      )}
    </div>
  );
};

