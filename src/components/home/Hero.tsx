import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Bookmark, Info, Star } from 'lucide-react';
import { MediaItem } from '@/types/tmdb';
import { getImageUrl } from '@/utils/tmdbHelpers';
import { formatRating, formatYear } from '@/utils/formatters';
import { Button } from '@/components/common/Button';
import { Badge } from '@/components/common/Badge';
import { useWatchlist } from '@/context/WatchlistContext';
import { getGenreName } from '@/constants/genres';

export interface HeroProps {
  item: MediaItem;
  onOpenTrailer: (item: MediaItem) => void;
}

export const Hero: React.FC<HeroProps> = ({ item, onOpenTrailer }) => {
  const { isInWatchlist, toggleWatchlist } = useWatchlist();
  const inWatchlist = isInWatchlist(item.id, item.media_type);

  const backdropUrl = getImageUrl(item.backdrop_path || item.poster_path, 'original');
  const detailPath = item.media_type === 'movie' ? `/movie/${item.id}` : `/tv/${item.id}`;

  return (
    <div className="relative w-full min-h-[520px] sm:min-h-[580px] lg:h-[72vh] lg:max-h-[700px] rounded-3xl overflow-hidden shadow-2xl border border-slate-800/60 my-2 bg-slate-950 flex flex-col justify-center group">
      {/* Cinematic Backdrop Image */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={backdropUrl}
          alt={item.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center sm:object-[center_25%] transition-transform duration-1000 ease-out filter brightness-100 contrast-105"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            const posterSrc = getImageUrl(item.poster_path, 'poster');
            if (item.poster_path && target.src !== posterSrc) {
              target.src = posterSrc;
            } else {
              target.src = getImageUrl(null, 'backdrop');
            }
          }}
        />
        {/* Layered Gradient Overlays for Cinematic Contrast and Text Legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 sm:via-slate-950/75 lg:via-slate-950/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/60 to-transparent" />
      </div>

      {/* Content Container (Vertically Centered) */}
      <div className="relative z-10 p-6 sm:p-10 lg:p-14 max-w-2xl flex flex-col gap-4 animate-fade-in">
        {/* Trending Tag & Media Type & Genre */}
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="brand" size="md" className="font-extrabold tracking-wider uppercase shadow-md shadow-brand-500/20">
            🔥 TRENDING NOW
          </Badge>
          <Badge variant="glass" size="md" className="uppercase font-semibold tracking-wide">
            {item.media_type || 'MOVIE'}
          </Badge>
          {((item.genres && item.genres.length > 0 && item.genres[0].name) || (item.genre_ids && item.genre_ids.length > 0)) && (
            <Badge variant="default" size="md" className="font-medium bg-slate-800/80 text-slate-200 border-slate-700">
              {item.genres && item.genres.length > 0 ? item.genres[0].name : getGenreName(item.genre_ids![0])}
            </Badge>
          )}
        </div>

        {/* Title */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.05] drop-shadow-2xl">
          {item.title}
        </h1>

        {/* Meta Stats Row */}
        <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300 font-medium flex-wrap">
          <div className="flex items-center gap-1.5 text-amber-400 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-lg border border-amber-400/30 shadow-md">
            <Star className="w-4 h-4 fill-amber-400" />
            <span className="font-bold text-white">
              {item.vote_average && item.vote_average > 0 ? formatRating(item.vote_average) : 'Rating pending'}
            </span>
          </div>
          <span className="text-slate-500 font-bold">•</span>
          <span className="font-semibold text-slate-200">{formatYear(item.release_date) || '2026'}</span>
          <span className="text-slate-500 font-bold">•</span>
          <span className="text-slate-300">
            {item.runtime
              ? typeof item.runtime === 'number'
                ? Math.floor(item.runtime / 60) > 0
                  ? `${Math.floor(item.runtime / 60)}h ${item.runtime % 60}m`
                  : `${item.runtime}m`
                : item.runtime
              : 'N/A'}
          </span>
          <span className="text-slate-500 font-bold">•</span>
          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-cyan-400 border border-cyan-500/30 uppercase tracking-widest">
            ULTRA HD
          </span>
          {item.original_language && item.original_language !== 'en' && (
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-amber-400 border border-amber-500/30 uppercase tracking-widest">
              {item.original_language === 'ta' ? 'TAMIL' : item.original_language.toUpperCase()}
            </span>
          )}
        </div>

        {/* Short Overview Synopsis */}
        <p className="text-sm sm:text-base text-slate-300/95 leading-relaxed line-clamp-3 max-w-xl font-normal drop-shadow">
          {item.overview}
        </p>

        {/* Prominent Action Buttons */}
        <div className="flex items-center gap-3 pt-2 flex-wrap">
          <Button
            variant="primary"
            size="lg"
            onClick={() => onOpenTrailer(item)}
            leftIcon={<Play className="w-5 h-5 fill-white ml-0.5" />}
            className="shadow-xl shadow-brand-600/40 hover:shadow-brand-600/60 transform hover:-translate-y-0.5 transition-all text-sm sm:text-base px-6 py-3 font-bold"
          >
            Watch Trailer
          </Button>

          <Link to={detailPath}>
            <Button
              variant="outline"
              size="lg"
              leftIcon={<Info className="w-5 h-5" />}
              className="bg-slate-900/60 backdrop-blur-md border-slate-700 text-slate-200 hover:text-white hover:bg-slate-800 text-sm sm:text-base px-5 py-3 font-semibold"
            >
              More Details
            </Button>
          </Link>

          <Button
            variant={inWatchlist ? 'secondary' : 'ghost'}
            size="lg"
            onClick={() => toggleWatchlist(item)}
            leftIcon={<Bookmark className={`w-5 h-5 ${inWatchlist ? 'fill-white' : ''}`} />}
            className="text-slate-300 hover:text-white text-sm sm:text-base px-4 py-3"
            title={inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
          >
            {inWatchlist ? 'Saved' : 'Watchlist'}
          </Button>
        </div>
      </div>
    </div>
  );
};
