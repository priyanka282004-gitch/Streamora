import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '../test-utils';
import { useWatchlist } from '@/context/WatchlistContext';
import { MediaItem } from '@/types/tmdb';

const mockItem: MediaItem = {
  id: 9999,
  title: 'Test Movie',
  overview: 'A movie for testing watchlist context.',
  poster_path: null,
  backdrop_path: null,
  release_date: '2026-01-01',
  vote_average: 8.5,
  vote_count: 100,
  popularity: 50,
  media_type: 'movie',
};

const WatchlistTestComponent = () => {
  const { watchlist, watchlistCount, addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();
  return (
    <div>
      <span data-testid="count">{watchlistCount}</span>
      <span data-testid="is-in">{isInWatchlist(mockItem.id, 'movie') ? 'yes' : 'no'}</span>
      <button onClick={() => addToWatchlist(mockItem)}>Add Item</button>
      <button onClick={() => removeFromWatchlist(mockItem.id, 'movie')}>Remove Item</button>
      <div data-testid="list">
        {watchlist.map((i) => (
          <span key={i.id}>{i.title}</span>
        ))}
      </div>
    </div>
  );
};

describe('WatchlistContext', () => {
  it('adds and removes items properly with reactive counts', () => {
    render(<WatchlistTestComponent />);
    expect(screen.getByTestId('count').textContent).toBe('0');
    expect(screen.getByTestId('is-in').textContent).toBe('no');

    fireEvent.click(screen.getByText('Add Item'));
    expect(screen.getByTestId('count').textContent).toBe('1');
    expect(screen.getByTestId('is-in').textContent).toBe('yes');

    fireEvent.click(screen.getByText('Remove Item'));
    expect(screen.getByTestId('count').textContent).toBe('0');
    expect(screen.getByTestId('is-in').textContent).toBe('no');
  });
});
