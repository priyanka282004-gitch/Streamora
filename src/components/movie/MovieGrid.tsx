import React from 'react';
import { MovieCard } from './MovieCard';
import { MediaItem, Movie, TVShow } from '@/types/tmdb';

export interface MovieGridProps {
  items: Array<Movie | TVShow | MediaItem>;
  onOpenTrailer?: (item: MediaItem) => void;
  className?: string;
}

export const MovieGrid: React.FC<MovieGridProps> = ({ items, onOpenTrailer, className = '' }) => {
  return (
    <div
      className={`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6 ${className}`}
    >
      {items.map((item) => (
        <MovieCard key={`${item.media_type || 'item'}-${item.id}`} item={item} onOpenTrailer={onOpenTrailer} />
      ))}
    </div>
  );
};
