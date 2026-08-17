import { describe, it, expect } from 'vitest';
import { selectBestTrailer, getMediaVideos } from '@/services/tmdb/videos';
import { Video } from '@/types/tmdb';

describe('Trailer Selection and Video Services', () => {
  it('prefers official trailer over regular trailer and teaser', () => {
    const videos: Video[] = [
      { id: '1', key: 'teaser_key', name: 'Official Teaser', site: 'YouTube', type: 'Teaser', official: true },
      { id: '2', key: 'fan_trailer', name: 'Fan Trailer', site: 'YouTube', type: 'Trailer', official: false },
      { id: '3', key: 'official_trailer', name: 'Official Trailer', site: 'YouTube', type: 'Trailer', official: true },
    ];

    const best = selectBestTrailer(videos);
    expect(best?.key).toBe('official_trailer');
  });

  it('falls back to any Trailer if no official trailer exists', () => {
    const videos: Video[] = [
      { id: '1', key: 'teaser_key', name: 'Teaser', site: 'YouTube', type: 'Teaser', official: false },
      { id: '2', key: 'trailer_key', name: 'Main Trailer', site: 'YouTube', type: 'Trailer', official: false },
    ];

    const best = selectBestTrailer(videos);
    expect(best?.key).toBe('trailer_key');
  });

  it('falls back to official Teaser if no Trailer exists', () => {
    const videos: Video[] = [
      { id: '1', key: 'clip_key', name: 'Behind the Scenes', site: 'YouTube', type: 'Clip', official: true },
      { id: '2', key: 'official_teaser', name: 'Official Teaser', site: 'YouTube', type: 'Teaser', official: true },
    ];

    const best = selectBestTrailer(videos);
    expect(best?.key).toBe('official_teaser');
  });

  it('returns null if only non-trailer clips or empty videos are provided', () => {
    const videos: Video[] = [
      { id: '1', key: 'clip_1', name: 'Clip 1', site: 'YouTube', type: 'Clip', official: true },
      { id: '2', key: 'featurette_1', name: 'Featurette', site: 'YouTube', type: 'Featurette', official: true },
    ];

    expect(selectBestTrailer(videos)).toBeNull();
    expect(selectBestTrailer([])).toBeNull();
  });

  it('fetches correct trailer for movie and TV titles by numeric ID', async () => {
    const titanicVideos = await getMediaVideos(597, 'movie');
    const bestTitanic = selectBestTrailer(titanicVideos);
    expect(bestTitanic?.key).toBe('kVrqfYjkTdQ');

    const gotVideos = await getMediaVideos(1399, 'tv');
    const bestGot = selectBestTrailer(gotVideos);
    expect(bestGot?.key).toBe('KPLWWIOCOOQ');

    const breakingBadVideos = await getMediaVideos(1396, 'tv');
    const bestBb = selectBestTrailer(breakingBadVideos);
    expect(bestBb?.key).toBe('HhesaQXLuRY');
  });
});
