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

  it('filters by language "ta" (Tamil)', async () => {
    const res = await discoverMedia({
      mediaType: 'all',
      genreId: 'all',
      year: 'all',
      minRating: 0,
      language: 'ta',
      sortBy: 'popularity.desc',
    });

    expect(res.results.length).toBeGreaterThan(0);
    expect(res.results.every((item) => item.original_language === 'ta')).toBe(true);
  });

  it('filters by language "en" (English)', async () => {
    const res = await discoverMedia({
      mediaType: 'all',
      genreId: 'all',
      year: 'all',
      minRating: 0,
      language: 'en',
      sortBy: 'popularity.desc',
    });

    expect(res.results.length).toBeGreaterThan(0);
    expect(res.results.every((item) => item.original_language === 'en')).toBe(true);
  });

  it('filters by year "2025" or "2020s"', async () => {
    const res = await discoverMedia({
      mediaType: 'all',
      genreId: 'all',
      year: '2020s',
      minRating: 0,
      language: 'all',
      sortBy: 'popularity.desc',
    });

    expect(res.results.length).toBeGreaterThan(0);
    expect(res.results.every((item) => item.release_date.startsWith('202'))).toBe(true);
  });
});
