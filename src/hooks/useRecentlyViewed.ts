import { useState, useEffect, useCallback } from 'react';
import { MediaItem } from '@/types/tmdb';

const RECENTLY_VIEWED_KEY = 'streamora_recently_viewed';
const MAX_RECENT_ITEMS = 20;

export const useRecentlyViewed = () => {
  const [recentlyViewed, setRecentlyViewed] = useState<MediaItem[]>(() => {
    try {
      const saved = localStorage.getItem(RECENTLY_VIEWED_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(recentlyViewed));
    } catch (e) {
      console.error('Failed to save recently viewed items', e);
    }
  }, [recentlyViewed]);

  const addRecentlyViewed = useCallback((item: MediaItem) => {
    setRecentlyViewed((prev) => {
      // Remove duplicate if exists
      const filtered = prev.filter((i) => !(i.id === item.id && i.media_type === item.media_type));
      // Prepend new item and limit length
      return [item, ...filtered].slice(0, MAX_RECENT_ITEMS);
    });
  }, []);

  const clearRecentlyViewed = useCallback(() => {
    setRecentlyViewed([]);
  }, []);

  return {
    recentlyViewed,
    addRecentlyViewed,
    clearRecentlyViewed,
    recentlyViewedCount: recentlyViewed.length,
  };
};
