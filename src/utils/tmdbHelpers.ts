import { MediaItem, Movie, TVShow } from '@/types/tmdb';

const TMDB_IMAGE_BASE_URL = import.meta.env.VITE_TMDB_IMAGE_BASE_URL || 'https://image.tmdb.org/t/p';

// High resolution image fallback SVG data URIs
const POSTER_PLACEHOLDER = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450" viewBox="0 0 300 450"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%25" stop-color="%230F172A"/><stop offset="100%25" stop-color="%23020617"/></linearGradient><linearGradient id="accent" x1="0" y1="0" x2="1" y2="1"><stop offset="0%25" stop-color="%23E11D48"/><stop offset="100%25" stop-color="%239333EA"/></linearGradient></defs><rect width="300" height="450" fill="url(%23g)"/><rect x="16" y="16" width="268" height="418" rx="16" fill="%231E293B" fill-opacity="0.4" stroke="%23334155" stroke-width="1.5"/><circle cx="150" cy="185" r="44" fill="%231E293B" stroke="%23334155" stroke-width="1.5"/><path d="M136 165L174 185L136 205V165Z" fill="url(%23accent)"/><text x="150" y="270" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="14" font-weight="700" fill="%23E2E8F0" text-anchor="middle" letter-spacing="0.5">POSTER UNAVAILABLE</text><text x="150" y="295" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="11" font-weight="600" fill="%2364748B" text-anchor="middle" letter-spacing="1.5">STREAMORA DISCOVERY</text></svg>`;

const BACKDROP_PLACEHOLDER = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720" fill="%230A0C14"><rect width="1280" height="720" fill="%230A0C14"/><rect x="40" y="40" width="1200" height="640" rx="16" fill="%23121624" stroke="%23232A42" stroke-width="2"/><circle cx="640" cy="320" r="60" fill="%231A2035"/><path d="M625 290L670 320L625 350V290Z" fill="%23E11D48"/><text x="640" y="440" font-family="sans-serif" font-size="24" font-weight="700" fill="%2394A3B8" text-anchor="middle">Cinematic Preview Unavailable</text></svg>`;

const PROFILE_PLACEHOLDER = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200" fill="%23121624"><circle cx="100" cy="100" r="100" fill="%23121624"/><circle cx="100" cy="80" r="35" fill="%23232A42"/><path d="M40 170C40 140 65 130 100 130C135 130 160 140 160 170Z" fill="%23232A42"/></svg>`;

export const getImageUrl = (
  path: string | null | undefined,
  size: 'poster' | 'backdrop' | 'profile' | 'original' = 'poster'
): string => {
  if (!path) {
    if (size === 'backdrop') return BACKDROP_PLACEHOLDER;
    if (size === 'profile') return PROFILE_PLACEHOLDER;
    return POSTER_PLACEHOLDER;
  }

  // If path is already a full URL or data URI
  if (path.startsWith('http') || path.startsWith('data:')) {
    return path;
  }

  let sizePath = 'w500';
  if (size === 'backdrop') sizePath = 'w1280';
  if (size === 'profile') sizePath = 'w185';
  if (size === 'original') sizePath = 'original';

  return `${TMDB_IMAGE_BASE_URL}/${sizePath}${path.startsWith('/') ? path : '/' + path}`;
};

export const normalizeMediaItem = (item: Movie | TVShow | MediaItem): MediaItem => {
  const isMovie = 'title' in item;
  const title = 'title' in item && item.title ? item.title : ('name' in item && item.name ? item.name : 'Untitled');
  const release_date = 'release_date' in item && item.release_date ? item.release_date : ('first_air_date' in item && item.first_air_date ? item.first_air_date : '');

  return {
    id: item.id,
    title,
    original_title: 'original_title' in item ? item.original_title : ('original_name' in item ? item.original_name : undefined),
    overview: item.overview || '',
    poster_path: item.poster_path,
    backdrop_path: item.backdrop_path,
    release_date,
    vote_average: item.vote_average || 0,
    vote_count: item.vote_count || 0,
    genre_ids: item.genre_ids || (item.genres ? item.genres.map((g) => g.id) : []),
    genres: item.genres,
    popularity: item.popularity || 0,
    media_type: item.media_type || (isMovie ? 'movie' : 'tv'),
    runtime: 'runtime' in item ? item.runtime : undefined,
    number_of_seasons: 'number_of_seasons' in item ? item.number_of_seasons : undefined,
    number_of_episodes: 'number_of_episodes' in item ? item.number_of_episodes : undefined,
    tagline: item.tagline,
    original_language: item.original_language || 'en',
  };
};

export const deduplicateMediaItems = <T extends { id: number; media_type?: string; poster_path?: string | null }>(items: T[]): T[] => {
  const map = new Map<string, T>();
  for (const item of items) {
    const key = `${item.media_type || 'movie'}_${item.id}`;
    const existing = map.get(key);
    if (!existing) {
      map.set(key, item);
    } else {
      // If the already recorded item lacks a poster_path but the current item has one, prefer the one with a valid poster
      if (!existing.poster_path && item.poster_path) {
        map.set(key, item);
      }
    }
  }
  return Array.from(map.values());
};
