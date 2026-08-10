import { fetchTMDB, isApiKeyValid } from './client';
import { MediaItem, TMDBResponse, Movie, TVShow } from '@/types/tmdb';
import { getMockMediaList } from './mockData';
import { normalizeMediaItem } from '@/utils/tmdbHelpers';

export const searchMulti = async (query: string, page = 1): Promise<TMDBResponse<MediaItem>> => {
  if (!query || query.trim() === '') {
    return { page: 1, results: [], total_pages: 0, total_results: 0 };
  }

  if (!isApiKeyValid()) {
    const mockList = getMockMediaList();
    const filtered = mockList.filter(
      (item) =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.overview.toLowerCase().includes(query.toLowerCase())
    );
    return { page: 1, results: filtered, total_pages: 1, total_results: filtered.length };
  }

  try {
    interface RawSearchResult {
      id: number;
      title?: string;
      name?: string;
      media_type: string;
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

    const data = await fetchTMDB<TMDBResponse<RawSearchResult>>('/search/multi', { query, page });
    const normalizedResults: MediaItem[] = data.results
      .filter((item) => item.media_type === 'movie' || item.media_type === 'tv')
      .map((item) =>
        normalizeMediaItem({
          ...item,
          media_type: item.media_type as 'movie' | 'tv',
        } as Movie | TVShow)
      );

    return {
      page: data.page,
      results: normalizedResults,
      total_pages: data.total_pages,
      total_results: data.total_results,
    };
  } catch {
    const mockList = getMockMediaList();
    const filtered = mockList.filter(
      (item) =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.overview.toLowerCase().includes(query.toLowerCase())
    );
    return { page: 1, results: filtered, total_pages: 1, total_results: filtered.length };
  }
};
