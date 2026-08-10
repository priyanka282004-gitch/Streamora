import React, { createContext, useContext, useEffect, useState } from 'react';
import { MediaItem } from '@/types/tmdb';
import { useToast } from './ToastContext';

interface WatchlistContextType {
  watchlist: MediaItem[];
  addToWatchlist: (item: MediaItem) => void;
  removeFromWatchlist: (id: number, type: 'movie' | 'tv') => void;
  isInWatchlist: (id: number, type: 'movie' | 'tv') => boolean;
  toggleWatchlist: (item: MediaItem) => void;
  watchlistCount: number;
}

const WatchlistContext = createContext<WatchlistContextType | undefined>(undefined);
const WATCHLIST_STORAGE_KEY = 'streamora_watchlist';

export const WatchlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [watchlist, setWatchlist] = useState<MediaItem[]>(() => {
    try {
      const saved = localStorage.getItem(WATCHLIST_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const { showToast } = useToast();

  useEffect(() => {
    try {
      localStorage.setItem(WATCHLIST_STORAGE_KEY, JSON.stringify(watchlist));
    } catch (e) {
      console.error('Failed to save watchlist to localStorage', e);
    }
  }, [watchlist]);

  const isInWatchlist = (id: number, type: 'movie' | 'tv'): boolean => {
    return watchlist.some((item) => item.id === id && item.media_type === type);
  };

  const addToWatchlist = (item: MediaItem) => {
    if (!isInWatchlist(item.id, item.media_type)) {
      setWatchlist((prev) => [item, ...prev]);
      showToast(`Added "${item.title}" to Watchlist`, 'success');
    }
  };

  const removeFromWatchlist = (id: number, type: 'movie' | 'tv') => {
    const item = watchlist.find((i) => i.id === id && i.media_type === type);
    setWatchlist((prev) => prev.filter((i) => !(i.id === id && i.media_type === type)));
    if (item) {
      showToast(`Removed "${item.title}" from Watchlist`, 'info');
    }
  };

  const toggleWatchlist = (item: MediaItem) => {
    if (isInWatchlist(item.id, item.media_type)) {
      removeFromWatchlist(item.id, item.media_type);
    } else {
      addToWatchlist(item);
    }
  };

  return (
    <WatchlistContext.Provider
      value={{
        watchlist,
        addToWatchlist,
        removeFromWatchlist,
        isInWatchlist,
        toggleWatchlist,
        watchlistCount: watchlist.length,
      }}
    >
      {children}
    </WatchlistContext.Provider>
  );
};

export const useWatchlist = (): WatchlistContextType => {
  const context = useContext(WatchlistContext);
  if (!context) {
    throw new Error('useWatchlist must be used within a WatchlistProvider');
  }
  return context;
};
