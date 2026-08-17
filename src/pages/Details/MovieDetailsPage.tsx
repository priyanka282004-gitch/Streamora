import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getMovieDetails } from '@/services/tmdb/movies';
import { getImageUrl, normalizeMediaItem } from '@/utils/tmdbHelpers';
import { formatDate, formatRating, formatRuntime, formatCurrency, formatLanguage } from '@/utils/formatters';
import { Button } from '@/components/common/Button';
import { Badge } from '@/components/common/Badge';
import { MovieCarousel } from '@/components/movie/MovieCarousel';
import { DetailsSkeleton } from '@/components/common/Skeleton';
import { ErrorState } from '@/components/common/ErrorState';
import { TrailerModal } from '@/components/common/TrailerModal';
import { PosterImage } from '@/components/common/PosterImage';
import { useWatchlist } from '@/context/WatchlistContext';
import { useFavorites } from '@/context/FavoritesContext';
import { useRecentlyViewed } from '@/hooks/useRecentlyViewed';
import { Play, Bookmark, Heart, Star, Clock, Calendar, DollarSign, UserCheck } from 'lucide-react';
import { MediaItem } from '@/types/tmdb';

export const MovieDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const movieId = Number(id) || 157336;

  const [trailerModalOpen, setTrailerModalOpen] = useState(false);

  const { isInWatchlist, toggleWatchlist } = useWatchlist();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { addRecentlyViewed } = useRecentlyViewed();

  const { data: movie, isLoading, isError, refetch } = useQuery({
    queryKey: ['movieDetails', movieId],
    queryFn: () => getMovieDetails(movieId),
  });

  useEffect(() => {
    if (movie) {
      addRecentlyViewed(normalizeMediaItem({ ...movie, media_type: 'movie' }));
    }
  }, [movie, addRecentlyViewed]);

  if (isLoading) return <DetailsSkeleton />;
  if (isError || !movie) return <ErrorState onRetry={() => refetch()} />;

  const normalized = normalizeMediaItem({ ...movie, media_type: 'movie' });
  const inWatchlist = isInWatchlist(movie.id, 'movie');
  const inFavorites = isFavorite(movie.id, 'movie');

  const backdropUrl = getImageUrl(movie.backdrop_path, 'backdrop');

  const cast = movie.credits?.cast || [];
  const videos = movie.videos?.results || [];
  const similarMovies = movie.similar?.results || movie.recommendations?.results || [];

  return (
    <div className="flex flex-col gap-12 pb-16">
      {/* Backdrop Hero Header */}
      <div className="relative w-full min-h-[480px] sm:min-h-[560px] bg-slate-950 flex items-end">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={backdropUrl}
            alt={movie.title}
            className="w-full h-full object-cover object-center opacity-40 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-dark-bg via-dark-bg/50 to-transparent" />
        </div>

        {/* Content Info Bar */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-8 w-full">
          <div className="flex flex-col md:flex-row gap-8 items-start md:items-end">
            {/* High-res Poster Card */}
            <div className="w-48 sm:w-64 md:w-72 aspect-[2/3] rounded-3xl overflow-hidden shadow-2xl border-2 border-slate-700/80 bg-slate-900 shrink-0 mx-auto md:mx-0">
              <PosterImage
                src={movie.poster_path}
                alt={movie.title}
                priority={true}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Title & Primary Metadata */}
            <div className="flex flex-col gap-4 flex-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 flex-wrap">
                <Badge variant="brand" size="md">
                  Movie
                </Badge>
                {movie.genres?.map((g) => (
                  <Badge key={g.id} variant="default" size="md">
                    {g.name}
                  </Badge>
                ))}
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
                {movie.title}
              </h1>

              {movie.tagline && (
                <p className="text-base sm:text-lg italic text-slate-300 font-medium font-serif">
                  &ldquo;{movie.tagline}&rdquo;
                </p>
              )}

              {/* Stats Bar */}
              <div className="flex items-center justify-center md:justify-start gap-4 text-xs sm:text-sm text-slate-300 flex-wrap">
                <div className="flex items-center gap-1 text-amber-400 bg-black/40 px-3 py-1 rounded-xl border border-amber-400/20 font-bold">
                  <Star className="w-4 h-4 fill-amber-400" />
                  <span className="text-white">{formatRating(movie.vote_average)}</span>
                  <span className="text-slate-400 font-normal text-xs">({movie.vote_count})</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <span>{formatDate(movie.release_date)}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4 text-slate-400" />
                  <span>{formatRuntime(movie.runtime)}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-center md:justify-start gap-3 pt-2 flex-wrap">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => setTrailerModalOpen(true)}
                  leftIcon={<Play className="w-5 h-5 fill-white" />}
                >
                  Watch Trailer
                </Button>

                <Button
                  variant={inWatchlist ? 'secondary' : 'outline'}
                  size="lg"
                  onClick={() => toggleWatchlist(normalized)}
                  leftIcon={<Bookmark className={`w-5 h-5 ${inWatchlist ? 'fill-white' : ''}`} />}
                >
                  {inWatchlist ? 'In Watchlist' : 'Add Watchlist'}
                </Button>

                <Button
                  variant={inFavorites ? 'danger' : 'outline'}
                  size="lg"
                  onClick={() => toggleFavorite(normalized)}
                  leftIcon={<Heart className={`w-5 h-5 ${inFavorites ? 'fill-white' : ''}`} />}
                >
                  {inFavorites ? 'Favorited' : 'Favorite'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Details Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Columns: Overview & Cast */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          {/* Storyline Synopsis */}
          <section className="flex flex-col gap-3 p-6 sm:p-8 rounded-3xl bg-dark-card border border-slate-800">
            <h2 className="text-xl font-bold text-white tracking-tight">Storyline</h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              {movie.overview || 'No synopsis description is available for this title.'}
            </p>
          </section>

          {/* Cast Members */}
          {cast.length > 0 && (
            <section className="flex flex-col gap-4 p-6 sm:p-8 rounded-3xl bg-dark-card border border-slate-800">
              <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-brand-400" />
                <span>Top Cast</span>
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {cast.slice(0, 8).map((actor) => (
                  <div key={actor.id} className="flex flex-col items-center text-center p-3 rounded-2xl bg-slate-900/60 border border-slate-800 gap-2">
                    <img
                      src={getImageUrl(actor.profile_path, 'profile')}
                      alt={actor.name}
                      className="w-16 h-16 rounded-full object-cover shadow-md border border-slate-700"
                    />
                    <div className="flex flex-col">
                      <span className="font-bold text-xs text-white line-clamp-1">{actor.name}</span>
                      <span className="text-[11px] text-slate-400 line-clamp-1">{actor.character}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right 1 Column: Metadata Info Sidebar */}
        <div className="flex flex-col gap-6 p-6 sm:p-8 rounded-3xl bg-dark-card border border-slate-800 h-fit">
          <h3 className="text-lg font-bold text-white tracking-tight border-b border-slate-800 pb-3">
            Production Details
          </h3>

          <div className="flex flex-col gap-4 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Status</span>
              <span className="font-semibold text-slate-200">{movie.status || 'Released'}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Original Language</span>
              <span className="font-semibold text-slate-200">{formatLanguage(movie.original_language)}</span>
            </div>
            {movie.budget !== undefined && movie.budget > 0 && (
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Budget</span>
                <span className="font-semibold text-slate-200 flex items-center gap-1">
                  <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
                  {formatCurrency(movie.budget)}
                </span>
              </div>
            )}
            {movie.revenue !== undefined && movie.revenue > 0 && (
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Box Office Revenue</span>
                <span className="font-semibold text-emerald-400 flex items-center gap-1">
                  <DollarSign className="w-3.5 h-3.5" />
                  {formatCurrency(movie.revenue)}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Similar Movies Carousel */}
      {similarMovies.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <MovieCarousel
            title="You May Also Like"
            subtitle="Recommended movies based on your interest"
            items={similarMovies}
          />
        </div>
      )}

      {/* Trailer Modal */}
      <TrailerModal
        isOpen={trailerModalOpen}
        onClose={() => setTrailerModalOpen(false)}
        title={movie.title}
        mediaId={movie.id}
        mediaType="movie"
        videos={videos}
      />
    </div>
  );
};
