import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { searchMulti } from '@/services/tmdb/search';
import { useDebounce } from '@/hooks/useDebounce';
import { SearchBar } from '@/components/search/SearchBar';
import { MovieGrid } from '@/components/movie/MovieGrid';
import { SearchSkeleton } from '@/components/common/Skeleton';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { TrailerModal } from '@/components/common/TrailerModal';
import { MediaItem } from '@/types/tmdb';
import { LANGUAGES } from '@/constants/genres';
import { Search as SearchIcon, History, Trash2, Sparkles, Globe } from 'lucide-react';

const RECENT_SEARCHES_KEY = 'streamora_recent_searches';

export const SearchPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialLang = searchParams.get('language') || searchParams.get('lang') || 'all';

  const [searchTerm, setSearchTerm] = useState<string>(initialQuery);
  const [selectedLanguage, setSelectedLanguage] = useState<string>(initialLang);
  const debouncedQuery = useDebounce(searchTerm, 350);

  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(RECENT_SEARCHES_KEY);
      return saved ? JSON.parse(saved) : ['Superman', 'Leo', 'Interstellar', 'Inception', 'Stranger Things'];
    } catch {
      return [];
    }
  });

  const [selectedTrailerMedia, setSelectedTrailerMedia] = useState<MediaItem | null>(null);

  // Sync debounced search and language to URL query parameters
  useEffect(() => {
    const newParams = new URLSearchParams();
    if (debouncedQuery.trim()) {
      newParams.set('q', debouncedQuery.trim());
    }
    if (selectedLanguage && selectedLanguage !== 'all') {
      newParams.set('language', selectedLanguage);
    }
    setSearchParams(newParams, { replace: true });
  }, [debouncedQuery, selectedLanguage, setSearchParams]);

  // Save to recent searches when query is valid
  useEffect(() => {
    if (debouncedQuery.trim().length >= 2) {
      setRecentSearches((prev) => {
        const filtered = prev.filter((item) => item.toLowerCase() !== debouncedQuery.trim().toLowerCase());
        const updated = [debouncedQuery.trim(), ...filtered].slice(0, 8);
        localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updated));
        return updated;
      });
    }
  }, [debouncedQuery]);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['search', debouncedQuery, selectedLanguage],
    queryFn: () => searchMulti(debouncedQuery, 1, selectedLanguage),
    enabled: debouncedQuery.trim().length > 0,
  });

  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem(RECENT_SEARCHES_KEY);
  };

  const prominentLanguages = [
    { code: 'all', name: 'All Languages' },
    ...LANGUAGES.slice(0, 6),
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
      {/* Search Header */}
      <div className="flex flex-col items-center text-center gap-3">
        <div className="p-3 rounded-2xl bg-brand-600/20 text-brand-400 border border-brand-500/30">
          <SearchIcon className="w-8 h-8" />
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Search Streamora
        </h1>
        <p className="text-sm text-slate-400 max-w-md">
          Find movies, TV shows, current 2026 releases, and global cinema instantly.
        </p>

        {/* Live SearchBar Input */}
        <div className="w-full mt-4">
          <SearchBar
            value={searchTerm}
            onChange={(val) => setSearchTerm(val)}
            onClear={() => setSearchTerm('')}
            autoFocus
          />
        </div>

        {/* Language Filter Chips */}
        <div className="flex items-center justify-center gap-2 flex-wrap mt-2">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold mr-1">
            <Globe className="w-3.5 h-3.5 text-brand-400" />
            <span>Language:</span>
          </div>
          {prominentLanguages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setSelectedLanguage(lang.code)}
              className={`px-3 py-1 rounded-xl text-xs font-semibold transition-all ${
                selectedLanguage === lang.code
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-600/30 border border-brand-500'
                  : 'bg-slate-900/80 text-slate-300 border border-slate-800 hover:border-slate-700 hover:text-white'
              }`}
            >
              {lang.name}
            </button>
          ))}
        </div>
      </div>

      {/* Recent Searches Pills (When input is empty) */}
      {!debouncedQuery && recentSearches.length > 0 && (
        <div className="max-w-3xl mx-auto w-full flex flex-col gap-3 p-6 rounded-3xl bg-dark-card border border-slate-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-300 font-bold text-xs uppercase tracking-wider">
              <History className="w-4 h-4 text-cyan-400" />
              <span>Recent Searches</span>
            </div>
            <button
              onClick={clearRecentSearches}
              className="text-xs text-slate-400 hover:text-rose-400 flex items-center gap-1 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear History</span>
            </button>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {recentSearches.map((queryText, index) => (
              <button
                key={index}
                onClick={() => setSearchTerm(queryText)}
                className="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700/80 text-xs font-semibold text-slate-200 hover:bg-brand-600 hover:text-white hover:border-brand-500 transition-all active:scale-95"
              >
                {queryText}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Quick Search Suggestions when empty */}
      {!debouncedQuery && (
        <div className="max-w-3xl mx-auto w-full flex flex-col gap-3">
          <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Popular Suggestions</span>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {['Superman', 'Leo', 'Interstellar', 'Inception', 'The Dark Knight', 'Stranger Things', 'Vikram', 'Breaking Bad'].map(
              (suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => setSearchTerm(suggestion)}
                  className="px-3.5 py-2 rounded-xl bg-slate-800/60 border border-slate-700/50 text-xs text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
                >
                  {suggestion}
                </button>
              )
            )}
          </div>
        </div>
      )}

      {/* Search Results */}
      {debouncedQuery && (
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-lg font-bold text-white">
              Search Results for &quot;<span className="text-brand-400">{debouncedQuery}</span>&quot;
              {selectedLanguage !== 'all' && (
                <span className="ml-2 text-xs font-semibold text-cyan-400 bg-cyan-950/60 px-2.5 py-1 rounded-lg border border-cyan-800/50 uppercase">
                  {LANGUAGES.find((l) => l.code === selectedLanguage)?.name || selectedLanguage}
                </span>
              )}
            </h2>
            {data && (
              <span className="text-xs font-semibold text-slate-400">
                Found {data.total_results} matching titles
              </span>
            )}
          </div>

          {isLoading ? (
            <SearchSkeleton />
          ) : isError ? (
            <ErrorState onRetry={() => refetch()} />
          ) : data && data.results.length > 0 ? (
            <MovieGrid items={data.results} onOpenTrailer={(item) => setSelectedTrailerMedia(item)} />
          ) : (
            <EmptyState
              title={`No results found for "${debouncedQuery}"`}
              description="We couldn't find any movies or TV shows matching your search query. Try checking spelling, selecting 'All Languages', or using broader keywords."
              actionText="Clear Search"
              onAction={() => {
                setSearchTerm('');
                setSelectedLanguage('all');
              }}
            />
          )}
        </div>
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
