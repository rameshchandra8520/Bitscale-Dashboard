'use client';

import React, { useState } from 'react';
import { Building2, Users, Plus } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { FindPeopleModal } from '@/components/find-people/FindPeopleModal';

interface WelcomeHeaderProps {
  userName?: string;
  className?: string;
}

export const WelcomeHeader: React.FC<WelcomeHeaderProps> = ({
  userName = 'Tim',
  className,
}) => {
  const [isFindPeopleOpen, setIsFindPeopleOpen] = useState(false);

  return (
    <>
      <div className={cn('mb-6', className)}>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="w-full md:w-2/3 lg:w-3/4">
            <h1 className="text-xl font-bold text-gray-900 dark:text-white md:text-3xl">
              Welcome back, {userName}!
            </h1>
            <p className="mt-1 text-xs text-gray-600 dark:text-gray-400 md:text-sm">
              Here's your daily scoop on Bitscale!
            </p>
          </div>

          <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-center sm:justify-end">
            <Button
              variant="outline"
              className="w-full sm:w-auto"
            >
              <Building2 className="h-4 w-4" />
              <span>Find Companies</span>
            </Button>
            <Button
              variant="outline"
              className="w-full sm:w-auto"
              onClick={() => setIsFindPeopleOpen(true)}
              data-tour="find-people"
            >
              <Users className="h-4 w-4" />
              <span>Find People</span>
            </Button>
            <Button 
              className="w-full sm:w-auto"
              data-tour="new-grid"
            >
              <Plus className="h-4 w-4" />
              <span>New Grid</span>
            </Button>
          </div>
        </div>
      </div>

      <FindPeopleModal 
        open={isFindPeopleOpen} 
        onOpenChange={setIsFindPeopleOpen} 
      />
    </>
  );
};


