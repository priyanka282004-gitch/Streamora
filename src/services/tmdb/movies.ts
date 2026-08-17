import { fetchTMDB, isApiKeyValid } from './client';
import { Movie, MovieDetails, TMDBResponse, MediaItem } from '@/types/tmdb';
import { MOCK_MOVIES, MOCK_HERO_MOVIE, getMockPopularMovies, getMockTrendingMedia } from './mockData';
import { normalizeMediaItem, deduplicateMediaItems } from '@/utils/tmdbHelpers';

export const getNowPlayingMovies = async (page = 1): Promise<TMDBResponse<Movie>> => {
  if (!isApiKeyValid()) {
    return { page: 1, results: MOCK_MOVIES, total_pages: 1, total_results: MOCK_MOVIES.length };
  }
  try {
    const data = await fetchTMDB<TMDBResponse<Movie>>('/movie/now_playing', { page });
    return {
      ...data,
      results: data.results.map((item) => ({ ...item, media_type: 'movie' as const })),
    };
  } catch {
    return { page: 1, results: MOCK_MOVIES, total_pages: 1, total_results: MOCK_MOVIES.length };
  }
};

export const getPopularMovies = async (page = 1): Promise<TMDBResponse<Movie>> => {
  if (!isApiKeyValid()) {
    const mockList = getMockPopularMovies();
    return { page: 1, results: mockList, total_pages: 1, total_results: mockList.length };
  }
  try {
    const data = await fetchTMDB<TMDBResponse<Movie>>('/movie/popular', { page });
    return {
      ...data,
      results: data.results.map((item) => ({ ...item, media_type: 'movie' as const })),
    };
  } catch {
    const mockList = getMockPopularMovies();
    return { page: 1, results: mockList, total_pages: 1, total_results: mockList.length };
  }
};

export const getTrendingMovies = async (timeWindow: 'day' | 'week' = 'week', page = 1): Promise<TMDBResponse<Movie>> => {
  if (!isApiKeyValid()) {
    const list = getMockTrendingMedia(timeWindow).filter((item) => item.media_type === 'movie') as unknown as Movie[];
    return { page: 1, results: deduplicateMediaItems(list) as unknown as Movie[], total_pages: 1, total_results: list.length };
  }
  try {
    const data = await fetchTMDB<TMDBResponse<Movie>>(`/trending/movie/${timeWindow}`, { page });
    return {
      ...data,
      results: deduplicateMediaItems(data.results.map((item) => ({ ...item, media_type: 'movie' as const }))) as unknown as Movie[],
    };
  } catch {
    const list = getMockTrendingMedia(timeWindow).filter((item) => item.media_type === 'movie') as unknown as Movie[];
    return { page: 1, results: deduplicateMediaItems(list) as unknown as Movie[], total_pages: 1, total_results: list.length };
  }
};

export const getTopRatedMovies = async (page = 1): Promise<TMDBResponse<Movie>> => {
  if (!isApiKeyValid()) {
    return { page: 1, results: MOCK_MOVIES, total_pages: 1, total_results: MOCK_MOVIES.length };
  }
  try {
    const data = await fetchTMDB<TMDBResponse<Movie>>('/movie/top_rated', { page });
    return {
      ...data,
      results: data.results.map((item) => ({ ...item, media_type: 'movie' as const })),
    };
  } catch {
    return { page: 1, results: MOCK_MOVIES, total_pages: 1, total_results: MOCK_MOVIES.length };
  }
};

export const getUpcomingMovies = async (page = 1): Promise<TMDBResponse<Movie>> => {
  if (!isApiKeyValid()) {
    return { page: 1, results: MOCK_MOVIES, total_pages: 1, total_results: MOCK_MOVIES.length };
  }
  try {
    const data = await fetchTMDB<TMDBResponse<Movie>>('/movie/upcoming', { page });
    return {
      ...data,
      results: data.results.map((item) => ({ ...item, media_type: 'movie' as const })),
    };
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

export const getHeroFeaturedMovie = async (): Promise<MediaItem> => {
  if (!isApiKeyValid()) {
    return normalizeMediaItem(MOCK_HERO_MOVIE);
  }
  try {
    let targetId = 693134;
    try {
      const searchRes = await fetchTMDB<TMDBResponse<Movie>>('/search/movie', {
        query: 'Dune: Part Two',
        year: 2024,
      });
      if (searchRes.results && searchRes.results.length > 0) {
        // Filter release_date starting 2024 to get the correct ID
        const match2024 = searchRes.results.find((m) => m.release_date && m.release_date.startsWith('2024'));
        targetId = match2024 ? match2024.id : searchRes.results[0].id;
      }
    } catch {
      // Fallback to targetId 693134
    }

    const details = await fetchTMDB<MovieDetails>(`/movie/${targetId}`, {
      append_to_response: 'credits,videos,similar,recommendations',
    });

    const normalized = normalizeMediaItem({
      ...details,
      media_type: 'movie',
    });

    if (!normalized.overview || normalized.overview.trim().length === 0) {
      normalized.overview = MOCK_HERO_MOVIE.overview;
    }
    if (!normalized.backdrop_path) {
      normalized.backdrop_path = MOCK_HERO_MOVIE.backdrop_path;
    }
    if (!normalized.poster_path) {
      normalized.poster_path = MOCK_HERO_MOVIE.poster_path;
    }
    if (!normalized.runtime) {
      normalized.runtime = 167;
    }

    return normalized;
  } catch {
    return normalizeMediaItem(MOCK_HERO_MOVIE);
  }
};

export const getMovieBySearchOrId = async (
  query: string,
  year?: number,
  language?: string,
  fallbackId?: number
): Promise<MediaItem> => {
  if (!isApiKeyValid()) {
    const found = fallbackId ? MOCK_MOVIES.find((m) => m.id === fallbackId) : null;
    return normalizeMediaItem(found || MOCK_MOVIES[0]);
  }
  try {
    let targetId = fallbackId || 0;
    try {
      const params: Record<string, string | number> = { query };
      if (year) params.year = year;
      const searchRes = await fetchTMDB<TMDBResponse<Movie>>('/search/movie', params);
      if (searchRes.results && searchRes.results.length > 0) {
        if (language) {
          const langMatch = searchRes.results.find((m) => m.original_language === language);
          targetId = langMatch ? langMatch.id : searchRes.results[0].id;
        } else {
          targetId = searchRes.results[0].id;
        }
      }
    } catch {
      // Use fallback ID
    }

    if (!targetId && fallbackId) targetId = fallbackId;

    const details = await fetchTMDB<MovieDetails>(`/movie/${targetId}`, {
      append_to_response: 'credits,videos,similar,recommendations',
    });

    return normalizeMediaItem({
      ...details,
      media_type: 'movie',
    });
  } catch {
    const found = fallbackId ? MOCK_MOVIES.find((m) => m.id === fallbackId) : null;
    return normalizeMediaItem(found || MOCK_MOVIES[0]);
  }
};

export const fetchHomeSpotlightMedia = async (): Promise<{
  heroMovie: MediaItem;
  spotlightCards: MediaItem[];
}> => {
  // Fetch hero (Dune: Part Two) and spotlight movies (Oppenheimer, Interstellar, The Batman) in parallel
  const [heroMovie, oppenheimerMovie, interstellarMovie, theBatmanMovie] = await Promise.all([
    getHeroFeaturedMovie(),
    getMovieBySearchOrId('Oppenheimer', 2023, undefined, 872585),
    getMovieBySearchOrId('Interstellar', 2014, undefined, 157336),
    getMovieBySearchOrId('The Batman', 2022, undefined, 414906),
  ]);

  return {
    heroMovie,
    spotlightCards: [oppenheimerMovie, interstellarMovie, theBatmanMovie],
  };
};


