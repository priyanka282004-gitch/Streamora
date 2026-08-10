import { fetchTMDB, isApiKeyValid } from './client';
import { Movie, MovieDetails, TMDBResponse } from '@/types/tmdb';
import { MOCK_MOVIES } from './mockData';

export const getNowPlayingMovies = async (page = 1): Promise<TMDBResponse<Movie>> => {
  if (!isApiKeyValid()) {
    return { page: 1, results: MOCK_MOVIES, total_pages: 1, total_results: MOCK_MOVIES.length };
  }
  try {
    return await fetchTMDB<TMDBResponse<Movie>>('/movie/now_playing', { page });
  } catch {
    return { page: 1, results: MOCK_MOVIES, total_pages: 1, total_results: MOCK_MOVIES.length };
  }
};

export const getPopularMovies = async (page = 1): Promise<TMDBResponse<Movie>> => {
  if (!isApiKeyValid()) {
    return { page: 1, results: MOCK_MOVIES, total_pages: 1, total_results: MOCK_MOVIES.length };
  }
  try {
    return await fetchTMDB<TMDBResponse<Movie>>('/movie/popular', { page });
  } catch {
    return { page: 1, results: MOCK_MOVIES, total_pages: 1, total_results: MOCK_MOVIES.length };
  }
};

export const getTrendingMovies = async (timeWindow: 'day' | 'week' = 'week', page = 1): Promise<TMDBResponse<Movie>> => {
  if (!isApiKeyValid()) {
    return { page: 1, results: MOCK_MOVIES, total_pages: 1, total_results: MOCK_MOVIES.length };
  }
  try {
    return await fetchTMDB<TMDBResponse<Movie>>(`/trending/movie/${timeWindow}`, { page });
  } catch {
    return { page: 1, results: MOCK_MOVIES, total_pages: 1, total_results: MOCK_MOVIES.length };
  }
};

export const getTopRatedMovies = async (page = 1): Promise<TMDBResponse<Movie>> => {
  if (!isApiKeyValid()) {
    return { page: 1, results: MOCK_MOVIES, total_pages: 1, total_results: MOCK_MOVIES.length };
  }
  try {
    return await fetchTMDB<TMDBResponse<Movie>>('/movie/top_rated', { page });
  } catch {
    return { page: 1, results: MOCK_MOVIES, total_pages: 1, total_results: MOCK_MOVIES.length };
  }
};

export const getUpcomingMovies = async (page = 1): Promise<TMDBResponse<Movie>> => {
  if (!isApiKeyValid()) {
    return { page: 1, results: MOCK_MOVIES, total_pages: 1, total_results: MOCK_MOVIES.length };
  }
  try {
    return await fetchTMDB<TMDBResponse<Movie>>('/movie/upcoming', { page });
  } catch {
    return { page: 1, results: MOCK_MOVIES, total_pages: 1, total_results: MOCK_MOVIES.length };
  }
};

export const getMovieDetails = async (id: number): Promise<MovieDetails> => {
  if (!isApiKeyValid()) {
    const found = MOCK_MOVIES.find((m) => m.id === id) || MOCK_MOVIES[0];
    return found;
  }
  try {
    return await fetchTMDB<MovieDetails>(`/movie/${id}`, {
      append_to_response: 'credits,videos,similar,recommendations',
    });
  } catch {
    const found = MOCK_MOVIES.find((m) => m.id === id) || MOCK_MOVIES[0];
    return found;
  }
};
