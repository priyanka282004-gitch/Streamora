import { describe, it, expect } from 'vitest';
import { MOCK_MOVIES, MOCK_TV_SHOWS, getMockMediaList } from '@/services/tmdb/mockData';
import { getImageUrl, normalizeMediaItem } from '@/utils/tmdbHelpers';
import { searchMulti } from '@/services/tmdb/search';
import { getMovieDetails } from '@/services/tmdb/movies';

describe('Data Integrity - Title to Poster Direct Association', () => {
  const titles = [
    { title: 'Titanic', posterKey: '9xjZS2rlVxm8SFx8kPC3aIGCOYQ' },
    { title: 'Superman', posterKey: 'ombsmhYUqR4qqOLOxAyr5V8hbyv' },
    { title: 'Leo', posterKey: 'Leo_%282023_Indian_film%29' },
    { title: 'Vikram', posterKey: '774UV1aCURb4s4JfEFg3IEMu5Zj' },
    { title: 'Jailer', posterKey: 'Jailer_2023_Tamil_film_poster' },
    { title: 'A Minecraft Movie', posterKey: 'yFHHfHcUgGAxziP1C3lLt0q2T4s' },
    { title: 'Interstellar', posterKey: 'gEU2QniE6E77NI6lCU6MxlNBvIx' },
    { title: 'Inception', posterKey: 'oYuLEt3zVCKq57qu2F8dT7NIa6f' },
    { title: 'The Dark Knight', posterKey: 'qJ2tW6WMUDux911r6m7haRef0WH' },
    { title: 'Oppenheimer', posterKey: '8Gxv8gSFCU0XGDykEGv7zR1n2ua' },
    { title: 'The Matrix', posterKey: 'f89U3ADr1oiB1s9GkdPOEpXUk5H' },
    { title: 'Dune: Part Two', posterKey: '1pdfLvkbY9ohJlCjQH2CZjjYVvJ' },
    { title: 'Avatar: Fire and Ash', posterKey: '7WsyChQLEftFiDOVTGkv3hFpyyt' },
    { title: 'Stranger Things', posterKey: '49WJfeN0moxb9IPfGn8AIqMGskD' },
    { title: 'Game of Thrones', posterKey: 'u3bZgnGQ9T01sWNhyveQz0wH0Hl' },
    { title: 'Breaking Bad', posterKey: 'ztkUQFLlC19CCMYHW9o1zWhJRNq' },
    { title: 'The Last of Us', posterKey: '1E5baAaEse26fej7uHcjOgEE2t2' },
    { title: 'House of the Dragon', posterKey: '1X4h40fcB4WWUmIBK0auT4zRBAV' }
  ];

  it('guarantees every catalog item owns its unique, correct poster_path', () => {
    const list = getMockMediaList();
    titles.forEach(({ title, posterKey }) => {
      const match = list.find((item) => item.title.toLowerCase() === title.toLowerCase());
      expect(match, `Item "${title}" should exist in catalog`).toBeDefined();
      expect(match?.poster_path).toContain(posterKey);
    });
  });

  it('verifies searchMulti returns the exact matching movie and its own poster', async () => {
    for (const { title, posterKey } of titles) {
      const res = await searchMulti(title);
      expect(res.results.length).toBeGreaterThan(0);
      const topMatch = res.results.find((r) => r.title.toLowerCase().includes(title.toLowerCase()));
      expect(topMatch, `Search for "${title}" should return matching media item`).toBeDefined();
      expect(topMatch?.poster_path).toContain(posterKey);
      
      const normalized = normalizeMediaItem(topMatch!);
      const posterUrl = getImageUrl(normalized.poster_path, 'poster');
      expect(posterUrl).not.toContain('No%20Poster');
    }
  });

  it('verifies getMovieDetails returns the exact matching movie details and its own poster', async () => {
    for (const movie of MOCK_MOVIES) {
      const details = await getMovieDetails(movie.id);
      expect(details.title).toBe(movie.title);
      expect(details.poster_path).toBe(movie.poster_path);
    }
  });
});
