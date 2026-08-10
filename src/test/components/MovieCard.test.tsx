import { describe, it, expect } from 'vitest';
import { render, screen } from '../test-utils';
import { MovieCard } from '@/components/movie/MovieCard';
import { MOCK_MOVIES } from '@/services/tmdb/mockData';

describe('MovieCard Component', () => {
  it('renders movie title, release year, and rating correctly', () => {
    const movie = MOCK_MOVIES.find((m) => m.title === 'Titanic') || MOCK_MOVIES[0];
    render(<MovieCard item={movie} />);

    expect(screen.getByText(movie.title)).toBeInTheDocument();
    expect(screen.getByText(movie.release_date.substring(0, 4))).toBeInTheDocument();
    expect(screen.getByText(movie.vote_average.toString())).toBeInTheDocument();
  });

  it('renders media type badge', () => {
    const movie = MOCK_MOVIES[0];
    render(<MovieCard item={movie} />);

    expect(screen.getByText('movie')).toBeInTheDocument();
  });
});
