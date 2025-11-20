import React from 'react';
import { CheckCircle2, Circle, ClipboardList } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ChecklistItem {
  id: string;
  label: string;
  completed: boolean;
}

const checklistItems: ChecklistItem[] = [
  { id: '1', label: 'Create your data list', completed: true },
  { id: '2', label: 'Connect an integration', completed: true },
  { id: '3', label: 'Learn about BitAgent', completed: true },
  { id: '4', label: 'Customise waterfall providers', completed: false },
];

export const ChecklistCard: React.FC = () => {
  const completedCount = checklistItems.filter((item) => item.completed).length;
  const totalCount = checklistItems.length;
  const progressPercentage = (completedCount / totalCount) * 100;

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-100 bg-[#ECF6FF] p-3 shadow-[0_14px_30px_rgba(15,70,130,0.12)] transition-all duration-300 hover:shadow-[0_20px_38px_rgba(15,70,130,0.15)] dark:border-slate-800 dark:bg-[radial-gradient(circle_at_top,#1f2937,#0f172a)] dark:shadow-[0_12px_28px_rgba(0,0,0,0.55)]">
      <div className="mb-3 flex items-start justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-blue-600 dark:bg-blue-500/20 dark:text-blue-300">
            <ClipboardList className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Complete product demo</h3>
            <p className="text-xs text-slate-500 dark:text-slate-300">
              92% of users nailed BitScale after this walkthrough
            </p>
          </div>
        </div>
        {/* <div className="text-xs font-semibold text-emerald-600">{Math.round(progressPercentage)}%</div> */}
      </div>

      {/* Progress Bar */}
      <div className="mb-3 flex items-center gap-2">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700/80">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-emerald-400 to-emerald-300 transition-all duration-500 dark:from-emerald-400 dark:via-emerald-500 dark:to-teal-400"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
        <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">{Math.round(progressPercentage)}%</span>
      </div>

      {/* Checklist */}
      <div className="grid gap-1.5 sm:grid-cols-2">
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
        'flex w-full items-center gap-2 rounded-2xl text-left text-sm font-medium text-slate-700 shadow-sm transition hover:border-blue-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-200 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:border-slate-500',
        item.completed && 'text-slate-500 dark:text-slate-400'
      )}
    >
      {item.completed ? (
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-50 text-blue-600 dark:bg-blue-500/20 dark:text-blue-300">
          <CheckCircle2 className="h-4 w-4" />
        </div>
      ) : (
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500">
          <Circle className="h-4 w-4" />
        </div>
      )}
      <span
        className={cn(
          item.completed ? 'text-slate-700 dark:text-slate-300' : 'text-slate-900 dark:text-white',
          'text-sm'
        )}
      >
        {item.label}
      </span>
    </button>
  );
};


