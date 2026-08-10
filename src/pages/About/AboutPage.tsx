import React from 'react';
import { Film, Code, ShieldCheck, Zap, Sparkles, CheckCircle2 } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const techStack = [
    { name: 'React 18+', role: 'UI Framework & Component Architecture' },
    { name: 'TypeScript', role: 'Strict Static Type Checking & Interfaces' },
    { name: 'Vite 6+', role: 'Next-Gen Frontend Tooling & HMR Bundler' },
    { name: 'Tailwind CSS v3', role: 'Utility-First Custom Design System' },
    { name: 'TanStack Query v5', role: 'Server State Management & Caching' },
    { name: 'React Router v6', role: 'Client-side Declarative Routing' },
    { name: 'Vitest & RTL', role: 'Unit & Component Integration Testing' },
    { name: 'TMDB API', role: 'The Movie Database REST Data API' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-12">
      {/* Hero Header */}
      <div className="flex flex-col gap-4 text-center items-center">
        <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-brand-600 to-cyan-400 flex items-center justify-center shadow-xl shadow-brand-600/30">
          <Film className="w-9 h-9 text-white" />
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          About Streamora
        </h1>
        <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
          A production-grade movie and TV show discovery platform engineered with React, TypeScript, and modern frontend best practices.
        </p>
      </div>

      {/* Highlights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-dark-card border border-slate-800 flex flex-col gap-3">
          <Zap className="w-8 h-8 text-amber-400" />
          <h3 className="text-lg font-bold text-white">Instant Search & Filtering</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            Real-time debounced multi-search across thousands of films and series with URL-synced parameter filters.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-dark-card border border-slate-800 flex flex-col gap-3">
          <Sparkles className="w-8 h-8 text-cyan-400" />
          <h3 className="text-lg font-bold text-white">Mood Discovery Engine</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            Curated mood mapping matching emotional tones (Adrenaline, Cozy, Sci-Fi, Mind Bending) to genre categories.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-dark-card border border-slate-800 flex flex-col gap-3">
          <ShieldCheck className="w-8 h-8 text-emerald-400" />
          <h3 className="text-lg font-bold text-white">Resilient API & Fallbacks</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            Robust service layer interfacing with TMDB API or providing offline mock data when credentials are not configured.
          </p>
        </div>
      </div>

      {/* Tech Stack Breakdown */}
      <div className="p-8 rounded-3xl bg-dark-card border border-slate-800 flex flex-col gap-6">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <Code className="w-6 h-6 text-brand-400" />
          <h2 className="text-xl font-bold text-white">Technology Stack & Architecture</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {techStack.map((item) => (
            <div key={item.name} className="flex items-start gap-3 p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
              <CheckCircle2 className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
              <div className="flex flex-col">
                <span className="font-bold text-sm text-white">{item.name}</span>
                <span className="text-xs text-slate-400">{item.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
