import React, { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { discoverMedia } from '@/services/tmdb/discover';
import { FilterState, MediaItem } from '@/types/tmdb';
import { ALL_GENRES, LANGUAGES } from '@/constants/genres';
import { MovieGrid } from '@/components/movie/MovieGrid';
import { SearchSkeleton } from '@/components/common/Skeleton';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { TrailerModal } from '@/components/common/TrailerModal';
import { Compass, Filter, RotateCcw } from 'lucide-react';
import { Button } from '@/components/common/Button';

export const DiscoverPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters: FilterState = useMemo(() => {
    return {
      mediaType: (searchParams.get('type') as 'all' | 'movie' | 'tv') || 'all',
      genreId: searchParams.get('genre') || 'all',
      year: searchParams.get('year') || 'all',
      language: searchParams.get('language') || searchParams.get('lang') || 'all',
      minRating: Number(searchParams.get('rating') || '0'),
      sortBy:
        (searchParams.get('sort') as FilterState['sortBy']) || 'popularity.desc',
    };
  }, [searchParams]);

  const updateFilter = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (key === 'language' || key === 'lang') {
      newParams.delete('lang');
      if (value === 'all' || value === '') {
        newParams.delete('language');
      } else {
        newParams.set('language', value);
      }
    } else if (value === 'all' || value === '0') {
      newParams.delete(key);
    } else {
      newParams.set(key, value);
    }
    setSearchParams(newParams);
  };

  const resetFilters = () => {
    setSearchParams(new URLSearchParams());
  };

  const [selectedTrailerMedia, setSelectedTrailerMedia] = React.useState<MediaItem | null>(null);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['discover', filters],
    queryFn: () => discoverMedia(filters),
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-brand-400 font-bold text-xs uppercase tracking-widest">
          <Compass className="w-4 h-4" />
          <span>Advanced Discovery</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Discover Movies & TV Shows
        </h1>
        <p className="text-sm text-slate-400">
          Filter by content type, genre, release year, minimum rating, and language.
        </p>
      </div>

      {/* Filter Control Bar */}
      <div className="p-6 rounded-3xl bg-dark-card border border-slate-800 shadow-xl flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
          <div className="flex items-center gap-2 text-slate-200 font-bold text-sm">
            <Filter className="w-4 h-4 text-brand-500" />
            <span>Filter Controls</span>
          </div>
          <button
            onClick={resetFilters}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Filters</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {/* Content Type */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Type</label>
            <select
              value={filters.mediaType}
              onChange={(e) => updateFilter('type', e.target.value)}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 text-sm font-medium focus:ring-2 focus:ring-brand-500 focus:outline-none"
            >
              <option value="all">All Content</option>
              <option value="movie">Movies Only</option>
              <option value="tv">TV Shows Only</option>
            </select>
          </div>

          {/* Genre */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Genre</label>
            <select
              value={filters.genreId}
              onChange={(e) => updateFilter('genre', e.target.value)}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 text-sm font-medium focus:ring-2 focus:ring-brand-500 focus:outline-none"
            >
              <option value="all">All Genres</option>
              {ALL_GENRES.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name}
                </option>
              ))}
            </select>
          </div>

          {/* Year */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Year</label>
            <select
              value={filters.year}
              onChange={(e) => updateFilter('year', e.target.value)}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 text-sm font-medium focus:ring-2 focus:ring-brand-500 focus:outline-none"
            >
              <option value="all">All Years</option>
              <option value="2026">2026</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
              <option value="2022">2022</option>
              <option value="2020">2020s</option>
              <option value="2010">2010s</option>
            </select>
          </div>

          {/* Rating */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Min Rating</label>
            <select
              value={filters.minRating}
              onChange={(e) => updateFilter('rating', e.target.value)}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 text-sm font-medium focus:ring-2 focus:ring-brand-500 focus:outline-none"
            >
              <option value="0">Any Rating</option>
              <option value="7">7.0+ Rated</option>
              <option value="8">8.0+ Top Rated</option>
            </select>
          </div>

          {/* Language */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Language</label>
            <select
              value={filters.language}
              onChange={(e) => updateFilter('language', e.target.value)}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 text-sm font-medium focus:ring-2 focus:ring-brand-500 focus:outline-none"
            >
              <option value="all">All Languages</option>
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.name}
                </option>
              ))}
            </select>
          </div>

          {/* Sort By */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Sort By</label>
            <select
              value={filters.sortBy}
              onChange={(e) => updateFilter('sort', e.target.value)}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 text-sm font-medium focus:ring-2 focus:ring-brand-500 focus:outline-none"
            >
              <option value="popularity.desc">Most Popular</option>
              <option value="vote_average.desc">Highest Rated</option>
              <option value="primary_release_date.desc">Release Date</option>
              <option value="title.asc">Title A-Z</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Section */}
      {isLoading ? (
        <SearchSkeleton />
      ) : isError ? (
        <ErrorState onRetry={() => refetch()} />
      ) : data && data.results.length > 0 ? (
        <div className="flex flex-col gap-4">
          <p className="text-xs font-semibold text-slate-400">
            Showing {data.results.length} discovery results
          </p>
          <MovieGrid items={data.results} onOpenTrailer={(item) => setSelectedTrailerMedia(item)} />
        </div>
      ) : (
        <EmptyState
          title="No titles match your filter criteria"
          description="Try relaxing your filters or selecting a different genre or release year."
          actionText="Reset Filters"
          onAction={resetFilters}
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
