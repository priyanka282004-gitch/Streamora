import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getTrendingAll } from '@/services/tmdb/trending';
import { getTrendingMovies } from '@/services/tmdb/movies';
import { getTrendingTVShows } from '@/services/tmdb/tv';
import { MovieGrid } from '@/components/movie/MovieGrid';
import { SearchSkeleton } from '@/components/common/Skeleton';
import { ErrorState } from '@/components/common/ErrorState';
import { TrailerModal } from '@/components/common/TrailerModal';
import { MediaItem } from '@/types/tmdb';
import { TrendingUp } from 'lucide-react';
import { normalizeMediaItem } from '@/utils/tmdbHelpers';

export const TrendingPage: React.FC = () => {
  const [timeWindow, setTimeWindow] = useState<'day' | 'week'>('week');
  const [category, setCategory] = useState<'all' | 'movie' | 'tv'>('all');
  const [selectedTrailerMedia, setSelectedTrailerMedia] = useState<MediaItem | null>(null);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['trending', category, timeWindow],
    queryFn: async () => {
      if (category === 'movie') {
        const res = await getTrendingMovies(timeWindow);
        return {
          ...res,
          results: res.results.map((m) => normalizeMediaItem({ ...m, media_type: 'movie' })),
        };
      }
      if (category === 'tv') {
        const res = await getTrendingTVShows(timeWindow);
        return {
          ...res,
          results: res.results.map((t) => normalizeMediaItem({ ...t, media_type: 'tv' })),
        };
      }
      return await getTrendingAll(timeWindow);
    },
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-rose-500 font-bold text-xs uppercase tracking-widest">
            <TrendingUp className="w-4 h-4" />
            <span>Real-time Velocity</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Trending Content
          </h1>
          <p className="text-sm text-slate-400">
            See what the world is discovering right now.
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* Time Toggle */}
          <div className="flex items-center p-1 bg-slate-900 rounded-xl border border-slate-800 text-xs font-semibold">
            <button
              onClick={() => setTimeWindow('day')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                timeWindow === 'day' ? 'bg-brand-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              Today
            </button>
            <button
              onClick={() => setTimeWindow('week')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                timeWindow === 'week' ? 'bg-brand-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              This Week
            </button>
          </div>

          {/* Category Toggle */}
          <div className="flex items-center p-1 bg-slate-900 rounded-xl border border-slate-800 text-xs font-semibold">
            <button
              onClick={() => setCategory('all')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                category === 'all' ? 'bg-cyan-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setCategory('movie')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                category === 'movie' ? 'bg-cyan-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              Movies
            </button>
            <button
              onClick={() => setCategory('tv')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                category === 'tv' ? 'bg-cyan-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              TV
            </button>
          </div>
        </div>
      </div>

      {isLoading ? (
        <SearchSkeleton />
      ) : isError ? (
        <ErrorState onRetry={() => refetch()} />
      ) : data && data.results.length > 0 ? (
        <MovieGrid items={data.results} onOpenTrailer={(item) => setSelectedTrailerMedia(item)} />
      ) : (
        <div className="text-center py-12 text-slate-400">No trending items found.</div>
      )}

      {selectedTrailerMedia && (
        <TrailerModal
          isOpen={Boolean(selectedTrailerMedia)}
          onClose={() => setSelectedTrailerMedia(null)}
          title={selectedTrailerMedia.title}
          mediaId={selectedTrailerMedia.id}
          mediaType={selectedTrailerMedia.media_type}
        />
      )}
    </div>
  );
};
