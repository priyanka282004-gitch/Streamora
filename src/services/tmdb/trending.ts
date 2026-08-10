import { fetchTMDB, isApiKeyValid } from './client';
import { MediaItem, TMDBResponse, Movie, TVShow } from '@/types/tmdb';
import { getMockMediaList } from './mockData';
import { normalizeMediaItem } from '@/utils/tmdbHelpers';

export const getTrendingAll = async (
  timeWindow: 'day' | 'week' = 'week',
  page = 1
): Promise<TMDBResponse<MediaItem>> => {
  if (!isApiKeyValid()) {
    const mockList = getMockMediaList();
    return { page: 1, results: mockList, total_pages: 1, total_results: mockList.length };
  }

  try {
    interface RawTrendingResult {
      id: number;
      title?: string;
      name?: string;
      media_type: 'movie' | 'tv';
      poster_path: string | null;
      backdrop_path: string | null;
      release_date?: string;
      first_air_date?: string;
      overview: string;
      vote_average: number;
      vote_count: number;
      popularity: number;
      genre_ids?: number[];
    }

    const data = await fetchTMDB<TMDBResponse<RawTrendingResult>>(`/trending/all/${timeWindow}`, { page });
    const normalized = data.results
      .filter((item) => item.media_type === 'movie' || item.media_type === 'tv')
      .map((item) => normalizeMediaItem(item as Movie | TVShow));

    return {
      page: data.page,
      results: normalized,
      total_pages: data.total_pages,
      total_results: data.total_results,
    };
  } catch {
    const mockList = getMockMediaList();
    return { page: 1, results: mockList, total_pages: 1, total_results: mockList.length };
  }
};
