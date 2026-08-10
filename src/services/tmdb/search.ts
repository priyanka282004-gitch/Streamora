import { fetchTMDB, isApiKeyValid } from './client';
import { MediaItem, TMDBResponse, Movie, TVShow } from '@/types/tmdb';
import { getMockMediaList } from './mockData';
import { normalizeMediaItem } from '@/utils/tmdbHelpers';

const searchFallbackList = (query: string, language?: string): MediaItem[] => {
  const cleanQuery = query.toLowerCase().trim();
  if (!cleanQuery) return [];

  let mockList = getMockMediaList();

  if (language && language !== 'all') {
    mockList = mockList.filter((item) => item.original_language === language);
  }

  const words = cleanQuery.split(/\s+/).filter(Boolean);

  return mockList.filter((item) => {
    const title = item.title.toLowerCase();
    const origTitle = (item.original_title || '').toLowerCase();
    const overview = (item.overview || '').toLowerCase();
    const tagline = (item.tagline || '').toLowerCase();

    // Exact or direct substring match
    if (
      title.includes(cleanQuery) ||
      origTitle.includes(cleanQuery) ||
      overview.includes(cleanQuery) ||
      tagline.includes(cleanQuery)
    ) {
      return true;
    }

    // Match all keywords if multiple words were entered
    return words.every((w) => title.includes(w) || origTitle.includes(w) || overview.includes(w));
  });
};

export const searchMulti = async (
  query: string,
  page = 1,
  language?: string
): Promise<TMDBResponse<MediaItem>> => {
  const cleanQuery = (query || '').trim();
  if (!cleanQuery) {
    return { page: 1, results: [], total_pages: 0, total_results: 0 };
  }

  if (!isApiKeyValid()) {
    const filtered = searchFallbackList(cleanQuery, language);
    return { page: 1, results: filtered, total_pages: 1, total_results: filtered.length };
  }

  try {
    interface RawSearchResult {
      id: number;
      title?: string;
      name?: string;
      original_title?: string;
      original_name?: string;
      original_language?: string;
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

    const params: Record<string, string | number | undefined> = {
      query: cleanQuery,
      page,
      include_adult: 'false',
    };

    if (language && language !== 'all') {
      params.language = language === 'ta' ? 'ta-IN' : language === 'en' ? 'en-US' : language;
    }

    const data = await fetchTMDB<TMDBResponse<RawSearchResult>>('/search/multi', params);
    
    let normalizedResults: MediaItem[] = data.results
      .filter((item) => item.media_type === 'movie' || item.media_type === 'tv')
      .map((item) =>
        normalizeMediaItem({
          ...item,
          media_type: item.media_type as 'movie' | 'tv',
        } as Movie | TVShow)
      );

    // If a specific original_language filter is selected, filter by original_language
    if (language && language !== 'all') {
      normalizedResults = normalizedResults.filter(
        (item) => item.original_language === language
      );
    }

    return {
      page: data.page,
      results: normalizedResults,
      total_pages: data.total_pages,
      total_results: normalizedResults.length,
    };
  } catch (error) {
    console.warn(`[TMDB Search Error] Query "${cleanQuery}" failed, falling back to local list:`, error);
    const filtered = searchFallbackList(cleanQuery, language);
    return { page: 1, results: filtered, total_pages: 1, total_results: filtered.length };
  }
};
