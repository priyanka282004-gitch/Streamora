import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '../test-utils';
import { useFavorites } from '@/context/FavoritesContext';
import { MediaItem } from '@/types/tmdb';

const mockItem: MediaItem = {
  id: 8888,
  title: 'Test Favorite Series',
  overview: 'A show for testing favorites context.',
  poster_path: null,
  backdrop_path: null,
  release_date: '2026-02-01',
  vote_average: 9.0,
  vote_count: 500,
  popularity: 90,
  media_type: 'tv',
};

const FavoritesTestComponent = () => {
  const { favorites, favoritesCount, addToFavorites, removeFromFavorites, isFavorite } = useFavorites();
  return (
    <div>
      <span data-testid="count">{favoritesCount}</span>
      <span data-testid="is-fav">{isFavorite(mockItem.id, 'tv') ? 'yes' : 'no'}</span>
      <button onClick={() => addToFavorites(mockItem)}>Add Fav</button>
      <button onClick={() => removeFromFavorites(mockItem.id, 'tv')}>Remove Fav</button>
      <div data-testid="list">
        {favorites.map((i) => (
          <span key={i.id}>{i.title}</span>
        ))}
      </div>
    </div>
  );
};

describe('FavoritesContext', () => {
  it('adds and removes favorites accurately', () => {
    render(<FavoritesTestComponent />);
    expect(screen.getByTestId('count').textContent).toBe('0');
    expect(screen.getByTestId('is-fav').textContent).toBe('no');

    fireEvent.click(screen.getByText('Add Fav'));
    expect(screen.getByTestId('count').textContent).toBe('1');
    expect(screen.getByTestId('is-fav').textContent).toBe('yes');

    fireEvent.click(screen.getByText('Remove Fav'));
    expect(screen.getByTestId('count').textContent).toBe('0');
    expect(screen.getByTestId('is-fav').textContent).toBe('no');
  });
});
