import React from 'react';
import { useTheme, Theme } from '@/context/ThemeContext';
import { useWatchlist } from '@/context/WatchlistContext';
import { useFavorites } from '@/context/FavoritesContext';
import { useRecentlyViewed } from '@/hooks/useRecentlyViewed';
import { User, Sun, Moon, Monitor, Bookmark, Heart, Clock, ShieldCheck } from 'lucide-react';
import { isApiKeyValid } from '@/services/tmdb/client';

export const ProfilePage: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const { watchlistCount } = useWatchlist();
  const { favoritesCount } = useFavorites();
  const { recentlyViewedCount } = useRecentlyViewed();

  const apiKeyActive = isApiKeyValid();

  const themes: Array<{ id: Theme; name: string; icon: React.ReactNode }> = [
    { id: 'dark', name: 'Cinematic Dark', icon: <Moon className="w-5 h-5 text-indigo-400" /> },
    { id: 'light', name: 'Clean Light', icon: <Sun className="w-5 h-5 text-amber-400" /> },
    { id: 'system', name: 'System Preference', icon: <Monitor className="w-5 h-5 text-slate-400" /> },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col gap-8">
      {/* Profile Header */}
      <div className="p-8 rounded-3xl bg-dark-card border border-slate-800 shadow-2xl flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
        <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-brand-600 to-cyan-400 p-1 shadow-xl shrink-0">
          <div className="w-full h-full rounded-[22px] bg-dark-bg flex items-center justify-center">
            <User className="w-10 h-10 text-brand-400" />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Streamora User Profile</h1>
          <p className="text-sm text-slate-400">
            Frontend Client Preferences & Activity Statistics
          </p>
          <div className="flex items-center gap-2 mt-1 justify-center sm:justify-start">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
                apiKeyActive
                  ? 'bg-emerald-950/60 text-emerald-300 border-emerald-800'
                  : 'bg-amber-950/60 text-amber-300 border-amber-800'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              {apiKeyActive ? 'Live TMDB API Active' : 'Offline Fallback Mode Active'}
            </span>
          </div>
        </div>
      </div>

      {/* Activity Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-6 rounded-3xl bg-dark-card border border-slate-800 flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-brand-600/20 text-brand-400">
            <Bookmark className="w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-black text-white">{watchlistCount}</span>
            <span className="text-xs text-slate-400 font-medium">Watchlist Items</span>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-dark-card border border-slate-800 flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-rose-600/20 text-rose-400">
            <Heart className="w-6 h-6 fill-rose-400" />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-black text-white">{favoritesCount}</span>
            <span className="text-xs text-slate-400 font-medium">Favorite Titles</span>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-dark-card border border-slate-800 flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-cyan-600/20 text-cyan-400">
            <Clock className="w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-black text-white">{recentlyViewedCount}</span>
            <span className="text-xs text-slate-400 font-medium">Recently Viewed</span>
          </div>
        </div>
      </div>

      {/* Theme Selection Section */}
      <div className="p-8 rounded-3xl bg-dark-card border border-slate-800 shadow-xl flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-bold text-white tracking-tight">Theme & Appearance</h2>
          <p className="text-sm text-slate-400">
            Select your preferred visual style for Streamora.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {themes.map((t) => {
            const isSelected = theme === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTheme(t.id)}
                className={`flex items-center gap-3 p-4 rounded-2xl border transition-all text-left ${
                  isSelected
                    ? 'bg-brand-600/20 border-brand-500 text-white shadow-lg'
                    : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {t.icon}
                <span className="font-semibold text-sm">{t.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
