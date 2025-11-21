import React from 'react';
import { cn } from '@/lib/utils';

interface AvatarProps {
  src?: string;
  alt?: string;
  fallback?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt = 'Avatar',
  fallback,
  size = 'md',
  className,
}) => {
  const sizeClasses = {
    sm: 'h-8 w-8 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-12 w-12 text-base',
  };

  return (
    <div
      className={cn(
        'relative inline-flex items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white font-medium overflow-hidden aspect-square',
        sizeClasses[size],
        className
      )}
      style={{ aspectRatio: '1 / 1' }}
    >
      {src ? (
        <img src={src} alt={alt} className="h-full w-full object-cover rounded-full" />
      ) : (
        <span>{fallback || alt.slice(0, 2).toUpperCase()}</span>
      )}
    </div>
  );
};


