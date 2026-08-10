import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { MovieCard } from './MovieCard';
import { MediaItem, Movie, TVShow } from '@/types/tmdb';

export interface MovieCarouselProps {
  title: string;
  subtitle?: string;
  items: Array<Movie | TVShow | MediaItem>;
  onOpenTrailer?: (item: MediaItem) => void;
  actionButton?: React.ReactNode;
}

export const MovieCarousel: React.FC<MovieCarouselProps> = ({
  title,
  subtitle,
  items,
  onOpenTrailer,
  actionButton,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -600 : 600;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="flex flex-col gap-4 my-8 relative">
      {/* Section Header */}
      <div className="flex items-end justify-between px-1">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
            {title}
          </h2>
          {subtitle && <p className="text-xs sm:text-sm text-slate-400 font-medium">{subtitle}</p>}
        </div>

        <div className="flex items-center gap-3">
          {actionButton}
          {/* Scroll Chevrons */}
          <div className="hidden sm:flex items-center gap-1.5">
            <button
              onClick={() => scroll('left')}
              aria-label="Scroll left"
              className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              aria-label="Scroll right"
              className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Carousel Track */}
      <div
        ref={scrollRef}
        className="flex items-stretch gap-4 overflow-x-auto scrollbar-none pb-4 pt-1 px-1 snap-x scroll-smooth"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {items.map((item) => (
          <div key={`${item.media_type || 'item'}-${item.id}`} className="w-[170px] sm:w-[220px] shrink-0 snap-start">
            <MovieCard item={item} onOpenTrailer={onOpenTrailer} />
          </div>
        ))}
      </div>
    </section>
  );
};
