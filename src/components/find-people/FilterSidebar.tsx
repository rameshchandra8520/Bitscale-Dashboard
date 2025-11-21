import React from 'react';
import { Search, Globe, MapPin, Users, Briefcase, Eye, ChevronDown, X, PersonStanding, UserPen } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Collapsible } from '@/components/ui/Collapsible';

interface FilterSidebarProps {
  onClose?: () => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({ onClose }) => {
  const filterItems = [
    {
      title: 'Job Title',
      icon: <Briefcase className="h-4 w-4" />,
      description: 'E.g: Manager, Software Engineer',
      placeholder: 'Type job titles',
    },
    {
      title: 'Company Website',
      icon: <Globe className="h-4 w-4" />,
      description: 'Eg: Google.com, LinkedIn.com',
      placeholder: 'Enter website',
    },
    {
      title: 'Person Location',
      icon: <MapPin className="h-4 w-4" />,
      description: 'Eg: London, Great New York City',
      placeholder: 'Search cities',
    },
    {
      title: 'Company Location',
      icon: <MapPin className="h-4 w-4" />,
      description: 'Eg: United States, UAE',
      placeholder: 'Search regions',
    },
    {
      title: 'Company Headcount',
      icon: <Users className="h-4 w-4" />,
      description: 'Eg: 11-50 , 10000+',
      placeholder: 'Enter range',
    },
    {
      title: 'Management Level',
      icon: <Briefcase className="h-4 w-4" />,
      description: 'Eg: Owner, Founder',
      placeholder: 'Enter roles',
    },
  ];

  return (
    <div className="flex h-full w-[300px] flex-col border-r border-gray-200 bg-white text-[13px] dark:border-gray-800 dark:bg-gray-900">
      {/* Scrollable Filter Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Header / Saved Search */}
        <div className="border-b border-gray-200 px-4 py-4 dark:border-gray-800">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Find People</h2>
            <div className="flex items-center gap-2">
              <button className="inline-flex items-center justify-center gap-1.5 rounded-full border border-gray-200 bg-white px-3 py-1 text-[11px] font-medium text-gray-700 transition hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200">
                <span>Saved Search</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              {onClose && (
                <button
                  className="rounded-full p-1 text-gray-500 transition hover:bg-gray-100 lg:hidden"
                  onClick={onClose}
                  aria-label="Close filters"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* People Keyword */}
        <div className="border-b border-gray-200 py-4 px-3 dark:border-gray-800">
          <div className="mb-2 flex items-center gap-2">
            <UserPen className="h-4 w-4 text-gray-600 dark:text-gray-400" />
            <span className="text-[13px] font-medium text-gray-900 dark:text-white">
              People Keyword
            </span>
          </div>
          <div className="flex items-center">
            
          <Search className="h-4 w-4 text-gray-400" />
          <Input
            placeholder="Enter single keyword here..."
            className="border-0 border-b border-gray-200 bg-transparent px-2 pb-1.5 text-[13px] focus:border-b-blue-500 focus:ring-0 dark:border-gray-700 dark:bg-transparent"
            />
            </div>
        </div>

        {/* Collapsible Sections */}
        <div className="divide-y divide-transparent">
          {filterItems.map((item) => (
            <Collapsible
              key={item.title}
              title={item.title}
              icon={item.icon}
              description={item.description}
              placeholder={item.placeholder}
            />
          ))}
        </div>
      </div>

      {/* Bottom Buttons - Fixed */}
      <div className="border-t border-gray-200 bg-white px-3 py-3 dark:border-gray-800 dark:bg-gray-900">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            className="flex-1 border-gray-200 bg-gray-100 text-gray-700 hover:bg-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
              />
            </svg>
            <span className="text-[10px]">Save Search</span>
          </Button>
          <Button
            className="flex-1 bg-gray-900 text-white hover:bg-gray-800 dark:bg-white dark:text-gray-900"
          >
            <Eye className="h-4 w-4" />
            <span className="text-[10px]">Preview Result</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

