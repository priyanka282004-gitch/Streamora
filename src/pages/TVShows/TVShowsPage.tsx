import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getPopularTVShows, getTrendingTVShows, getTopRatedTVShows, getAiringTodayTVShows } from '@/services/tmdb/tv';
import { MovieCarousel } from '@/components/movie/MovieCarousel';
import { Hero } from '@/components/home/Hero';
import { HeroSkeleton, MovieCardSkeleton } from '@/components/common/Skeleton';
import { TrailerModal } from '@/components/common/TrailerModal';
import { MediaItem } from '@/types/tmdb';
import { normalizeMediaItem } from '@/utils/tmdbHelpers';
import { Tv } from 'lucide-react';

export const TVShowsPage: React.FC = () => {
  const [selectedTrailerMedia, setSelectedTrailerMedia] = useState<MediaItem | null>(null);

  const { data: trending, isLoading: isTrendingLoading } = useQuery({
    queryKey: ['trendingTV'],
    queryFn: () => getTrendingTVShows('week'),
  });

  const { data: popular, isLoading: isPopularLoading } = useQuery({
    queryKey: ['popularTVList'],
    queryFn: () => getPopularTVShows(1),
  });

  const { data: topRated } = useQuery({
    queryKey: ['topRatedTV'],
    queryFn: () => getTopRatedTVShows(1),
  });

  const { data: airingToday } = useQuery({
    queryKey: ['airingTodayTV'],
    queryFn: () => getAiringTodayTVShows(1),
  });

  const featuredTV = trending?.results[0] ? normalizeMediaItem(trending.results[0]) : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs uppercase tracking-widest">
          <Tv className="w-4 h-4" />
          <span>Television & Series</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Explore TV Shows
        </h1>
        <p className="text-sm text-slate-400">
          Discover binge-worthy drama series, hilarious sitcoms, and acclaimed television sagas.
        </p>
      </div>

      {isTrendingLoading || !featuredTV ? (
        <HeroSkeleton />
      ) : (
        <Hero item={featuredTV} onOpenTrailer={(item) => setSelectedTrailerMedia(item)} />
      )}

      {/* Trending TV */}
      {isTrendingLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <MovieCardSkeleton key={i} />
          ))}
        </div>
      ) : (
        trending && (
          <MovieCarousel
            title="Trending TV Shows"
            subtitle="The most streamed series this week"
            items={trending.results}
            onOpenTrailer={(item) => setSelectedTrailerMedia(item)}
          />
        )
      )}

      {/* Popular TV */}
      {isPopularLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <MovieCardSkeleton key={i} />
          ))}
        </div>
      ) : (
        popular && (
          <MovieCarousel
            title="Popular TV Series"
            subtitle="Global audience favorites"
            items={popular.results}
            onOpenTrailer={(item) => setSelectedTrailerMedia(item)}
          />
        )
      )}

      {/* Top Rated TV */}
      {topRated && (
        <MovieCarousel
          title="Top Rated TV Shows"
          subtitle="Highest critically acclaimed television shows"
          items={topRated.results}
          onOpenTrailer={(item) => setSelectedTrailerMedia(item)}
        />
      )}

      {/* Airing Today */}
      {airingToday && (
        <MovieCarousel
          title="Airing Today"
          subtitle="Fresh episodes broadcasting today"
          items={airingToday.results}
          onOpenTrailer={(item) => setSelectedTrailerMedia(item)}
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
