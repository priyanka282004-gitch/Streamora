import { describe, it, expect } from 'vitest';
import { discoverMedia } from '@/services/tmdb/discover';

describe('Discover Service', () => {
  it('filters by mediaType "movie"', async () => {
    const res = await discoverMedia({
      mediaType: 'movie',
      genreId: 'all',
      year: 'all',
      minRating: 0,
      language: 'all',
      sortBy: 'popularity.desc',
    });

    expect(res.results.length).toBeGreaterThan(0);
    expect(res.results.every((item) => item.media_type === 'movie')).toBe(true);
  });

  it('filters by mediaType "tv"', async () => {
    const res = await discoverMedia({
      mediaType: 'tv',
      genreId: 'all',
      year: 'all',
      minRating: 0,
      language: 'all',
      sortBy: 'popularity.desc',
    });

    expect(res.results.length).toBeGreaterThan(0);
    expect(res.results.every((item) => item.media_type === 'tv')).toBe(true);
  });

  it('filters by genre ID', async () => {
    const res = await discoverMedia({
      mediaType: 'all',
      genreId: '18', // Drama
      year: 'all',
      minRating: 0,
      language: 'all',
      sortBy: 'popularity.desc',
    });

    expect(res.results.length).toBeGreaterThan(0);
    expect(res.results.every((item) => item.genre_ids?.includes(18))).toBe(true);
  });
});
