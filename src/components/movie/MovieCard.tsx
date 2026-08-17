import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Heart, Play, Star } from 'lucide-react';
import { MediaItem, Movie, TVShow } from '@/types/tmdb';
import { getImageUrl, normalizeMediaItem } from '@/utils/tmdbHelpers';
import { formatRating, formatYear } from '@/utils/formatters';
import { useWatchlist } from '@/context/WatchlistContext';
import { useFavorites } from '@/context/FavoritesContext';
import { Badge } from '@/components/common/Badge';
import { PosterImage } from '@/components/common/PosterImage';

export interface MovieCardProps {
  item: Movie | TVShow | MediaItem;
  onOpenTrailer?: (item: MediaItem) => void;
  priority?: boolean;
}

export const MovieCard: React.FC<MovieCardProps> = ({ item: rawItem, onOpenTrailer, priority = false }) => {
  const item = normalizeMediaItem(rawItem);
  const { isInWatchlist, toggleWatchlist } = useWatchlist();
  const { isFavorite, toggleFavorite } = useFavorites();

  const inWatchlist = isInWatchlist(item.id, item.media_type);
  const inFavorites = isFavorite(item.id, item.media_type);

  const detailPath = item.media_type === 'movie' ? `/movie/${item.id}` : `/tv/${item.id}`;

  return (
    <div className="group relative flex flex-col w-full rounded-2xl bg-dark-card border border-slate-800/80 overflow-hidden shadow-lg hover:shadow-card-dark hover:border-slate-700 transition-all duration-300 transform hover:-translate-y-1.5 flex-shrink-0">
      {/* Poster Image Container */}
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-slate-900">
        <PosterImage
          src={item.poster_path}
          alt={item.title}
          priority={priority}
          className="w-full h-full"
          imageClassName="group-hover:scale-105 transition-transform duration-500 ease-out"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10 pointer-events-none">
          <div className="flex items-center gap-1.5">
            <Badge variant="glass" size="sm" className="font-semibold text-white uppercase tracking-wider">
              {item.media_type}
            </Badge>
            {item.original_language === 'ta' && (
              <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-500/90 text-slate-950 uppercase tracking-widest shadow-sm">
                TAMIL
              </span>
            )}
          </div>
          <div className="flex items-center gap-1 bg-black/60 backdrop-blur-md text-amber-400 font-mono text-xs px-2 py-1 rounded-md border border-amber-400/20 shadow-md">
            <Star className="w-3 h-3 fill-amber-400" />
            <span className="font-bold text-white">{formatRating(item.vote_average)}</span>
          </div>
        </div>

        {/* Hover Quick Action Layer */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 opacity-0 group-hover:opacity-100 transition-all duration-300 z-20">
          <Link
            to={detailPath}
            className="w-12 h-12 rounded-full bg-brand-600/90 text-white flex items-center justify-center shadow-xl shadow-brand-600/50 hover:scale-110 active:scale-95 transition-transform"
            aria-label={`View details for ${item.title}`}
          >
            <Play className="w-6 h-6 fill-white ml-0.5" />
          </Link>

          <div className="flex items-center gap-2 mt-2">
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleWatchlist(item);
              }}
              aria-label={inWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
              className={`p-2.5 rounded-full backdrop-blur-md border transition-all ${
                inWatchlist
                  ? 'bg-brand-600 text-white border-brand-500 shadow-md'
                  : 'bg-black/60 text-slate-200 border-white/20 hover:bg-black/80 hover:text-white'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${inWatchlist ? 'fill-white' : ''}`} />
            </button>

            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleFavorite(item);
              }}
              aria-label={inFavorites ? 'Remove from Favorites' : 'Add to Favorites'}
              className={`p-2.5 rounded-full backdrop-blur-md border transition-all ${
                inFavorites
                  ? 'bg-rose-600 text-white border-rose-500 shadow-md'
                  : 'bg-black/60 text-slate-200 border-white/20 hover:bg-black/80 hover:text-white'
              }`}
            >
              <Heart className={`w-4 h-4 ${inFavorites ? 'fill-white' : ''}`} />
            </button>

            {onOpenTrailer && (
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onOpenTrailer(item);
                }}
                title="Watch Trailer"
                className="p-2.5 rounded-full bg-black/60 backdrop-blur-md text-cyan-300 border border-cyan-400/30 hover:bg-black/80 hover:border-cyan-400 transition-all"
              >
                <Play className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Card Info Details */}
      <div className="p-4 flex flex-col gap-1.5 flex-1 justify-between">
        <Link to={detailPath} className="group-hover:text-brand-400 transition-colors focus:outline-none focus:underline">
          <h3 className="font-bold text-slate-100 text-base line-clamp-1 leading-snug tracking-tight">
            {item.title}
          </h3>
        </Link>
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>{formatYear(item.release_date)}</span>
          {item.runtime ? <span>{item.runtime}m</span> : item.number_of_seasons ? <span>{item.number_of_seasons} Season{item.number_of_seasons > 1 ? 's' : ''}</span> : null}
        </div>
      </div>
    </div>
  );
};
