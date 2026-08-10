import { fetchTMDB, isApiKeyValid } from './client';
import { TVShow, TVDetails, TMDBResponse } from '@/types/tmdb';
import { MOCK_TV_SHOWS } from './mockData';

export const getPopularTVShows = async (page = 1): Promise<TMDBResponse<TVShow>> => {
  if (!isApiKeyValid()) {
    return { page: 1, results: MOCK_TV_SHOWS, total_pages: 1, total_results: MOCK_TV_SHOWS.length };
  }
  try {
    return await fetchTMDB<TMDBResponse<TVShow>>('/tv/popular', { page });
  } catch {
    return { page: 1, results: MOCK_TV_SHOWS, total_pages: 1, total_results: MOCK_TV_SHOWS.length };
  }
};

export const getTrendingTVShows = async (timeWindow: 'day' | 'week' = 'week', page = 1): Promise<TMDBResponse<TVShow>> => {
  if (!isApiKeyValid()) {
    return { page: 1, results: MOCK_TV_SHOWS, total_pages: 1, total_results: MOCK_TV_SHOWS.length };
  }
  try {
    return await fetchTMDB<TMDBResponse<TVShow>>(`/trending/tv/${timeWindow}`, { page });
  } catch {
    return { page: 1, results: MOCK_TV_SHOWS, total_pages: 1, total_results: MOCK_TV_SHOWS.length };
  }
};

export const getTopRatedTVShows = async (page = 1): Promise<TMDBResponse<TVShow>> => {
  if (!isApiKeyValid()) {
    return { page: 1, results: MOCK_TV_SHOWS, total_pages: 1, total_results: MOCK_TV_SHOWS.length };
  }
  try {
    return await fetchTMDB<TMDBResponse<TVShow>>('/tv/top_rated', { page });
  } catch {
    return { page: 1, results: MOCK_TV_SHOWS, total_pages: 1, total_results: MOCK_TV_SHOWS.length };
  }
};

export const getAiringTodayTVShows = async (page = 1): Promise<TMDBResponse<TVShow>> => {
  if (!isApiKeyValid()) {
    return { page: 1, results: MOCK_TV_SHOWS, total_pages: 1, total_results: MOCK_TV_SHOWS.length };
  }
  try {
    return await fetchTMDB<TMDBResponse<TVShow>>('/tv/airing_today', { page });
  } catch {
    return { page: 1, results: MOCK_TV_SHOWS, total_pages: 1, total_results: MOCK_TV_SHOWS.length };
  }
};

export const getOnTheAirTVShows = async (page = 1): Promise<TMDBResponse<TVShow>> => {
  if (!isApiKeyValid()) {
    return { page: 1, results: MOCK_TV_SHOWS, total_pages: 1, total_results: MOCK_TV_SHOWS.length };
  }
  try {
    return await fetchTMDB<TMDBResponse<TVShow>>('/tv/on_the_air', { page });
  } catch {
    return { page: 1, results: MOCK_TV_SHOWS, total_pages: 1, total_results: MOCK_TV_SHOWS.length };
  }
};

export const getTVDetails = async (id: number): Promise<TVDetails> => {
  if (!isApiKeyValid()) {
    const found = MOCK_TV_SHOWS.find((t) => t.id === id) || MOCK_TV_SHOWS[0];
    return found;
  }
  try {
    return await fetchTMDB<TVDetails>(`/tv/${id}`, {
      append_to_response: 'credits,videos,similar,recommendations',
    });
  } catch {
    const found = MOCK_TV_SHOWS.find((t) => t.id === id) || MOCK_TV_SHOWS[0];
    return found;
  }
};
