import React, { useState } from 'react';
import { useWatchlist } from '@/context/WatchlistContext';
import { MovieGrid } from '@/components/movie/MovieGrid';
import { EmptyState } from '@/components/common/EmptyState';
import { TrailerModal } from '@/components/common/TrailerModal';
import { MediaItem } from '@/types/tmdb';
import { Bookmark, Filter } from 'lucide-react';

export const WatchlistPage: React.FC = () => {
  const { watchlist, watchlistCount } = useWatchlist();
  const [filterType, setFilterType] = useState<'all' | 'movie' | 'tv'>('all');
  const [selectedTrailerMedia, setSelectedTrailerMedia] = useState<MediaItem | null>(null);

  const filteredWatchlist = watchlist.filter((item) => {
    if (filterType === 'all') return true;
    return item.media_type === filterType;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-brand-400 font-bold text-xs uppercase tracking-widest">
            <Bookmark className="w-4 h-4" />
            <span>Personalized Queue</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            My Watchlist
          </h1>
          <p className="text-sm text-slate-400">
            {watchlistCount === 0
              ? 'Your saved titles will appear here for easy access.'
              : `You have ${watchlistCount} saved title${watchlistCount > 1 ? 's' : ''} in your watchlist.`}
          </p>
        </div>

        {/* Filter Controls */}
        {watchlistCount > 0 && (
          <div className="flex items-center gap-2 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs font-semibold">
            <div className="flex items-center gap-1.5 px-2 text-slate-400">
              <Filter className="w-3.5 h-3.5" />
              <span>Filter:</span>
            </div>
            <button
              onClick={() => setFilterType('all')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                filterType === 'all' ? 'bg-brand-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              All ({watchlistCount})
            </button>
            <button
              onClick={() => setFilterType('movie')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                filterType === 'movie' ? 'bg-brand-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              Movies ({watchlist.filter((i) => i.media_type === 'movie').length})
            </button>
            <button
              onClick={() => setFilterType('tv')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                filterType === 'tv' ? 'bg-brand-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              TV Shows ({watchlist.filter((i) => i.media_type === 'tv').length})
            </button>
          </div>
        )}
      </div>

      {/* Grid or Empty State */}
      {filteredWatchlist.length > 0 ? (
        <MovieGrid items={filteredWatchlist} onOpenTrailer={(item) => setSelectedTrailerMedia(item)} />
      ) : (
        <EmptyState
          icon={<Bookmark className="w-12 h-12 text-brand-400" />}
          title="Your watchlist is waiting"
          description="Discover movies and TV shows you'll love, then click the bookmark icon to save them to your personal queue."
          actionText="Explore Discovery"
          actionLink="/discover"
        />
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
