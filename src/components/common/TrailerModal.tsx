import React from 'react';
import { Modal } from './Modal';
import { Video } from '@/types/tmdb';
import { Film } from 'lucide-react';

export interface TrailerModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  videos?: Video[];
}

export const TrailerModal: React.FC<TrailerModalProps> = ({
  isOpen,
  onClose,
  title,
  videos = [],
}) => {
  // Find official trailer or teaser
  const trailer =
    videos.find((v) => v.site === 'YouTube' && v.type === 'Trailer' && v.official) ||
    videos.find((v) => v.site === 'YouTube' && (v.type === 'Trailer' || v.type === 'Teaser')) ||
    videos[0];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Official Trailer — ${title}`}>
      {trailer ? (
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black shadow-inner">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${trailer.key}?autoplay=1&rel=0`}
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
          <h3 className="text-xl font-bold text-white">Trailer Unavailable</h3>
          <p className="text-sm text-slate-400 max-w-md">
            No official trailer is currently linked for &quot;{title}&quot;. Check back soon or explore related titles.
          </p>
        </div>
      )}
    </Modal>
  );
};
