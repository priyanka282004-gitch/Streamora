import React, { useState } from 'react';
import { MOOD_OPTIONS } from '@/constants/moods';
import { MediaItem, MoodOption } from '@/types/tmdb';
import { MovieCarousel } from '@/components/movie/MovieCarousel';
import { getMockMediaList } from '@/services/tmdb/mockData';
import { deduplicateMediaItems } from '@/utils/tmdbHelpers';
import { Sparkles } from 'lucide-react';

export interface MoodDiscoveryProps {
  onOpenTrailer: (item: MediaItem) => void;
  excludeId?: number;
}

export const MoodDiscovery: React.FC<MoodDiscoveryProps> = ({ onOpenTrailer, excludeId }) => {
  const [selectedMood, setSelectedMood] = useState<MoodOption>(MOOD_OPTIONS[0]);

  const allItems = deduplicateMediaItems(
    getMockMediaList().filter((item) => (excludeId ? item.id !== excludeId : true))
  );

  const filteredItems = allItems.filter((item) => {
    if (!item.genre_ids) return false;
    return item.genre_ids.some((id) => selectedMood.genreIds.includes(id));
  });

  return (
    <section className="my-6 sm:my-8 p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-slate-800 flex flex-col gap-6 shadow-xl">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs uppercase tracking-widest">
          <Sparkles className="w-4 h-4" />
          <span>Interactive Mood Engine</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          What are you in the mood for?
        </h2>
        <p className="text-sm text-slate-400 max-w-xl">
          Select an emotional tone and let Streamora surface matching movies and TV shows instantly.
        </p>
      </div>

      {/* Mood Selector Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {MOOD_OPTIONS.map((mood) => {
          const isSelected = selectedMood.id === mood.id;
          return (
            <button
              key={mood.id}
              onClick={() => setSelectedMood(mood)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-500 border ${
                isSelected
                  ? 'bg-gradient-to-r ' + mood.color + ' text-white border-transparent shadow-lg scale-105'
                  : 'bg-slate-800/80 text-slate-300 border-slate-700/60 hover:bg-slate-700 hover:text-white'
              }`}
            >
              <span>{mood.emoji}</span>
              <span>{mood.name}</span>
            </button>
          );
        })}
      </div>

      {/* Matching Carousel */}
      <div className="mt-2">
        <MovieCarousel
          title={`${selectedMood.emoji} ${selectedMood.name}`}
          subtitle={selectedMood.description}
          items={filteredItems.length > 0 ? filteredItems : allItems}
          onOpenTrailer={onOpenTrailer}
        />
      </div>
    </section>
  );
};
