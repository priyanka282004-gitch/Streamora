import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Film,
  Compass,
  TrendingUp,
  Tv,
  Bookmark,
  Heart,
  Search,
  Sun,
  Moon,
  User,
  Menu,
  X,
  Shuffle,
} from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { useWatchlist } from '@/context/WatchlistContext';
import { useFavorites } from '@/context/FavoritesContext';
import { IconButton } from '@/components/common/IconButton';
import { getMockMediaList } from '@/services/tmdb/mockData';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const { watchlistCount } = useWatchlist();
  const { favoritesCount } = useFavorites();
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Home', path: '/', icon: Film },
    { name: 'Discover', path: '/discover', icon: Compass },
    { name: 'Movies', path: '/movies', icon: Film },
    { name: 'TV Shows', path: '/tv-shows', icon: Tv },
    { name: 'Trending', path: '/trending', icon: TrendingUp },
  ];

  const handleSurpriseMe = () => {
    const list = getMockMediaList();
    const randomItem = list[Math.floor(Math.random() * list.length)];
    if (randomItem.media_type === 'movie') {
      navigate(`/movie/${randomItem.id}`);
    } else {
      navigate(`/tv/${randomItem.id}`);
    }
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-dark-bg/85 dark:bg-dark-bg/85 light:bg-white/85 border-b border-slate-800/80 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-brand-500 rounded-xl p-1">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 via-purple-600 to-cyan-400 flex items-center justify-center shadow-lg shadow-brand-600/30 group-hover:scale-105 transition-transform duration-200">
            <Film className="w-6 h-6 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-xl tracking-wider text-white dark:text-white light:text-slate-900 font-sans">
              STREAM<span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-cyan-400">ORA</span>
            </span>
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 -mt-1">
              Discovery
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-100 p-1.5 rounded-2xl border border-slate-800/80">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50 ${
                    isActive
                      ? 'bg-brand-600 text-white shadow-md shadow-brand-600/30 font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60 dark:text-slate-300 dark:hover:text-white'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                {link.name}
              </NavLink>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* Surprise Me Button */}
          <button
            onClick={handleSurpriseMe}
            title="Surprise Me (Random Movie/TV)"
            className="hidden sm:flex items-center gap-2 px-3 py-2 text-xs font-semibold rounded-xl bg-gradient-to-r from-purple-600/20 to-cyan-500/20 text-cyan-300 border border-cyan-500/30 hover:border-cyan-400 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 active:scale-95"
          >
            <Shuffle className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>Surprise Me</span>
          </button>

          {/* Search Button */}
          <Link to="/search">
            <IconButton
              icon={<Search className="w-5 h-5" />}
              ariaLabel="Search movies and TV shows"
              variant="ghost"
            />
          </Link>

          {/* Watchlist Icon Link */}
          <Link to="/watchlist" className="relative">
            <IconButton
              icon={<Bookmark className="w-5 h-5" />}
              ariaLabel="Watchlist"
              variant="ghost"
            />
            {watchlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-scale-in">
                {watchlistCount}
              </span>
            )}
          </Link>

          {/* Favorites Icon Link */}
          <Link to="/favorites" className="relative hidden sm:block">
            <IconButton
              icon={<Heart className="w-5 h-5" />}
              ariaLabel="Favorites"
              variant="ghost"
            />
            {favoritesCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-rose-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-md">
                {favoritesCount}
              </span>
            )}
          </Link>

          {/* Theme Toggle */}
          <IconButton
            icon={theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-indigo-400" />}
            ariaLabel={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            onClick={toggleTheme}
            variant="ghost"
          />

          {/* Profile Icon Link */}
          <Link to="/profile" className="hidden sm:block">
            <IconButton
              icon={<User className="w-5 h-5" />}
              ariaLabel="User Profile"
              variant="ghost"
            />
          </Link>

          {/* Mobile Hamburger Menu Toggle */}
          <div className="lg:hidden">
            <IconButton
              icon={mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              ariaLabel="Toggle Navigation Menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              variant="secondary"
            />
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-800 bg-dark-bg/95 backdrop-blur-2xl p-4 flex flex-col gap-2 animate-slide-up shadow-2xl">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50 ${
                    isActive
                      ? 'bg-brand-600 text-white font-semibold shadow-lg shadow-brand-600/30'
                      : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                  }`
                }
              >
                <Icon className="w-5 h-5" />
                {link.name}
              </NavLink>
            );
          })}

          <div className="pt-2 border-t border-slate-800 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleSurpriseMe();
              }}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-slate-800 text-cyan-300 font-semibold border border-cyan-500/30"
            >
              <Shuffle className="w-4 h-4 text-cyan-400" />
              <span>Surprise Me</span>
            </button>

            <Link
              to="/profile"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-slate-300 hover:bg-slate-800/80 hover:text-white"
            >
              <User className="w-5 h-5" />
              Profile & Preferences
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
