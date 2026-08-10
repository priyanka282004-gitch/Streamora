import { fetchTMDB, isApiKeyValid } from './client';
import { Video } from '@/types/tmdb';
import { MOCK_MOVIES, MOCK_TV_SHOWS } from './mockData';

export const selectBestTrailer = (videos: Video[] = []): Video | null => {
  if (!videos || videos.length === 0) return null;

  // 1. Official YouTube Trailer
  const officialTrailer = videos.find(
    (v) => v.site === 'YouTube' && v.type === 'Trailer' && Boolean(v.official) && Boolean(v.key)
  );
  if (officialTrailer) return officialTrailer;

  // 2. Any YouTube Trailer
  const anyTrailer = videos.find(
    (v) => v.site === 'YouTube' && v.type === 'Trailer' && Boolean(v.key)
  );
  if (anyTrailer) return anyTrailer;

  // 3. Official YouTube Teaser
  const officialTeaser = videos.find(
    (v) => v.site === 'YouTube' && v.type === 'Teaser' && Boolean(v.official) && Boolean(v.key)
  );
  if (officialTeaser) return officialTeaser;

  // 4. Any YouTube Teaser
  const anyTeaser = videos.find(
    (v) => v.site === 'YouTube' && v.type === 'Teaser' && Boolean(v.key)
  );
  if (anyTeaser) return anyTeaser;

  // 5. Any YouTube video fallback
  const anyYouTube = videos.find((v) => v.site === 'YouTube' && Boolean(v.key));
  if (anyYouTube) return anyYouTube;

  return null;
};

export const getMediaVideos = async (id: number, mediaType: 'movie' | 'tv'): Promise<Video[]> => {
  if (!isApiKeyValid()) {
    if (mediaType === 'movie') {
      const found = MOCK_MOVIES.find((m) => m.id === id);
      return found?.videos?.results || [];
    } else {
      const found = MOCK_TV_SHOWS.find((t) => t.id === id);
      return found?.videos?.results || [];
    }
  }

  try {
    const endpoint = mediaType === 'tv' ? `/tv/${id}/videos` : `/movie/${id}/videos`;
    const data = await fetchTMDB<{ id: number; results: Video[] }>(endpoint);
    return data.results || [];
  } catch (error) {
    console.warn(`[TMDB Video Error] Failed to fetch videos for ${mediaType} ${id}:`, error);
    // Fallback to mock videos if matching mock item exists
    if (mediaType === 'movie') {
      const found = MOCK_MOVIES.find((m) => m.id === id);
      return found?.videos?.results || [];
    } else {
      const found = MOCK_TV_SHOWS.find((t) => t.id === id);
      return found?.videos?.results || [];
    }
  }
};
