import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getPopularMovies, getTrendingMovies, getTopRatedMovies, getUpcomingMovies } from '@/services/tmdb/movies';
import { MovieCarousel } from '@/components/movie/MovieCarousel';
import { Hero } from '@/components/home/Hero';
import { HeroSkeleton, MovieCardSkeleton } from '@/components/common/Skeleton';
import { TrailerModal } from '@/components/common/TrailerModal';
import { MediaItem } from '@/types/tmdb';
import { normalizeMediaItem } from '@/utils/tmdbHelpers';
import { Film } from 'lucide-react';

export const MoviesPage: React.FC = () => {
  const [selectedTrailerMedia, setSelectedTrailerMedia] = useState<MediaItem | null>(null);

  const { data: trending, isLoading: isTrendingLoading } = useQuery({
    queryKey: ['trendingMovies'],
    queryFn: () => getTrendingMovies('week'),
  });

  const { data: popular, isLoading: isPopularLoading } = useQuery({
    queryKey: ['popularMoviesList'],
    queryFn: () => getPopularMovies(1),
  });

  const { data: topRated } = useQuery({
    queryKey: ['topRatedMovies'],
    queryFn: () => getTopRatedMovies(1),
  });

  const { data: upcoming } = useQuery({
    queryKey: ['upcomingMovies'],
    queryFn: () => getUpcomingMovies(1),
  });

  const featuredMovie = trending?.results[0] ? normalizeMediaItem(trending.results[0]) : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-brand-400 font-bold text-xs uppercase tracking-widest">
          <Film className="w-4 h-4" />
          <span>Cinematic Cinema</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Explore Movies
        </h1>
        <p className="text-sm text-slate-400">
          Discover blockbusters, top rated classics, and upcoming theatrical releases.
        </p>
      </div>

      {isTrendingLoading || !featuredMovie ? (
        <HeroSkeleton />
      ) : (
        <Hero item={featuredMovie} onOpenTrailer={(item) => setSelectedTrailerMedia(item)} />
      )}

      {/* Trending Movies */}
      {isTrendingLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <MovieCardSkeleton key={i} />
          ))}
        </div>
      ) : (
        trending && (
          <MovieCarousel
            title="Trending Movies"
            subtitle="The highest grossing & most watched movies this week"
            items={trending.results}
            onOpenTrailer={(item) => setSelectedTrailerMedia(item)}
          />
        )
      )}

      {/* Popular Movies */}
      {isPopularLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <MovieCardSkeleton key={i} />
          ))}
        </div>
      ) : (
        popular && (
          <MovieCarousel
            title="Popular Movies"
            subtitle="Crowd favorites loved by audiences"
            items={popular.results}
            onOpenTrailer={(item) => setSelectedTrailerMedia(item)}
          />
        )
      )}

      {/* Top Rated Movies */}
      {topRated && (
        <MovieCarousel
          title="Top Rated Movies"
          subtitle="Highest user-rated films of all time"
          items={topRated.results}
          onOpenTrailer={(item) => setSelectedTrailerMedia(item)}
        />
      )}

      {/* Upcoming Movies */}
      {upcoming && (
        <MovieCarousel
          title="Upcoming In Theatres"
          subtitle="Coming soon to cinema screens"
          items={upcoming.results}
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
