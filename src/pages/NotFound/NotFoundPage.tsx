import React from 'react';
import { Link } from 'react-router-dom';
import { Film, Home } from 'lucide-react';
import { Button } from '@/components/common/Button';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-6 my-auto">
      <div className="flex flex-col items-center gap-6 max-w-lg">
        {/* Animated Icon */}
        <div className="w-24 h-24 rounded-3xl bg-slate-900 border border-slate-800 flex items-center justify-center text-brand-500 shadow-2xl animate-pulse">
          <Film className="w-12 h-12" />
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs font-extrabold uppercase tracking-widest text-brand-400">
            Error 404
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
            This scene doesn&apos;t exist.
          </h1>
          <p className="text-sm sm:text-base text-slate-400 mt-1">
            Looks like you&apos;ve wandered off script. The requested page or media asset could not be located.
          </p>
        </div>

        <Link to="/">
          <Button variant="primary" size="lg" leftIcon={<Home className="w-5 h-5" />}>
            Back to Streamora Home
          </Button>
        </Link>
      </div>
    </div>
  );
};
