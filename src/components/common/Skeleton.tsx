import React from 'react';
import { cn } from '@/utils/cn';

export const Skeleton: React.FC<{ className?: string }> = ({ className }) => (
  <div className={cn('animate-pulse bg-slate-800/80 rounded-xl', className)} />
);

export const MovieCardSkeleton: React.FC = () => (
  <div className="flex flex-col gap-3 w-full">
    <div className="relative aspect-[2/3] w-full rounded-2xl overflow-hidden bg-slate-800/80 animate-pulse" />
    <div className="flex flex-col gap-2">
      <Skeleton className="h-4 w-3/4" />
      <div className="flex items-center justify-between">
        <Skeleton className="h-3 w-1/4" />
        <Skeleton className="h-3 w-1/3" />
      </div>
    </div>
  </div>
);

export const HeroSkeleton: React.FC = () => (
  <div className="relative w-full h-[70vh] min-h-[500px] max-h-[750px] bg-slate-900 animate-pulse overflow-hidden rounded-3xl p-8 flex flex-col justify-end gap-4">
    <Skeleton className="h-6 w-32" />
    <Skeleton className="h-12 w-2/3 max-w-lg" />
    <Skeleton className="h-4 w-1/2 max-w-md" />
    <Skeleton className="h-16 w-3/4 max-w-xl" />
    <div className="flex gap-4 mt-4">
      <Skeleton className="h-12 w-36 rounded-xl" />
      <Skeleton className="h-12 w-44 rounded-xl" />
    </div>
  </div>
);

export const DetailsSkeleton: React.FC = () => (
  <div className="min-h-screen pt-24 pb-16 px-4 md:px-8 max-w-7xl mx-auto flex flex-col gap-8">
    <div className="flex flex-col md:flex-row gap-8">
      <Skeleton className="w-full md:w-80 aspect-[2/3] rounded-2xl shrink-0" />
      <div className="flex-1 flex flex-col gap-4">
        <Skeleton className="h-10 w-3/4" />
        <Skeleton className="h-6 w-1/2" />
        <Skeleton className="h-20 w-full" />
        <div className="flex gap-4 mt-4">
          <Skeleton className="h-12 w-40" />
          <Skeleton className="h-12 w-40" />
        </div>
      </div>
    </div>
  </div>
);

export const SearchSkeleton: React.FC = () => (
  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
    {Array.from({ length: 10 }).map((_, i) => (
      <MovieCardSkeleton key={i} />
    ))}
  </div>
);
