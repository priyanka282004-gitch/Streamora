import { Genre } from '@/types/tmdb';

export const MOVIE_GENRES: Genre[] = [
  { id: 28, name: 'Action' },
  { id: 12, name: 'Adventure' },
  { id: 16, name: 'Animation' },
  { id: 35, name: 'Comedy' },
  { id: 80, name: 'Crime' },
  { id: 99, name: 'Documentary' },
  { id: 18, name: 'Drama' },
  { id: 10751, name: 'Family' },
  { id: 14, name: 'Fantasy' },
  { id: 36, name: 'History' },
  { id: 27, name: 'Horror' },
  { id: 10402, name: 'Music' },
  { id: 9648, name: 'Mystery' },
  { id: 10749, name: 'Romance' },
  { id: 878, name: 'Science Fiction' },
  { id: 10770, name: 'TV Movie' },
  { id: 53, name: 'Thriller' },
  { id: 10752, name: 'War' },
  { id: 37, name: 'Western' },
];

export const TV_GENRES: Genre[] = [
  { id: 10759, name: 'Action & Adventure' },
  { id: 16, name: 'Animation' },
  { id: 35, name: 'Comedy' },
  { id: 80, name: 'Crime' },
  { id: 99, name: 'Documentary' },
  { id: 18, name: 'Drama' },
  { id: 10751, name: 'Family' },
  { id: 10762, name: 'Kids' },
  { id: 9648, name: 'Mystery' },
  { id: 10763, name: 'News' },
  { id: 10764, name: 'Reality' },
  { id: 10765, name: 'Sci-Fi & Fantasy' },
  { id: 10766, name: 'Soap' },
  { id: 10767, name: 'Talk' },
  { id: 10768, name: 'War & Politics' },
  { id: 37, name: 'Western' },
];

export const ALL_GENRES: Genre[] = Array.from(
  new Map(
    [...MOVIE_GENRES, ...TV_GENRES].map((genre) => [genre.id, genre])
  ).values()
);

export const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'ta', name: 'Tamil (தமிழ்)' },
  { code: 'hi', name: 'Hindi (हिन्दी)' },
  { code: 'te', name: 'Telugu (తెలుగు)' },
  { code: 'ml', name: 'Malayalam (മലയാളം)' },
  { code: 'kn', name: 'Kannada (ಕನ್ನಡ)' },
  { code: 'es', name: 'Spanish (Español)' },
  { code: 'fr', name: 'French (Français)' },
  { code: 'de', name: 'German (Deutsch)' },
  { code: 'ja', name: 'Japanese (日本語)' },
  { code: 'ko', name: 'Korean (한국어)' },
  { code: 'it', name: 'Italian (Italiano)' },
  { code: 'zh', name: 'Chinese (中文)' },
];

export const GENRE_ICONS: Record<string, string> = {
  Action: '💥',
  Adventure: '🗺️',
  Animation: '🎨',
  Comedy: '🎭',
  Crime: '🕵️',
  Documentary: '📹',
  Drama: '🎬',
  Family: '👨‍👩‍👧',
  Fantasy: '🔮',
  History: '📜',
  Horror: '👻',
  Music: '🎵',
  Mystery: '🔍',
  Romance: '💖',
  'Science Fiction': '🚀',
  'Sci-Fi & Fantasy': '🪐',
  'Action & Adventure': '🏹',
  'TV Movie': '📺',
  Thriller: '⚡',
  War: '⚔️',
  Western: '🤠',
};

export const getGenreName = (genreId: number): string => {
  const genre = ALL_GENRES.find((g) => g.id === genreId);
  return genre ? genre.name : 'Unknown';
};

