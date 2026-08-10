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

  it('returns matching items when searching for "dark knight"', async () => {
    const res = await searchMulti('dark knight');
    expect(res.results.length).toBeGreaterThan(0);
    const hasDarkKnight = res.results.some((item) => item.title.toLowerCase().includes('dark knight'));
    expect(hasDarkKnight).toBe(true);
  });

  it('returns empty results when searching for empty string', async () => {
    const res = await searchMulti('');
    expect(res.results).toEqual([]);
    expect(res.total_results).toBe(0);
  });
});
