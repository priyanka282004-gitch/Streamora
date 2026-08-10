import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from './Button';

export interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Something went wrong',
  message = 'Failed to load movie data. Please check your internet connection or try again.',
  onRetry,
}) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 md:p-12 my-8 bg-rose-950/20 border border-rose-800/40 rounded-3xl gap-4 max-w-lg mx-auto">
      <div className="p-4 rounded-2xl bg-rose-900/40 text-rose-400">
        <AlertTriangle className="w-10 h-10" />
      </div>
      <h3 className="text-xl font-bold text-white tracking-tight">{title}</h3>
      <p className="text-sm text-rose-200/80 leading-relaxed max-w-sm">{message}</p>
      {onRetry && (
        <Button
          variant="secondary"
          size="md"
          onClick={onRetry}
          leftIcon={<RefreshCw className="w-4 h-4" />}
          className="mt-2"
        >
          Try Again
        </Button>
      )}
    </div>
  );
};
