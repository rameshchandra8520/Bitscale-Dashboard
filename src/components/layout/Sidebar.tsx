'use client';

import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Puzzle, 
  FileText, 
  Settings, 
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  ChevronsUpDown,
  ChevronUp
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Avatar } from '@/components/ui/Avatar';

interface SidebarProps {
  isMobileOpen: boolean;
  onMobileClose: () => void;
}

const navigationItems = [
  { icon: LayoutDashboard, label: 'My Dashboard', active: true },
  { icon: BookOpen, label: 'Playbooks', badge: '✏️' },
  { icon: Puzzle, label: 'Integrations' },
];

const otherItems = [
  { icon: FileText, label: 'Documentation' },
  { icon: Settings, label: 'Settings' },
];

const workspaceOptions = [
  { name: 'GTM Spaces', description: 'Primary workspace' },
  { name: 'Sales Ops', description: 'Automation & outreach' },
  { name: 'Marketing Lab', description: 'Campaign experiments' },
];

export const Sidebar: React.FC<SidebarProps> = ({ isMobileOpen, onMobileClose }) => {
  const [isWorkspaceOpen, setIsWorkspaceOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onMobileClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-0 z-50 h-full border-r border-gray-200 bg-white transition-all duration-300 dark:border-gray-800 dark:bg-gray-900',
          isCollapsed ? 'w-16' : 'w-64',
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        <div className="flex h-full flex-col">
          {/* Logo and Close Button */}
          <div className="flex h-[65px] items-center justify-between border-b border-gray-200 px-4 py-2.5 dark:border-gray-800">
            {!isCollapsed && (
              <div className="flex items-center gap-2">
                <div className="text-xl font-bold">Bitscale</div>
              </div>
            )}
            <button
              onClick={onMobileClose}
              className="lg:hidden"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Workspace Dropdown */}
          <div className="relative border-b border-gray-200 p-3 dark:border-gray-800">
            <button
              onClick={() => !isCollapsed && setIsWorkspaceOpen(!isWorkspaceOpen)}
              className={cn(
                'flex w-full items-center gap-3 rounded-lg p-2 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800',
                isCollapsed && 'justify-center'
              )}
            >
              <div className="-mr-1 flex -space-x-4">
                <Avatar
                  src="https://i.pravatar.cc/80?img=47"
                  alt="Sales Ops workspace"
                  fallback="SO"
                  size="sm"
                />
                <Avatar
                  src="https://i.pravatar.cc/80?img=12"
                  alt="GTM Spaces workspace"
                  fallback="GT"
                  size="sm"
                />
              </div>
              {!isCollapsed && (
                <>
                  <div className="flex-1 text-left">
                    <div className="text-sm font-medium">GTM Spaces</div>
                  </div>
                  <ChevronsUpDown
                    className={cn(
                      'h-4 w-4 transition-transform',
                      isWorkspaceOpen && 'rotate-180'
                    )}
                  />
                </>
              )}
            </button>
            {!isCollapsed && isWorkspaceOpen && (
              <div className="absolute left-3 right-3 top-full z-40 mt-3 rounded-2xl border border-gray-200 bg-white p-3 shadow-xl ring-1 ring-black/5 dark:border-gray-700 dark:bg-gray-900">
                <div className="mb-2 text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">
                  Select Workspace
                </div>
                <div className="space-y-1">
                  {workspaceOptions.map((workspace) => (
                    <button
                      key={workspace.name}
                      className="w-full rounded-xl px-3 py-2 text-left transition hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:hover:bg-gray-800"
                    >
                      <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        {workspace.name}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        {workspace.description}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="flex-1 overflow-y-auto p-3">
            {!isCollapsed && (
              <div className="mb-2 px-3 text-xs font-semibold tracking-wide text-gray-500 dark:text-gray-400">
                Home
              </div>
            )}
            <nav className="space-y-1">
              {navigationItems.map((item) => (
                <NavItem
                  key={item.label}
                  icon={item.icon}
                  label={item.label}
                  active={item.active}
                  badge={item.badge}
                  isCollapsed={isCollapsed}
                />
              ))}
            </nav>

            {/* Other Section */}
            <div className="mt-6">
              {!isCollapsed && (
                <div className="mb-2 px-3 text-xs font-semibold tracking-wide text-gray-500 dark:text-gray-400">
                  Other
                </div>
              )}
              <nav className="space-y-1">
                {otherItems.map((item) => (
                  <NavItem
                    key={item.label}
                    icon={item.icon}
                    label={item.label}
                    isCollapsed={isCollapsed}
                  />
                ))}
              </nav>
            </div>
          </div>

          {/* Help Section */}
          <div className="px-1">
            <button
              className={cn(
                'flex w-full items-center justify-between rounded-2xl border border-gray-200 bg-gray-50 p-3 transition hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-900/70 dark:hover:bg-gray-900',
                isCollapsed && 'justify-center'
              )}
            >
              {!isCollapsed && (
                <div className="text-left">
                  <div className="text-base font-semibold tracking-tight text-gray-900 dark:text-gray-100">
                    Bitscale
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">
                    Get Support at Bitscale
                  </div>
                </div>
              )}
              <ChevronUp className="h-4 w-4 text-gray-500" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

interface NavItemProps {
  icon: React.ElementType;
  label: string;
  active?: boolean;
  badge?: string;
  isCollapsed?: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ icon: Icon, label, active, badge, isCollapsed }) => {
  return (
    <button
      className={cn(
        'flex w-full items-center gap-3 rounded-lg p-2 transition-all duration-200',
        active
          ? 'bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400'
          : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800',
        isCollapsed && 'justify-center'
      )}
    >
      <Icon className="h-5 w-5 flex-shrink-0" />
      {!isCollapsed && (
        <>
          <span className="flex-1 text-left text-sm font-medium">{label}</span>
          {badge && <span>{badge}</span>}
          {active && <ChevronRight className="h-4 w-4" />}
        </>
      )}
    </button>
  );
};


