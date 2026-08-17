import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getTVDetails } from '@/services/tmdb/tv';
import { getImageUrl, normalizeMediaItem } from '@/utils/tmdbHelpers';
import { formatDate, formatRating, formatLanguage, formatTVRuntime } from '@/utils/formatters';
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
import { Play, Bookmark, Heart, Star, Calendar, Tv, Layers, Clock } from 'lucide-react';

export const TVDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const tvId = Number(id) || 1399;

  const [trailerModalOpen, setTrailerModalOpen] = useState(false);

  const { isInWatchlist, toggleWatchlist } = useWatchlist();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { addRecentlyViewed } = useRecentlyViewed();

  const { data: tv, isLoading, isError, refetch } = useQuery({
    queryKey: ['tvDetails', tvId],
    queryFn: () => getTVDetails(tvId),
  });

  useEffect(() => {
    if (tv) {
      addRecentlyViewed(normalizeMediaItem({ ...tv, media_type: 'tv' }));
    }
  }, [tv, addRecentlyViewed]);

  if (isLoading) return <DetailsSkeleton />;
  if (isError || !tv) return <ErrorState onRetry={() => refetch()} />;

  const normalized = normalizeMediaItem({ ...tv, media_type: 'tv' });
  const inWatchlist = isInWatchlist(tv.id, 'tv');
  const inFavorites = isFavorite(tv.id, 'tv');

  const backdropUrl = getImageUrl(tv.backdrop_path, 'backdrop');

  const cast = tv.credits?.cast || [];
  const videos = tv.videos?.results || [];
  const similarTV = tv.similar?.results || tv.recommendations?.results || [];

  return (
    <div className="flex flex-col gap-12 pb-16">
      {/* Backdrop Header */}
      <div className="relative w-full min-h-[480px] sm:min-h-[560px] bg-slate-950 flex items-end">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={backdropUrl}
            alt={tv.name}
            className="w-full h-full object-cover object-center opacity-40 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-dark-bg via-dark-bg/50 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-8 w-full">
          <div className="flex flex-col md:flex-row gap-8 items-start md:items-end">
            <div className="w-48 sm:w-64 md:w-72 aspect-[2/3] rounded-3xl overflow-hidden shadow-2xl border-2 border-slate-700/80 bg-slate-900 shrink-0 mx-auto md:mx-0">
              <PosterImage
                src={tv.poster_path}
                alt={tv.name}
                priority={true}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col gap-4 flex-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 flex-wrap">
                <Badge variant="brand" size="md">
                  TV Series
                </Badge>
                {tv.genres?.map((g) => (
                  <Badge key={g.id} variant="default" size="md">
                    {g.name}
                  </Badge>
                ))}
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
                {tv.name}
              </h1>

              {tv.tagline && (
                <p className="text-base sm:text-lg italic text-slate-300 font-medium font-serif">
                  &ldquo;{tv.tagline}&rdquo;
                </p>
              )}

              <div className="flex items-center justify-center md:justify-start gap-4 text-xs sm:text-sm text-slate-300 flex-wrap">
                <div className="flex items-center gap-1 text-amber-400 bg-black/40 px-3 py-1 rounded-xl border border-amber-400/20 font-bold">
                  <Star className="w-4 h-4 fill-amber-400" />
                  <span className="text-white">{formatRating(tv.vote_average)}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <span>First Aired: {formatDate(tv.first_air_date)}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4 text-slate-400" />
                  <span>{formatTVRuntime(tv.episode_run_time)}</span>
                </div>
                <div className="flex items-center gap-1 font-semibold text-cyan-300">
                  <Layers className="w-4 h-4" />
                  <span>{tv.number_of_seasons} Seasons ({tv.number_of_episodes} Episodes)</span>
                </div>
              </div>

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
        <div className="lg:col-span-2 flex flex-col gap-8">
          <section className="flex flex-col gap-3 p-6 sm:p-8 rounded-3xl bg-dark-card border border-slate-800">
            <h2 className="text-xl font-bold text-white tracking-tight">Overview</h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              {tv.overview || 'No synopsis description is available for this TV series.'}
            </p>
          </section>

          {/* Seasons Breakdown */}
          {tv.seasons && tv.seasons.length > 0 && (
            <section className="flex flex-col gap-4 p-6 sm:p-8 rounded-3xl bg-dark-card border border-slate-800">
              <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                <Tv className="w-5 h-5 text-cyan-400" />
                <span>Seasons Breakdown</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {tv.seasons.map((season) => (
                  <div key={season.id} className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col gap-1">
                    <span className="font-bold text-sm text-white">{season.name}</span>
                    <span className="text-xs text-slate-400">{season.episode_count} Episodes</span>
                    {season.air_date && <span className="text-[11px] text-slate-400">Aired: {formatDate(season.air_date)}</span>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Cast Members */}
          {cast.length > 0 && (
            <section className="flex flex-col gap-4 p-6 sm:p-8 rounded-3xl bg-dark-card border border-slate-800">
              <h2 className="text-xl font-bold text-white tracking-tight">Lead Cast</h2>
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

        {/* Sidebar Info */}
        <div className="flex flex-col gap-6 p-6 sm:p-8 rounded-3xl bg-dark-card border border-slate-800 h-fit">
          <h3 className="text-lg font-bold text-white tracking-tight border-b border-slate-800 pb-3">
            Show Specifications
          </h3>

          <div className="flex flex-col gap-4 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Status</span>
              <span className="font-semibold text-slate-200">{tv.status || 'Ended'}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Seasons</span>
              <span className="font-semibold text-slate-200">{tv.number_of_seasons}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Total Episodes</span>
              <span className="font-semibold text-slate-200">{tv.number_of_episodes}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Episode Runtime</span>
              <span className="font-semibold text-slate-200">{formatTVRuntime(tv.episode_run_time)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Language</span>
              <span className="font-semibold text-slate-200">{formatLanguage(tv.original_language)}</span>
            </div>
          </div>
        </div>
      </div>

      {similarTV.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <MovieCarousel
            title="Similar TV Shows"
            subtitle="Shows you might enjoy next"
            items={similarTV}
          />
        </div>
      )}

      <TrailerModal
        isOpen={trailerModalOpen}
        onClose={() => setTrailerModalOpen(false)}
        title={tv.name}
        mediaId={tv.id}
        mediaType="tv"
        videos={videos}
      />
    </div>
  );
};
