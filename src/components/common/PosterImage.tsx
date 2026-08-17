import React, { useState } from 'react';
import { Film } from 'lucide-react';
import { getImageUrl } from '@/utils/tmdbHelpers';

export interface PosterImageProps {
  src?: string | null;
  alt: string;
  className?: string;
  imageClassName?: string;
  size?: 'poster' | 'backdrop' | 'profile' | 'original';
  priority?: boolean;
}

export const PosterImage: React.FC<PosterImageProps> = ({
  src,
  alt,
  className = '',
  imageClassName = '',
  size = 'poster',
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // If src is missing, null, or empty string, immediately show fallback
  const isMissing = !src || src.trim() === '' || src === 'null' || src === 'undefined';
  const resolvedUrl = !isMissing ? getImageUrl(src, size) : null;
  const isFallback = isMissing || hasError;

  if (isFallback) {
    return (
      <div
        className={`relative w-full h-full min-h-[120px] bg-slate-900/90 border border-slate-800 flex flex-col items-center justify-center p-4 text-center select-none overflow-hidden ${className}`}
        role="img"
        aria-label={`${alt} - Poster Unavailable`}
      >
        <div className="p-3 sm:p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700/60 text-slate-400 mb-2 shadow-inner">
          <Film className="w-6 h-6 sm:w-8 sm:h-8 text-brand-500/80" />
        </div>
        <span className="text-[11px] sm:text-xs font-bold text-slate-300 uppercase tracking-wider line-clamp-2 px-1">
          {alt || 'POSTER UNAVAILABLE'}
        </span>
        <span className="text-[9px] sm:text-[10px] font-semibold text-slate-500 uppercase tracking-widest mt-1">
          POSTER UNAVAILABLE
        </span>
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full overflow-hidden bg-slate-900 ${className}`}>
      <img
        src={resolvedUrl!}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover object-center transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${imageClassName}`}
      />
      {!loaded && (
        <div className="absolute inset-0 bg-slate-900/80 animate-pulse flex items-center justify-center">
          <Film className="w-6 h-6 text-slate-700 animate-pulse" />
        </div>
      )}
    </div>
  );
};
