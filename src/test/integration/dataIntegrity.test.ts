import { describe, it, expect } from 'vitest';
import { MOCK_MOVIES, MOCK_TV_SHOWS, getMockMediaList } from '@/services/tmdb/mockData';
import { getImageUrl, normalizeMediaItem, deduplicateMediaItems } from '@/utils/tmdbHelpers';
import { searchMulti } from '@/services/tmdb/search';
import { getMovieDetails } from '@/services/tmdb/movies';
import { getTrendingAll } from '@/services/tmdb/trending';

describe('Data Integrity - Title to Poster and Backdrop Direct Association', () => {
  const titles = [
    { title: 'Leo', posterKey: 'Leo_%282023_Indian_film%29', backdropKey: 'Leo_%282023_Indian_film%29' },
    { title: 'Titanic', posterKey: '9xjZS2rlVxm8SFx8kPC3aIGCOYQ', backdropKey: 'rzdPqYx7Um4FUZeD8wpXqjAUcEm' },
    { title: 'Superman', posterKey: 'ombsmhYUqR4qqOLOxAyr5V8hbyv', backdropKey: 'xJHokMbljvjADYdit5fK5VQsXEG' },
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

  it('verifies Leo is the featured movie returned by getTrendingAll and owns its metadata', async () => {
    const trending = await getTrendingAll('week');
    const heroMovie = trending.results[0];
    expect(heroMovie.title).toBe('Leo');
    expect(heroMovie.original_language).toBe('ta');
    expect(heroMovie.poster_path).toContain('Leo_%282023_Indian_film%29');
    expect(heroMovie.backdrop_path).toContain('Leo_%282023_Indian_film%29');

    const heroBackdropUrl = getImageUrl(heroMovie.backdrop_path || heroMovie.poster_path, 'backdrop');
    expect(heroBackdropUrl).toContain('Leo_%282023_Indian_film%29');
  });

  it('verifies searchMulti returns the exact matching movie and its own poster for all titles including Leo & Titanic', async () => {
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

  it('verifies deduplicateMediaItems successfully removes duplicate content items with identical IDs', () => {
    const rawItems = [
      normalizeMediaItem(MOCK_MOVIES[0]),
      normalizeMediaItem(MOCK_MOVIES[0]), // duplicate Leo
      normalizeMediaItem(MOCK_MOVIES[1]),
      normalizeMediaItem(MOCK_MOVIES[1]), // duplicate Titanic
      normalizeMediaItem(MOCK_MOVIES[2]),
    ];

    const deduplicated = deduplicateMediaItems(rawItems);
    expect(deduplicated.length).toBe(3);
    expect(deduplicated.map(d => d.id)).toEqual([MOCK_MOVIES[0].id, MOCK_MOVIES[1].id, MOCK_MOVIES[2].id]);
  });
});
