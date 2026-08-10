import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { HomePage } from '@/pages/Home/HomePage';
import { DiscoverPage } from '@/pages/Discover/DiscoverPage';
import { MoviesPage } from '@/pages/Movies/MoviesPage';
import { TVShowsPage } from '@/pages/TVShows/TVShowsPage';
import { TrendingPage } from '@/pages/Trending/TrendingPage';
import { SearchPage } from '@/pages/Search/SearchPage';
import { MovieDetailsPage } from '@/pages/Details/MovieDetailsPage';
import { TVDetailsPage } from '@/pages/Details/TVDetailsPage';
import { WatchlistPage } from '@/pages/Watchlist/WatchlistPage';
import { FavoritesPage } from '@/pages/Favorites/FavoritesPage';
import { ProfilePage } from '@/pages/Profile/ProfilePage';
import { AboutPage } from '@/pages/About/AboutPage';
import { NotFoundPage } from '@/pages/NotFound/NotFoundPage';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/discover" element={<DiscoverPage />} />
      <Route path="/movies" element={<MoviesPage />} />
      <Route path="/tv-shows" element={<TVShowsPage />} />
      <Route path="/trending" element={<TrendingPage />} />
      <Route path="/search" element={<SearchPage />} />
      <Route path="/movie/:id" element={<MovieDetailsPage />} />
      <Route path="/tv/:id" element={<TVDetailsPage />} />
      <Route path="/watchlist" element={<WatchlistPage />} />
      <Route path="/favorites" element={<FavoritesPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};
