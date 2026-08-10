import { describe, it, expect } from 'vitest';
import { searchMulti } from '@/services/tmdb/search';

describe('Search Service', () => {
  it('returns matching items when searching for "titanic"', async () => {
    const res = await searchMulti('titanic');
    expect(res.results.length).toBeGreaterThan(0);
    const hasTitanic = res.results.some((item) => item.title.toLowerCase().includes('titanic'));
    expect(hasTitanic).toBe(true);
  });

  it('returns matching items when searching for "interstellar"', async () => {
    const res = await searchMulti('interstellar');
    expect(res.results.length).toBeGreaterThan(0);
    const hasInterstellar = res.results.some((item) => item.title.toLowerCase().includes('interstellar'));
    expect(hasInterstellar).toBe(true);
  });

  it('returns matching items when searching for current/2026 title "Superman"', async () => {
    const res = await searchMulti('Superman');
    expect(res.results.length).toBeGreaterThan(0);
    const hasSuperman = res.results.some((item) => item.title.toLowerCase().includes('superman'));
    expect(hasSuperman).toBe(true);
  });

  it('returns matching Tamil titles when searching for "Leo"', async () => {
    const res = await searchMulti('Leo');
    expect(res.results.length).toBeGreaterThan(0);
    const hasLeo = res.results.some((item) => item.title.toLowerCase().includes('leo'));
    expect(hasLeo).toBe(true);
  });

  it('filters results by language "ta" when specified', async () => {
    const res = await searchMulti('Vikram', 1, 'ta');
    expect(res.results.length).toBeGreaterThan(0);
    expect(res.results.every((item) => item.original_language === 'ta')).toBe(true);
  });

  it('returns empty results when searching for empty string', async () => {
    const res = await searchMulti('');
    expect(res.results).toEqual([]);
    expect(res.total_results).toBe(0);
  });
});
