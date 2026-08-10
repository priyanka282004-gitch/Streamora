import React, { useState } from 'react';
import { useFavorites } from '@/context/FavoritesContext';
import { MovieGrid } from '@/components/movie/MovieGrid';
import { EmptyState } from '@/components/common/EmptyState';
import { TrailerModal } from '@/components/common/TrailerModal';
import { MediaItem } from '@/types/tmdb';
import { Heart } from 'lucide-react';

export const FavoritesPage: React.FC = () => {
  const { favorites, favoritesCount } = useFavorites();
  const [selectedTrailerMedia, setSelectedTrailerMedia] = useState<MediaItem | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-widest">
          <Heart className="w-4 h-4 fill-rose-400" />
          <span>Curated Favorites</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          My Favorites
        </h1>
        <p className="text-sm text-slate-400">
          {favoritesCount === 0
            ? 'Your top favorite movies and TV series will appear here.'
            : `You have ${favoritesCount} favorited title${favoritesCount > 1 ? 's' : ''}.`}
        </p>
      </div>

      {favorites.length > 0 ? (
        <MovieGrid items={favorites} onOpenTrailer={(item) => setSelectedTrailerMedia(item)} />
      ) : (
        <EmptyState
          icon={<Heart className="w-12 h-12 text-rose-500 fill-rose-500" />}
          title="No favorites added yet"
          description="Click the heart icon on any movie or show card to save it as an all-time favorite."
          actionText="Browse Popular Titles"
          actionLink="/trending"
        />
      )}

      {selectedTrailerMedia && (
        <TrailerModal
          isOpen={Boolean(selectedTrailerMedia)}
          onClose={() => setSelectedTrailerMedia(null)}
          title={selectedTrailerMedia.title}
          mediaId={selectedTrailerMedia.id}
          mediaType={selectedTrailerMedia.media_type}
        />
      )}
    </div>
  );
};
