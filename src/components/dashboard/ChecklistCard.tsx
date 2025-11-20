import React from 'react';
import { CheckCircle2, Circle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ChecklistItem {
  id: string;
  label: string;
  completed: boolean;
}

const checklistItems: ChecklistItem[] = [
  { id: '1', label: 'Create your data list', completed: true },
  { id: '2', label: 'Connect an integration', completed: true },
  { id: '3', label: 'Learn about BitAgent', completed: false },
  { id: '4', label: 'Customise waterfall providers', completed: false },
];

export const ChecklistCard: React.FC = () => {
  const completedCount = checklistItems.filter((item) => item.completed).length;
  const totalCount = checklistItems.length;
  const progressPercentage = (completedCount / totalCount) * 100;

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-all duration-300 hover:shadow-md dark:border-gray-800 dark:bg-gray-900">
      <div className="mb-3 flex items-start justify-between">
        <div>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
            Complete product demo
          </h3>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            92% of users nailed BitScale after this walkthrough
          </p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {Math.round(progressPercentage)}%
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4 h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
        <div
          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-500"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>

      {/* Checklist */}
      <div className="space-y-2">
        {checklistItems.map((item) => (
          <ChecklistItemComponent key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

interface ChecklistItemComponentProps {
  item: ChecklistItem;
}

const ChecklistItemComponent: React.FC<ChecklistItemComponentProps> = ({ item }) => {
  return (
    <button
      className={cn(
        'flex w-full items-center gap-3 rounded-lg p-2 text-left transition-colors hover:bg-gray-50 dark:hover:bg-gray-800',
        item.completed && 'opacity-60'
      )}
    >
      {item.completed ? (
        <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-blue-500" />
      ) : (
        <Circle className="h-5 w-5 flex-shrink-0 text-gray-400" />
      )}
      <span
        className={cn(
          'text-sm',
          item.completed
            ? 'text-gray-600 line-through dark:text-gray-400'
            : 'text-gray-900 dark:text-white'
        )}
      >
        {item.label}
      </span>
    </button>
  );
};


