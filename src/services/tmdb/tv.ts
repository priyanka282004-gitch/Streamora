import { fetchTMDB, isApiKeyValid } from './client';
import { TVShow, TVDetails, TMDBResponse } from '@/types/tmdb';
import { MOCK_TV_SHOWS, getMockTrendingMedia } from './mockData';
import { deduplicateMediaItems } from '@/utils/tmdbHelpers';

export const getPopularTVShows = async (page = 1): Promise<TMDBResponse<TVShow>> => {
  if (!isApiKeyValid()) {
    return { page: 1, results: MOCK_TV_SHOWS, total_pages: 1, total_results: MOCK_TV_SHOWS.length };
  }
  try {
    const data = await fetchTMDB<TMDBResponse<TVShow>>('/tv/popular', { page });
    return {
      ...data,
      results: data.results.map((item) => ({ ...item, media_type: 'tv' as const })),
    };
  } catch {
    return { page: 1, results: MOCK_TV_SHOWS, total_pages: 1, total_results: MOCK_TV_SHOWS.length };
  }
};

export const getTrendingTVShows = async (timeWindow: 'day' | 'week' = 'week', page = 1): Promise<TMDBResponse<TVShow>> => {
  if (!isApiKeyValid()) {
    const list = getMockTrendingMedia(timeWindow).filter((item) => item.media_type === 'tv') as unknown as TVShow[];
    return { page: 1, results: deduplicateMediaItems(list) as unknown as TVShow[], total_pages: 1, total_results: list.length };
  }
  try {
    const data = await fetchTMDB<TMDBResponse<TVShow>>(`/trending/tv/${timeWindow}`, { page });
    return {
      ...data,
      results: deduplicateMediaItems(data.results.map((item) => ({ ...item, media_type: 'tv' as const }))) as unknown as TVShow[],
    };
  } catch {
    const list = getMockTrendingMedia(timeWindow).filter((item) => item.media_type === 'tv') as unknown as TVShow[];
    return { page: 1, results: deduplicateMediaItems(list) as unknown as TVShow[], total_pages: 1, total_results: list.length };
  }
};

export const getTopRatedTVShows = async (page = 1): Promise<TMDBResponse<TVShow>> => {
  if (!isApiKeyValid()) {
    return { page: 1, results: MOCK_TV_SHOWS, total_pages: 1, total_results: MOCK_TV_SHOWS.length };
  }
  try {
    const data = await fetchTMDB<TMDBResponse<TVShow>>('/tv/top_rated', { page });
    return {
      ...data,
      results: data.results.map((item) => ({ ...item, media_type: 'tv' as const })),
    };
  } catch {
    return { page: 1, results: MOCK_TV_SHOWS, total_pages: 1, total_results: MOCK_TV_SHOWS.length };
  }
};

export const getAiringTodayTVShows = async (page = 1): Promise<TMDBResponse<TVShow>> => {
  if (!isApiKeyValid()) {
    return { page: 1, results: MOCK_TV_SHOWS, total_pages: 1, total_results: MOCK_TV_SHOWS.length };
  }
  try {
    const data = await fetchTMDB<TMDBResponse<TVShow>>('/tv/airing_today', { page });
    return {
      ...data,
      results: data.results.map((item) => ({ ...item, media_type: 'tv' as const })),
    };
  } catch {
    return { page: 1, results: MOCK_TV_SHOWS, total_pages: 1, total_results: MOCK_TV_SHOWS.length };
  }
};

export const getOnTheAirTVShows = async (page = 1): Promise<TMDBResponse<TVShow>> => {
  if (!isApiKeyValid()) {
    return { page: 1, results: MOCK_TV_SHOWS, total_pages: 1, total_results: MOCK_TV_SHOWS.length };
  }
  try {
    const data = await fetchTMDB<TMDBResponse<TVShow>>('/tv/on_the_air', { page });
    return {
      ...data,
      results: data.results.map((item) => ({ ...item, media_type: 'tv' as const })),
    };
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
