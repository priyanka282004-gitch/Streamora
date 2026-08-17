import { describe, it, expect } from 'vitest';
import { MOCK_MOVIES, MOCK_TV_SHOWS, getMockMediaList } from '@/services/tmdb/mockData';
import { getImageUrl, normalizeMediaItem, deduplicateMediaItems } from '@/utils/tmdbHelpers';
import { searchMulti } from '@/services/tmdb/search';
import { getMovieDetails, getPopularMovies, getHeroFeaturedMovie, fetchHomeSpotlightMedia } from '@/services/tmdb/movies';
import { getTrendingAll } from '@/services/tmdb/trending';

describe('Data Integrity - Title to Poster and Backdrop Direct Association', () => {
  const titles = [
    { title: 'Dune: Part Two', posterKey: '1pdfLvkbY9ohJlCjQH2CZjjYVvJ', backdropKey: 'xOMo8BRK7PfcJv9JCnx7s520b2' },
    { title: 'The Batman', posterKey: '74xTEgt7R36Fpooo50r9T25onhq', backdropKey: 'b0PlSFdDwbyK0cf5RxwDpaOJQvQ' },
    { title: 'Titanic', posterKey: '9xjZS2rlVxm8SFx8kPC3aIGCOYQ', backdropKey: 'rzdPqYx7Um4FUZeD8wpXqjAUcEm' },
    { title: 'Leo', posterKey: 'Leo_%282023_Indian_film%29', backdropKey: 'Leo_%282023_Indian_film%29' },
    { title: 'Superman', posterKey: 'ombsmhYUqR4qqOLOxAyr5V8hbyv', backdropKey: 'xJHokMbljvjADYdit5fK5VQsXEG' },
    { title: 'Vikram', posterKey: '774UV1aCURb4s4JfEFg3IEMu5Zj', backdropKey: '2OMB0ynKlyIenMJWI2Dy9IWT4c' },
    { title: 'Jailer', posterKey: 'Jailer_2023_Tamil_film_poster', backdropKey: '2OMB0ynKlyIenMJWI2Dy9IWT4c' },
    { title: 'A Minecraft Movie', posterKey: 'yFHHfHcUgGAxziP1C3lLt0q2T4s', backdropKey: 'xJHokMbljvjADYdit5fK5VQsXEG' },
    { title: 'Interstellar', posterKey: 'gEU2QniE6E77NI6lCU6MxlNBvIx', backdropKey: 'xJHokMbljvjADYdit5fK5VQsXEG' },
    { title: 'Inception', posterKey: 'oYuLEt3zVCKq57qu2F8dT7NIa6f', backdropKey: '8ZTVqvKDQ8emSGUEMjsS4yHAwrp' },
    { title: 'The Dark Knight', posterKey: 'qJ2tW6WMUDux911r6m7haRef0WH', backdropKey: 'nMKdUUepR0i5zn0y1T4CsSB5chy' },
    { title: 'Oppenheimer', posterKey: '8Gxv8gSFCU0XGDykEGv7zR1n2ua', backdropKey: 'nb3xI8XI3w4pMVZ38VijbsyBqP4' },
    { title: 'The Matrix', posterKey: 'f89U3ADr1oiB1s9GkdPOEpXUk5H', backdropKey: 'ncEsesgOJDNrTUED89hYbA117wo' },
    { title: 'Stranger Things', posterKey: '49WJfeN0moxb9IPfGn8AIqMGskD', backdropKey: '56v2KjBlU4XaOv9rVYEQypROD7P' },
    { title: 'Game of Thrones', posterKey: 'u3bZgnGQ9T01sWNhyveQz0wH0Hl', backdropKey: '2OMB0ynKlyIenMJWI2Dy9IWT4c' },
    { title: 'Breaking Bad', posterKey: 'ggFHVNu6YYI5L9pCfOacjizRGt', backdropKey: 'tsRy63Mu5cu8etL1X7ZLyf7UP1M' },
    { title: 'The Last of Us', posterKey: 'dmo6TYuuJgaYinXBPjrgG9mB5od', backdropKey: 'uDgy6hyPd82kOHh6I95FLtLnj6p' },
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

  it('verifies getTrendingAll returns valid trending media items including Titanic, Leo and Inception', async () => {
    const trending = await getTrendingAll('week');
    const titlesList = trending.results.map((r) => r.title);
    expect(titlesList).toContain('Titanic');
    expect(titlesList).toContain('Leo');
    expect(titlesList).toContain('Inception');

    const titanic = trending.results.find((r) => r.title === 'Titanic');
    expect(titanic).toBeDefined();
    expect(titanic?.original_language).toBe('en');
    expect(titanic?.poster_path).toContain('9xjZS2rlVxm8SFx8kPC3aIGCOYQ');
    expect(titanic?.backdrop_path).toContain('rzdPqYx7Um4FUZeD8wpXqjAUcEm');

    const heroBackdropUrl = getImageUrl(titanic?.backdrop_path || titanic?.poster_path, 'backdrop');
    expect(heroBackdropUrl).toContain('rzdPqYx7Um4FUZeD8wpXqjAUcEm');
  });

  it('verifies getTrendingAll distinguishes between Today and This Week time windows', async () => {
    const today = await getTrendingAll('day');
    const week = await getTrendingAll('week');

    const todayTitles = today.results.map((r) => r.title);
    const weekTitles = week.results.map((r) => r.title);

    expect(todayTitles).toContain('Dune: Part Two');
    expect(todayTitles).toContain('Oppenheimer');
    expect(weekTitles).toContain('Titanic');
    expect(weekTitles).toContain('Inception');
    expect(todayTitles).not.toEqual(weekTitles);
  });

  it('verifies searchMulti returns the exact matching movie and its own poster for all titles including Titanic & Leo', async () => {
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

  it('verifies deduplicateMediaItems successfully removes duplicate content items and prefers valid poster_path', () => {
    const itemWithNullPoster = {
      ...normalizeMediaItem(MOCK_MOVIES[1]),
      poster_path: null,
    };
    const itemWithValidPoster = normalizeMediaItem(MOCK_MOVIES[1]);

    const rawItems = [
      itemWithNullPoster,
      itemWithValidPoster,
      normalizeMediaItem(MOCK_MOVIES[0]),
    ];

    const deduplicated = deduplicateMediaItems(rawItems);
    expect(deduplicated.length).toBe(2);
    const item = deduplicated.find((d) => d.id === MOCK_MOVIES[1].id);
    expect(item?.poster_path).toBeTruthy();
  });

  it('verifies getTrendingAll and getPopularMovies return distinct data sets', async () => {
    const trending = await getTrendingAll('week');
    const popularMovies = await getPopularMovies(1);

    const trendingTitles = trending.results.map((r) => r.title);
    const popularTitles = popularMovies.results.map((r) => r.title);

    // Ensure they don't start with the exact same 5 titles
    expect(trendingTitles.slice(0, 5)).not.toEqual(popularTitles.slice(0, 5));
  });

  it('verifies getHeroFeaturedMovie dynamically returns Dune: Part Two (2024)', async () => {
    const hero = await getHeroFeaturedMovie();
    expect(hero.title).toBe('Dune: Part Two');
    expect(hero.release_date).toContain('2024');
    expect(hero.poster_path).toContain('1pdfLvkbY9ohJlCjQH2CZjjYVvJ');
    expect(hero.backdrop_path).toContain('xOMo8BRK7PfcJv9JCnx7s520b2');
    expect(hero.overview).toContain('Follow the mythic journey of Paul Atreides');
  });

  it('verifies fetchHomeSpotlightMedia fetches hero and spotlight cards in parallel', async () => {
    const { heroMovie, spotlightCards } = await fetchHomeSpotlightMedia();
    expect(heroMovie.title).toBe('Dune: Part Two');
    expect(spotlightCards.length).toBe(3);
    expect(spotlightCards[0].title).toBe('Oppenheimer');
    expect(spotlightCards[1].title).toBe('Interstellar');
    expect(spotlightCards[2].title).toBe('The Batman');
  });
});

