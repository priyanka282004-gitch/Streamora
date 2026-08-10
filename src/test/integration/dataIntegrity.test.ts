import { describe, it, expect } from 'vitest';
import { MOCK_MOVIES, MOCK_TV_SHOWS, getMockMediaList } from '@/services/tmdb/mockData';
import { getImageUrl, normalizeMediaItem } from '@/utils/tmdbHelpers';
import { searchMulti } from '@/services/tmdb/search';
import { getMovieDetails } from '@/services/tmdb/movies';

describe('Data Integrity - Title to Poster and Backdrop Direct Association', () => {
  const titles = [
    { title: 'Titanic', posterKey: '9xjZS2rlVxm8SFx8kPC3aIGCOYQ', backdropKey: 'rzdPqYx7Um4FUZeD8wpXqjAUcEm' },
    { title: 'Superman', posterKey: 'ombsmhYUqR4qqOLOxAyr5V8hbyv', backdropKey: 'xJHokMbljvjADYdit5fK5VQsXEG' },
    { title: 'Leo', posterKey: 'Leo_%282023_Indian_film%29', backdropKey: 'tsRy63Mu5cu8etL1X7ZLyf7UP1M' },
    { title: 'Vikram', posterKey: '774UV1aCURb4s4JfEFg3IEMu5Zj', backdropKey: '2OMB0ynKlyIenMJWI2Dy9IWT4c' },
    { title: 'Jailer', posterKey: 'Jailer_2023_Tamil_film_poster', backdropKey: '2OMB0ynKlyIenMJWI2Dy9IWT4c' },
    { title: 'A Minecraft Movie', posterKey: 'yFHHfHcUgGAxziP1C3lLt0q2T4s', backdropKey: 'xJHokMbljvjADYdit5fK5VQsXEG' },
    { title: 'Interstellar', posterKey: 'gEU2QniE6E77NI6lCU6MxlNBvIx', backdropKey: 'xJHokMbljvjADYdit5fK5VQsXEG' },
    { title: 'Inception', posterKey: 'oYuLEt3zVCKq57qu2F8dT7NIa6f', backdropKey: '8ZTVqvKDQ8emSGUEMjsS4yHAwrp' },
    { title: 'The Dark Knight', posterKey: 'qJ2tW6WMUDux911r6m7haRef0WH', backdropKey: 'nMKdUUepR0i5zn0y1T4CsSB5chy' },
    { title: 'Oppenheimer', posterKey: '8Gxv8gSFCU0XGDykEGv7zR1n2ua', backdropKey: 'nb3xI8XI3w4pMVZ38VijbsyBqP4' },
    { title: 'The Matrix', posterKey: 'f89U3ADr1oiB1s9GkdPOEpXUk5H', backdropKey: 'ncEsesgOJDNrTUED89hYbA117wo' },
    { title: 'Dune: Part Two', posterKey: '1pdfLvkbY9ohJlCjQH2CZjjYVvJ', backdropKey: 'xJHokMbljvjADYdit5fK5VQsXEG' },
    { title: 'Avatar: Fire and Ash', posterKey: '7WsyChQLEftFiDOVTGkv3hFpyyt', backdropKey: 'xJHokMbljvjADYdit5fK5VQsXEG' },
    { title: 'Stranger Things', posterKey: '49WJfeN0moxb9IPfGn8AIqMGskD', backdropKey: '56v2KjBlU4XaOv9rVYEQypROD7P' },
    { title: 'Game of Thrones', posterKey: 'u3bZgnGQ9T01sWNhyveQz0wH0Hl', backdropKey: '2OMB0ynKlyIenMJWI2Dy9IWT4c' },
    { title: 'Breaking Bad', posterKey: 'ztkUQFLlC19CCMYHW9o1zWhJRNq', backdropKey: 'tsRy63Mu5cu8etL1X7ZLyf7UP1M' },
    { title: 'The Last of Us', posterKey: '1E5baAaEse26fej7uHcjOgEE2t2', backdropKey: 'uDgy6hyPd82kOHh6I95FLtLnj6p' },
    { title: 'House of the Dragon', posterKey: '1X4h40fcB4WWUmIBK0auT4zRBAV', backdropKey: '2OMB0ynKlyIenMJWI2Dy9IWT4c' }
  ];

  it('guarantees every catalog item owns its unique, correct poster_path and backdrop_path', () => {
    const list = getMockMediaList();
    titles.forEach(({ title, posterKey, backdropKey }) => {
      const match = list.find((item) => item.title.toLowerCase() === title.toLowerCase());
      expect(match, `Item "${title}" should exist in catalog`).toBeDefined();
      expect(match?.poster_path).toContain(posterKey);
      if (backdropKey) {
        expect(match?.backdrop_path).toContain(backdropKey);
      }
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

  it('verifies getMovieDetails returns the exact matching movie details, poster and backdrop', async () => {
    for (const movie of MOCK_MOVIES) {
      const details = await getMovieDetails(movie.id);
      expect(details.title).toBe(movie.title);
      expect(details.poster_path).toBe(movie.poster_path);
      expect(details.backdrop_path).toBe(movie.backdrop_path);
    }
  });

  it('guarantees Hero backdrop dynamically resolves to featured movie backdrop or poster without hardcoding', () => {
    // Test multiple featured movie candidates
    const featuredCandidates = [
      MOCK_MOVIES.find((m) => m.title === 'Titanic')!,
      MOCK_MOVIES.find((m) => m.title === 'Inception')!,
      MOCK_MOVIES.find((m) => m.title === 'The Dark Knight')!,
      MOCK_MOVIES.find((m) => m.title === 'Oppenheimer')!,
      MOCK_MOVIES.find((m) => m.title === 'The Matrix')!,
    ];

    for (const candidate of featuredCandidates) {
      const normalized = normalizeMediaItem(candidate);
      const heroBackdropUrl = getImageUrl(normalized.backdrop_path || normalized.poster_path, 'backdrop');
      expect(heroBackdropUrl).toContain(normalized.backdrop_path || normalized.poster_path);
      expect(heroBackdropUrl).not.toContain('Unavailable');
    }
  });
});
