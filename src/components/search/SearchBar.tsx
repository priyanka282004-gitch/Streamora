import React, { useRef, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onClear?: () => void;
  onSubmit?: (e: React.FormEvent) => void;
  placeholder?: string;
  autoFocus?: boolean;
  className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  onClear,
  onSubmit,
  placeholder = 'What do you want to watch? (e.g. Interstellar, Sci-Fi)...',
  autoFocus = false,
  className,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSubmit) onSubmit(e);
  };

  return (
    <form onSubmit={handleFormSubmit} className={cn('relative w-full max-w-3xl mx-auto', className)}>
      <div className="relative flex items-center w-full">
        {/* Search Icon */}
        <Search className="absolute left-4 w-5 h-5 text-slate-400 pointer-events-none" />

        {/* Input */}
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-label="Search movies and TV shows"
          className="w-full pl-12 pr-12 py-4 rounded-2xl bg-dark-card/90 border border-slate-700/80 text-white placeholder-slate-400 text-base font-medium focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 shadow-xl transition-all"
        />

        {/* Clear Button */}
        {value && (
          <button
            type="button"
            onClick={() => {
              onChange('');
              if (onClear) onClear();
              if (inputRef.current) inputRef.current.focus();
            }}
            aria-label="Clear search input"
            className="absolute right-4 p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </form>
  );
};
