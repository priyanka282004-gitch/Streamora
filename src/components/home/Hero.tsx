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

  const backdropUrl = getImageUrl(item.backdrop_path || item.poster_path, 'backdrop');
  const detailPath = item.media_type === 'movie' ? `/movie/${item.id}` : `/tv/${item.id}`;

  return (
    <div className="relative w-full min-h-[550px] sm:min-h-[620px] lg:h-[80vh] lg:max-h-[800px] rounded-3xl overflow-hidden shadow-2xl border border-slate-800/60 my-6 bg-slate-950 flex flex-col justify-end group">
      {/* Cinematic Backdrop Image */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={backdropUrl}
          alt={item.title}
          className="w-full h-full object-cover object-center scale-105 group-hover:scale-100 transition-transform duration-1000 ease-out"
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
        {/* Layered Gradient Overlays for Maximum Legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-bg via-dark-bg/40 to-transparent" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 p-6 sm:p-10 lg:p-14 max-w-3xl flex flex-col gap-4 animate-fade-in">
        {/* Trending Tag & Media Type */}
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="brand" size="md" className="font-extrabold tracking-wider uppercase">
            🔥 Trending Now
          </Badge>
          <Badge variant="glass" size="md" className="uppercase font-semibold">
            {item.media_type}
          </Badge>
          {item.genre_ids && item.genre_ids.length > 0 && (
            <Badge variant="default" size="md">
              {getGenreName(item.genre_ids[0])}
            </Badge>
          )}
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] drop-shadow-lg">
          {item.title}
        </h1>

        {/* Meta Stats Row */}
        <div className="flex items-center gap-4 text-xs sm:text-sm text-slate-300 font-medium flex-wrap">
          <div className="flex items-center gap-1 text-amber-400 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-lg border border-amber-400/20">
            <Star className="w-4 h-4 fill-amber-400" />
            <span className="font-bold text-white">{formatRating(item.vote_average)}</span>
          </div>
          <span>•</span>
          <span>{formatYear(item.release_date)}</span>
          {item.runtime && (
            <>
              <span>•</span>
              <span>{item.runtime} minutes</span>
            </>
          )}
        </div>

        {/* Overview Synopsis */}
        <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed line-clamp-3 max-w-2xl font-normal drop-shadow">
          {item.overview}
        </p>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 pt-2 flex-wrap">
          <Button
            variant="primary"
            size="lg"
            onClick={() => onOpenTrailer(item)}
            leftIcon={<Play className="w-5 h-5 fill-white" />}
          >
            Watch Trailer
          </Button>

          <Button
            variant={inWatchlist ? 'secondary' : 'outline'}
            size="lg"
            onClick={() => toggleWatchlist(item)}
            leftIcon={<Bookmark className={`w-5 h-5 ${inWatchlist ? 'fill-white' : ''}`} />}
          >
            {inWatchlist ? 'In Watchlist' : 'Add Watchlist'}
          </Button>

          <Link to={detailPath}>
            <Button
              variant="ghost"
              size="lg"
              leftIcon={<Info className="w-5 h-5" />}
              className="text-slate-200 hover:text-white"
            >
              Details
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
