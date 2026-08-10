import React from 'react';
import { Star } from 'lucide-react';
import { formatRating } from '@/utils/formatters';
import { cn } from '@/utils/cn';

export interface RatingProps {
  rating: number;
  voteCount?: number;
  size?: 'sm' | 'md' | 'lg';
  showCount?: boolean;
  className?: string;
}

export const Rating: React.FC<RatingProps> = ({
  rating,
  voteCount,
  size = 'md',
  showCount = false,
  className,
}) => {
  const iconSizes = {
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  const textSizes = {
    sm: 'text-xs',
    md: 'text-sm font-semibold',
    lg: 'text-base font-bold',
  };

  return (
    <div className={cn('inline-flex items-center gap-1.5 text-amber-400', className)}>
      <Star className={cn('fill-amber-400 shrink-0', iconSizes[size])} />
      <span className={cn('text-white dark:text-slate-100 font-mono tracking-tight', textSizes[size])}>
        {formatRating(rating)}
      </span>
      {showCount && voteCount !== undefined && (
        <span className="text-xs text-slate-400 font-normal">({voteCount.toLocaleString()})</span>
      )}
    </div>
  );
};
