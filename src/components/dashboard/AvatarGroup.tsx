import React from 'react';
import { Avatar } from '@/components/ui/Avatar';
import { cn } from '@/lib/utils';

interface AvatarGroupProps {
  avatars: Array<{ src?: string; fallback: string; alt?: string }>;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const AvatarGroup: React.FC<AvatarGroupProps> = ({
  avatars,
  max = 3,
  size = 'sm',
  className,
}) => {
  const displayAvatars = avatars.slice(0, max);
  const remainingCount = Math.max(0, avatars.length - max);

  return (
    <div className={cn('flex -space-x-2', className)}>
      {displayAvatars.map((avatar, index) => (
        <div
          key={index}
          className="ring-2 ring-white dark:ring-gray-900"
          style={{ zIndex: displayAvatars.length - index }}
        >
          <Avatar {...avatar} size={size} />
        </div>
      ))}
      {remainingCount > 0 && (
        <div
          className="ring-2 ring-white dark:ring-gray-900"
          style={{ zIndex: 0 }}
        >
          <Avatar fallback={`+${remainingCount}`} size={size} />
        </div>
      )}
    </div>
  );
};


