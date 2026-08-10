import { describe, it, expect } from 'vitest';
import { render, screen } from '../test-utils';
import { MovieCard } from '@/components/movie/MovieCard';
import { MOCK_MOVIES } from '@/services/tmdb/mockData';

describe('MovieCard Component', () => {
  it('renders movie title, release year, and rating correctly', () => {
    const movie = MOCK_MOVIES[0]; // Interstellar
    render(<MovieCard item={movie} />);

    expect(screen.getByText('Interstellar')).toBeInTheDocument();
    expect(screen.getByText('2014')).toBeInTheDocument();
    expect(screen.getByText('8.4')).toBeInTheDocument();
  });

  it('renders media type badge', () => {
    const movie = MOCK_MOVIES[0];
    render(<MovieCard item={movie} />);

    expect(screen.getByText('movie')).toBeInTheDocument();
  });
});
