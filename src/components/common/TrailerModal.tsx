import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Modal } from './Modal';
import { Video } from '@/types/tmdb';
import { getMediaVideos, selectBestTrailer } from '@/services/tmdb/videos';
import { Film, Loader2 } from 'lucide-react';

export interface TrailerModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  mediaId?: number;
  mediaType?: 'movie' | 'tv';
  videos?: Video[];
}

export const TrailerModal: React.FC<TrailerModalProps> = ({
  isOpen,
  onClose,
  title,
  mediaId,
  mediaType = 'movie',
  videos: initialVideos,
}) => {
  // If initialVideos is provided and not empty, use it directly
  // Otherwise, fetch videos if mediaId is available
  const shouldFetch = isOpen && Boolean(mediaId) && (!initialVideos || initialVideos.length === 0);

  const { data: fetchedVideos, isLoading } = useQuery({
    queryKey: ['mediaVideos', mediaType, mediaId],
    queryFn: () => getMediaVideos(mediaId!, mediaType),
    enabled: shouldFetch,
    staleTime: 1000 * 60 * 10,
  });

  const allVideos = (initialVideos && initialVideos.length > 0) ? initialVideos : (fetchedVideos || []);
  const bestTrailer = selectBestTrailer(allVideos);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Official Trailer — ${title}`}>
      {isLoading ? (
        <div className="flex flex-col items-center justify-center text-center py-16 px-4 gap-3">
          <Loader2 className="w-8 h-8 text-brand-500 animate-spin" />
          <span className="text-sm font-medium text-slate-300">Loading official trailer...</span>
        </div>
      ) : bestTrailer && bestTrailer.key ? (
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black shadow-inner">
          <iframe
            src={`https://www.youtube.com/embed/${bestTrailer.key}?autoplay=1&rel=0`}
            title={`${title} Official Trailer`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full border-0"
          />
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center py-12 px-4 gap-4">
          <div className="p-4 rounded-full bg-slate-800/80 text-brand-400">
            <Film className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-bold text-white">Trailer not available for this title yet</h3>
          <p className="text-sm text-slate-400 max-w-md">
            No official trailer is currently linked for &quot;{title}&quot;. Check back soon or explore related titles.
          </p>
        </div>
      )}
    </Modal>
  );
};
