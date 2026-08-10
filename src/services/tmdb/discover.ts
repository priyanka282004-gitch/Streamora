import { fetchTMDB, isApiKeyValid } from './client';
import { FilterState, MediaItem, TMDBResponse, Movie, TVShow } from '@/types/tmdb';
import { getMockMediaList } from './mockData';
import { normalizeMediaItem } from '@/utils/tmdbHelpers';

const applyFallbackFilters = (filters: FilterState): MediaItem[] => {
  let list = getMockMediaList();

  if (filters.mediaType !== 'all') {
    list = list.filter((m) => m.media_type === filters.mediaType);
  }

  if (filters.genreId !== 'all') {
    const genreIdNum = Number(filters.genreId);
    list = list.filter((m) => m.genre_ids?.includes(genreIdNum));
  }

  if (filters.year !== 'all') {
    list = list.filter((m) => {
      const year = (m.release_date || '').split('-')[0];
      if (filters.year === '2020s') {
        return year.startsWith('202');
      }
      if (filters.year === '2010s') {
        return year.startsWith('201');
      }
      return year === filters.year;
    });
  }

  if (filters.language !== 'all') {
    list = list.filter((m) => m.original_language === filters.language);
  }

  if (filters.minRating > 0) {
    list = list.filter((m) => m.vote_average >= filters.minRating);
  }

  // Sort
  if (filters.sortBy === 'vote_average.desc') {
    list.sort((a, b) => b.vote_average - a.vote_average);
  } else if (filters.sortBy === 'primary_release_date.desc') {
    list.sort((a, b) => (b.release_date || '').localeCompare(a.release_date || ''));
  } else if (filters.sortBy === 'title.asc') {
    list.sort((a, b) => a.title.localeCompare(b.title));
  } else {
    // popularity.desc
    list.sort((a, b) => b.popularity - a.popularity);
  }

  return list;
};

export const discoverMedia = async (
  filters: FilterState,
  page = 1
): Promise<TMDBResponse<MediaItem>> => {
  if (!isApiKeyValid()) {
    const filtered = applyFallbackFilters(filters);
    return { page: 1, results: filtered, total_pages: 1, total_results: filtered.length };
  }

  const endpoint = filters.mediaType === 'tv' ? '/discover/tv' : '/discover/movie';
  const params: Record<string, string | number | undefined> = {
    page,
    sort_by: filters.sortBy,
    'vote_average.gte': filters.minRating > 0 ? filters.minRating : undefined,
  };

  if (filters.genreId !== 'all') {
    params.with_genres = filters.genreId;
  }
  if (filters.year !== 'all') {
    if (filters.mediaType === 'tv') {
      params.first_air_date_year = filters.year.replace('s', '');
    } else {
      params.primary_release_year = filters.year.replace('s', '');
    }
  }
  if (filters.language !== 'all') {
    params.with_original_language = filters.language;
  }

  try {
    if (filters.mediaType === 'all') {
      // Fetch both movies and tv in parallel
      const [movieData, tvData] = await Promise.all([
        fetchTMDB<TMDBResponse<Movie>>('/discover/movie', params),
        fetchTMDB<TMDBResponse<TVShow>>('/discover/tv', params),
      ]);

      const combined: MediaItem[] = [
        ...movieData.results.map((m) => normalizeMediaItem({ ...m, media_type: 'movie' })),
        ...tvData.results.map((t) => normalizeMediaItem({ ...t, media_type: 'tv' })),
      ].sort((a, b) => b.popularity - a.popularity);

      return {
        page: 1,
        results: combined,
        total_pages: Math.max(movieData.total_pages, tvData.total_pages),
        total_results: movieData.total_results + tvData.total_results,
      };
    }

    const data = await fetchTMDB<TMDBResponse<Movie | TVShow>>(endpoint, params);
    const mediaType = filters.mediaType === 'tv' ? 'tv' : 'movie';
    const normalized = data.results.map((item) => normalizeMediaItem({ ...item, media_type: mediaType }));

    return {
      page: data.page,
      results: normalized,
      total_pages: data.total_pages,
      total_results: data.total_results,
    };
  } catch (error) {
    console.warn('[TMDB Discover Error] Falling back to local filter matching:', error);
    const filtered = applyFallbackFilters(filters);
    return { page: 1, results: filtered, total_pages: 1, total_results: filtered.length };
  }
};
