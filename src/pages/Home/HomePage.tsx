import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getTrendingAll } from '@/services/tmdb/trending';
import { getPopularMovies, fetchHomeSpotlightMedia } from '@/services/tmdb/movies';
import { getPopularTVShows } from '@/services/tmdb/tv';
import { Hero } from '@/components/home/Hero';
import { MovieCarousel } from '@/components/movie/MovieCarousel';
import { MoodDiscovery } from '@/components/home/MoodDiscovery';
import { TrailerModal } from '@/components/common/TrailerModal';
import { HeroSkeleton, MovieCardSkeleton } from '@/components/common/Skeleton';
import { ErrorState } from '@/components/common/ErrorState';
import { MediaItem } from '@/types/tmdb';
import { ALL_GENRES, GENRE_ICONS } from '@/constants/genres';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, Clock } from 'lucide-react';
import { useRecentlyViewed } from '@/hooks/useRecentlyViewed';
import { Button } from '@/components/common/Button';
import { deduplicateMediaItems } from '@/utils/tmdbHelpers';

export const HomePage: React.FC = () => {
  const [selectedTrailerMedia, setSelectedTrailerMedia] = useState<MediaItem | null>(null);

  const { recentlyViewed } = useRecentlyViewed();

  // Parallel Fetch for Hero (Dune: Part Two) & Spotlight Featured Cards (Oppenheimer, Interstellar, The Batman)
  const {
    data: spotlightData,
    isLoading: isSpotlightLoading,
    isError: isSpotlightError,
  } = useQuery({
    queryKey: ['homeSpotlightMedia'],
    queryFn: () => fetchHomeSpotlightMedia(),
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 30,
  });

  // Discovery Queries using TanStack Query
  const {
    data: trendingData,
    isLoading: isTrendingLoading,
    isError: isTrendingError,
    refetch: refetchTrending,
  } = useQuery({
    queryKey: ['trendingAll', 'week'],
    queryFn: () => getTrendingAll('week'),
  });

  const { data: popularMoviesData, isLoading: isMoviesLoading } = useQuery({
    queryKey: ['popularMovies'],
    queryFn: () => getPopularMovies(1),
  });

  const { data: popularTVData, isLoading: isTVLoading } = useQuery({
    queryKey: ['popularTV'],
    queryFn: () => getPopularTVShows(1),
  });

  const heroItem = spotlightData?.heroMovie;

  const trendingItems = deduplicateMediaItems(
    (trendingData?.results || []).filter((item) => item.id !== heroItem?.id)
  );
  const popularMoviesItems = deduplicateMediaItems(
    (popularMoviesData?.results || []).filter((item) => item.id !== heroItem?.id)
  );
  const popularTVItems = deduplicateMediaItems(popularTVData?.results || []);

  if (isTrendingError && isSpotlightError) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16">
        <ErrorState onRetry={() => refetchTrending()} />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
      {/* Hero Banner (Single Static Banner) */}
      {isSpotlightLoading || !heroItem ? (
        <HeroSkeleton />
      ) : (
        <Hero item={heroItem} onOpenTrailer={(item) => setSelectedTrailerMedia(item)} />
      )}

      {/* Continue Exploring (Recently Viewed) */}
      {recentlyViewed.length > 0 && (
        <section className="my-4">
          <MovieCarousel
            title="Continue Exploring"
            subtitle="Pick up where you left off"
            items={deduplicateMediaItems(recentlyViewed)}
            onOpenTrailer={(item) => setSelectedTrailerMedia(item)}
          />
        </section>
      )}

      {/* Trending This Week */}
      {isTrendingLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <MovieCardSkeleton key={i} />
          ))}
        </div>
      ) : (
        trendingItems.length > 0 && (
          <MovieCarousel
            title="Trending This Week"
            subtitle="The most talked-about movies & TV shows across the globe"
            items={trendingItems}
            onOpenTrailer={(item) => setSelectedTrailerMedia(item)}
            actionButton={
              <Link to="/trending" className="text-xs font-semibold text-brand-400 hover:text-brand-300 flex items-center gap-1">
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            }
          />
        )
      )}

      {/* Popular Movies */}
      {isMoviesLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <MovieCardSkeleton key={i} />
          ))}
        </div>
      ) : (
        popularMoviesItems.length > 0 && (
          <MovieCarousel
            title="Popular Movies"
            subtitle="Critically acclaimed and blockbuster films"
            items={popularMoviesItems}
            onOpenTrailer={(item) => setSelectedTrailerMedia(item)}
            actionButton={
              <Link to="/movies" className="text-xs font-semibold text-brand-400 hover:text-brand-300 flex items-center gap-1">
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            }
          />
        )
      )}

      {/* Popular TV Shows */}
      {isTVLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <MovieCardSkeleton key={i} />
          ))}
        </div>
      ) : (
        popularTVItems.length > 0 && (
          <MovieCarousel
            title="Popular TV Shows"
            subtitle="Top binge-worthy series and trending TV shows"
            items={popularTVItems}
            onOpenTrailer={(item) => setSelectedTrailerMedia(item)}
            actionButton={
              <Link to="/tv-shows" className="text-xs font-semibold text-brand-400 hover:text-brand-300 flex items-center gap-1">
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            }
          />
        )
      )}

      {/* Mood Discovery Feature */}
      <MoodDiscovery excludeId={heroItem?.id} onOpenTrailer={(item) => setSelectedTrailerMedia(item)} />

      {/* Genre Grid Quick Explorer */}
      <section className="my-8 flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-brand-500" />
            <span>Explore by Genre</span>
          </h2>
          <p className="text-sm text-slate-400">Dive into your favorite genre categories</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {ALL_GENRES.slice(0, 12).map((genre) => (
            <Link
              key={genre.id}
              to={`/discover?genre=${genre.id}`}
              className="p-3.5 rounded-2xl bg-dark-card/90 hover:bg-slate-800 border border-slate-800 hover:border-brand-500/50 flex flex-col items-center justify-center gap-1.5 text-center transition-all duration-200 shadow-md group hover:-translate-y-1 hover:shadow-brand-500/10"
            >
              <span className="text-xl group-hover:scale-125 transition-transform duration-200">
                {GENRE_ICONS[genre.name] || '🎬'}
              </span>
              <span className="font-semibold text-xs text-slate-200 group-hover:text-white transition-colors">
                {genre.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Portfolio CTA */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-900/60 via-purple-950/60 to-slate-900 border border-brand-500/30 p-8 sm:p-12 text-center flex flex-col items-center gap-4 my-8 shadow-2xl">
        <div className="p-3 rounded-2xl bg-brand-600/20 text-brand-400 border border-brand-500/30">
          <Clock className="w-8 h-8" />
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight max-w-xl">
          Build Your Ultimate Personal Watchlist
        </h2>
        <p className="text-sm sm:text-base text-slate-300 max-w-md leading-relaxed">
          Never forget what to watch next. Save movies and TV shows to your local watchlist with one click.
        </p>
        <Link to="/discover">
          <Button variant="primary" size="lg" className="mt-2">
            Start Discovering Now
          </Button>
        </Link>
      </section>

      {/* Trailer Modal */}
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
