import React from 'react';
import { cn } from '@/utils/cn';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
  ariaLabel: string;
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'glass';
  size?: 'sm' | 'md' | 'lg';
  active?: boolean;
}

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, icon, ariaLabel, variant = 'secondary', size = 'md', active = false, ...props }, ref) => {
    const sizes = {
      sm: 'w-8 h-8 p-1.5 text-xs',
      md: 'w-10 h-10 p-2 text-sm',
      lg: 'w-12 h-12 p-3 text-base',
    };

    const variants = {
      primary: 'bg-brand-600 text-white hover:bg-brand-500 shadow-md shadow-brand-600/30',
      secondary: 'bg-slate-800/80 text-slate-200 hover:bg-slate-700 hover:text-white border border-slate-700/50',
      ghost: 'text-slate-400 hover:bg-slate-800/60 hover:text-white',
      outline: 'border border-slate-700 text-slate-300 hover:bg-slate-800/50 hover:text-white',
      glass: 'bg-black/40 backdrop-blur-md text-white hover:bg-black/60 border border-white/10',
    };

    return (
      <button
        ref={ref}
        aria-label={ariaLabel}
        title={ariaLabel}
        className={cn(
          'inline-flex items-center justify-center rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-500 disabled:opacity-50 active:scale-95 shrink-0',
          sizes[size],
          variants[variant],
          active && 'bg-brand-600 text-white border-brand-500 shadow-lg shadow-brand-600/30',
          className
        )}
        {...props}
      >
        {icon}
      </button>
    );
  }
);

IconButton.displayName = 'IconButton';
