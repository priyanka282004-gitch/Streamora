import { fetchTMDB, isApiKeyValid } from './client';
import { Video } from '@/types/tmdb';
import { MOCK_MOVIES, MOCK_TV_SHOWS } from './mockData';

export const selectBestTrailer = (videos: Video[] = []): Video | null => {
  if (!videos || videos.length === 0) return null;

  // Filter only valid YouTube videos
  const validVideos = videos.filter((v) => v.site === 'YouTube' && Boolean(v.key));
  if (validVideos.length === 0) return null;

  // Sort helper by published_at (most recent first)
  const sortByDateDesc = (arr: Video[]) => {
    return [...arr].sort((a, b) => {
      const dateA = a.published_at ? new Date(a.published_at).getTime() : 0;
      const dateB = b.published_at ? new Date(b.published_at).getTime() : 0;
      return dateB - dateA;
    });
  };

  // 1. Official Trailer (most recent)
  const officialTrailers = sortByDateDesc(
    validVideos.filter((v) => v.type === 'Trailer' && Boolean(v.official))
  );
  if (officialTrailers.length > 0) return officialTrailers[0];

  // 2. Any Trailer (most recent)
  const anyTrailers = sortByDateDesc(validVideos.filter((v) => v.type === 'Trailer'));
  if (anyTrailers.length > 0) return anyTrailers[0];

  // 3. Official Teaser (most recent)
  const officialTeasers = sortByDateDesc(
    validVideos.filter((v) => v.type === 'Teaser' && Boolean(v.official))
  );
  if (officialTeasers.length > 0) return officialTeasers[0];

  // 4. Any Teaser (most recent)
  const anyTeasers = sortByDateDesc(validVideos.filter((v) => v.type === 'Teaser'));
  if (anyTeasers.length > 0) return anyTeasers[0];

  // If no Trailer or Teaser exists, return null (do not show unrelated clips/B-rolls)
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
    if (data.results && data.results.length > 0) {
      return data.results;
    }
    const found = mediaType === 'tv'
      ? MOCK_TV_SHOWS.find((t) => t.id === id)
      : MOCK_MOVIES.find((m) => m.id === id);
    return found?.videos?.results || [];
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
