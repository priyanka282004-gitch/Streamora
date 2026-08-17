export type MediaType = 'movie' | 'tv';

export interface Genre {
  id: number;
  name: string;
}

export interface Movie {
  id: number;
  title: string;
  original_title?: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  genre_ids?: number[];
  genres?: Genre[];
  popularity: number;
  adult: boolean;
  video?: boolean;
  runtime?: number;
  tagline?: string;
  status?: string;
  original_language?: string;
  media_type?: MediaType;
}

export interface TVShow {
  id: number;
  name: string;
  original_name?: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  first_air_date: string;
  vote_average: number;
  vote_count: number;
  genre_ids?: number[];
  genres?: Genre[];
  popularity: number;
  number_of_seasons?: number;
  number_of_episodes?: number;
  episode_run_time?: number[];
  tagline?: string;
  status?: string;
  original_language?: string;
  media_type?: MediaType;
}

export interface MediaItem {
  id: number;
  title: string; // Unified title (movie title or tv name)
  original_title?: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string; // Unified date (release_date or first_air_date)
  vote_average: number;
  vote_count: number;
  genre_ids?: number[];
  genres?: Genre[];
  popularity: number;
  media_type: MediaType;
  runtime?: number;
  episode_run_time?: number[];
  number_of_seasons?: number;
  number_of_episodes?: number;
  tagline?: string;
  original_language?: string;
}

export interface CastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
  order?: number;
}

export interface Video {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
  official: boolean;
  published_at?: string;
}

export interface TMDBResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export interface MovieDetails extends Movie {
  genres: Genre[];
  runtime: number;
  budget?: number;
  revenue?: number;
  status: string;
  tagline: string;
  production_companies?: Array<{ id: number; name: string; logo_path: string | null }>;
  credits?: {
    cast: CastMember[];
  };
  videos?: {
    results: Video[];
  };
  similar?: TMDBResponse<Movie>;
  recommendations?: TMDBResponse<Movie>;
}

export interface Season {
  id: number;
  name: string;
  overview: string;
  poster_path: string | null;
  season_number: number;
  episode_count: number;
  air_date: string | null;
}

export interface Episode {
  id: number;
  name: string;
  overview: string;
  still_path: string | null;
  vote_average: number;
  episode_number: number;
  season_number: number;
  air_date: string;
}

export interface TVDetails extends TVShow {
  genres: Genre[];
  number_of_seasons: number;
  number_of_episodes: number;
  seasons: Season[];
  status: string;
  tagline: string;
  credits?: {
    cast: CastMember[];
  };
  videos?: {
    results: Video[];
  };
  similar?: TMDBResponse<TVShow>;
  recommendations?: TMDBResponse<TVShow>;
}

export interface FilterState {
  mediaType: 'all' | 'movie' | 'tv';
  genreId: string; // 'all' or genre ID number
  year: string; // 'all' or year (e.g. '2026')
  language: string; // 'all' or language code (e.g. 'ta', 'en')
  minRating: number; // 0 to 10
  sortBy: 'popularity.desc' | 'vote_average.desc' | 'primary_release_date.desc' | 'title.asc';
}

export interface MoodOption {
  id: string;
  name: string;
  emoji: string;
  description: string;
  genreIds: number[];
  color: string;
}
