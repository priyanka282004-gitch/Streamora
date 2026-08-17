import { useState, useEffect, useCallback } from 'react';
import { MediaItem } from '@/types/tmdb';

const RECENTLY_VIEWED_KEY = 'streamora_recently_viewed';
const MAX_RECENT_ITEMS = 20;

const isVidamuyarchi = (item: MediaItem): boolean => {
  return (
    item.id === 1137050 ||
    Boolean(item.title && (item.title.toLowerCase().includes('vidamuyarchi') || item.title.toLowerCase().includes('vidaamuyarchi'))) ||
    Boolean(item.original_title && (item.original_title.toLowerCase().includes('vidamuyarchi') || item.original_title.toLowerCase().includes('vidaamuyarchi')))
  );
};

export const useRecentlyViewed = () => {
  const [recentlyViewed, setRecentlyViewed] = useState<MediaItem[]>(() => {
    try {
      const saved = localStorage.getItem(RECENTLY_VIEWED_KEY);
      if (!saved) return [];
      const parsed: MediaItem[] = JSON.parse(saved);
      if (!Array.isArray(parsed)) return [];
      const cleaned = parsed.filter((item) => !isVidamuyarchi(item));
      if (cleaned.length !== parsed.length) {
        localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(cleaned));
      }
      return cleaned;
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
      // Remove duplicate if exists by composite id + media_type, and filter out any Vidamuyarchi entry
      const filtered = prev.filter(
        (i) => !isVidamuyarchi(i) && !(i.id === item.id && (i.media_type || 'movie') === (item.media_type || 'movie'))
      );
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
