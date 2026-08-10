import React from 'react';
import { Link } from 'react-router-dom';
import { Film, Github, Shield, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-auto border-t border-slate-800/80 bg-dark-bg text-slate-400 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand Info */}
        <div className="flex flex-col gap-4 md:col-span-1">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 to-cyan-400 flex items-center justify-center shadow-lg shadow-brand-600/30">
              <Film className="w-5 h-5 text-white" />
            </div>
            <span className="font-extrabold text-xl tracking-wider text-white">
              STREAM<span className="text-brand-500">ORA</span>
            </span>
          </Link>
          <p className="text-sm text-slate-400 leading-relaxed">
            Discover what to watch. Explore what you love. Streamora is a modern entertainment discovery frontend project built for 2026.
          </p>
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span>Powered by TMDB API</span>
          </div>
        </div>

        {/* Quick Navigation */}
        <div className="flex flex-col gap-3">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider">Navigation</h4>
          <ul className="flex flex-col gap-2 text-sm">
            <li>
              <Link to="/" className="hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link to="/discover" className="hover:text-white transition-colors">
                Discover
              </Link>
            </li>
            <li>
              <Link to="/movies" className="hover:text-white transition-colors">
                Movies
              </Link>
            </li>
            <li>
              <Link to="/tv-shows" className="hover:text-white transition-colors">
                TV Shows
              </Link>
            </li>
            <li>
              <Link to="/trending" className="hover:text-white transition-colors">
                Trending
              </Link>
            </li>
          </ul>
        </div>

        {/* User Library & Personalization */}
        <div className="flex flex-col gap-3">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider">Personalized</h4>
          <ul className="flex flex-col gap-2 text-sm">
            <li>
              <Link to="/search" className="hover:text-white transition-colors">
                Search Engine
              </Link>
            </li>
            <li>
              <Link to="/watchlist" className="hover:text-white transition-colors">
                My Watchlist
              </Link>
            </li>
            <li>
              <Link to="/favorites" className="hover:text-white transition-colors">
                My Favorites
              </Link>
            </li>
            <li>
              <Link to="/profile" className="hover:text-white transition-colors">
                Profile & Settings
              </Link>
            </li>
          </ul>
        </div>

        {/* Project Technology & Links */}
        <div className="flex flex-col gap-3">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider">Resources</h4>
          <ul className="flex flex-col gap-2 text-sm">
            <li>
              <Link to="/about" className="hover:text-white transition-colors font-medium text-brand-400">
                About & Architecture
              </Link>
            </li>
            <li className="flex items-center gap-2">
              <Github className="w-4 h-4 text-slate-400" />
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                GitHub Repository
              </a>
            </li>
            <li className="text-xs text-slate-400 mt-2">
              Built with React, TypeScript, Vite, Tailwind CSS, TanStack Query & Vitest.
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
        <p>© 2026 Streamora. Designed & Developed for 2026 Production Portfolios.</p>
        <div className="flex items-center gap-1">
          <span>Crafted with</span>
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          <span>for cinematic discovery</span>
        </div>
      </div>
    </footer>
  );
};
