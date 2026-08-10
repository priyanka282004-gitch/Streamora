import React, { createContext, useContext, useEffect, useState } from 'react';
import { MediaItem } from '@/types/tmdb';
import { useToast } from './ToastContext';

interface FavoritesContextType {
  favorites: MediaItem[];
  addToFavorites: (item: MediaItem) => void;
  removeFromFavorites: (id: number, type: 'movie' | 'tv') => void;
  isFavorite: (id: number, type: 'movie' | 'tv') => boolean;
  toggleFavorite: (item: MediaItem) => void;
  favoritesCount: number;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);
const FAVORITES_STORAGE_KEY = 'streamora_favorites';

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<MediaItem[]>(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const { showToast } = useToast();

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch (e) {
      console.error('Failed to save favorites to localStorage', e);
    }
  }, [favorites]);

  const isFavorite = (id: number, type: 'movie' | 'tv'): boolean => {
    return favorites.some((item) => item.id === id && item.media_type === type);
  };

  const addToFavorites = (item: MediaItem) => {
    if (!isFavorite(item.id, item.media_type)) {
      setFavorites((prev) => [item, ...prev]);
      showToast(`Added "${item.title}" to Favorites`, 'success');
    }
  };

  const removeFromFavorites = (id: number, type: 'movie' | 'tv') => {
    const item = favorites.find((i) => i.id === id && i.media_type === type);
    setFavorites((prev) => prev.filter((i) => !(i.id === id && i.media_type === type)));
    if (item) {
      showToast(`Removed "${item.title}" from Favorites`, 'info');
    }
  };

  const toggleFavorite = (item: MediaItem) => {
    if (isFavorite(item.id, item.media_type)) {
      removeFromFavorites(item.id, item.media_type);
    } else {
      addToFavorites(item);
    }
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
        toggleFavorite,
        favoritesCount: favorites.length,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = (): FavoritesContextType => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};
