import React from 'react';
import { Film } from 'lucide-react';
import { Button } from './Button';
import { Link } from 'react-router-dom';

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  actionText?: string;
  actionLink?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = <Film className="w-12 h-12 text-slate-500" />,
  title,
  description,
  actionText,
  actionLink,
  onAction,
}) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 md:p-12 my-8 bg-dark-card/50 border border-slate-800 rounded-3xl gap-4 max-w-lg mx-auto">
      <div className="p-4 rounded-2xl bg-slate-800/60">{icon}</div>
      <h3 className="text-xl font-bold text-white tracking-tight">{title}</h3>
      <p className="text-sm text-slate-400 leading-relaxed max-w-sm">{description}</p>
      {(actionText && (actionLink || onAction)) && (
        <div className="mt-2">
          {actionLink ? (
            <Link to={actionLink}>
              <Button variant="primary" size="md">
                {actionText}
              </Button>
            </Link>
          ) : (
            <Button variant="primary" size="md" onClick={onAction}>
              {actionText}
            </Button>
          )}
        </div>
      )}
    </div>
  );
};
