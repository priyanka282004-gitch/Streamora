import React from 'react';
import { cn } from '@/utils/cn';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'brand' | 'accent' | 'outline' | 'glass';
  size?: 'sm' | 'md';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'md',
  className,
}) => {
  const baseStyles = 'inline-flex items-center font-medium rounded-md tracking-wide';

  const sizes = {
    sm: 'text-[10px] px-2 py-0.5',
    md: 'text-xs px-2.5 py-1',
  };

  const variants = {
    default: 'bg-slate-800 text-slate-300 border border-slate-700/60 dark:bg-slate-800/80 dark:text-slate-200',
    brand: 'bg-brand-600/20 text-brand-400 border border-brand-500/30 font-semibold',
    accent: 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold',
    outline: 'border border-slate-600 text-slate-400',
    glass: 'bg-black/40 backdrop-blur-md text-white border border-white/10',
  };

  return <span className={cn(baseStyles, sizes[size], variants[variant], className)}>{children}</span>;
};
