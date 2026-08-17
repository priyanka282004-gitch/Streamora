import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '../test-utils';
import { TrailerModal } from '@/components/common/TrailerModal';
import { selectBestTrailer } from '@/services/tmdb/videos';
import { Video } from '@/types/tmdb';

describe('TrailerModal Component', () => {
  it('renders iframe when official trailer is provided', () => {
    const mockVideos: Video[] = [
      {
        id: 'v1',
        key: 'kVrqfYjkTdQ',
        name: 'Titanic Official Trailer',
        site: 'YouTube',
        type: 'Trailer',
        official: true,
      },
    ];

    render(
      <TrailerModal
        isOpen={true}
        onClose={vi.fn()}
        title="Titanic"
        videos={mockVideos}
      />
    );

    expect(screen.getByTitle('Titanic Official Trailer')).toBeInTheDocument();
    const iframe = screen.getByTitle('Titanic Official Trailer');
    expect(iframe).toHaveAttribute('src', expect.stringContaining('kVrqfYjkTdQ'));
  });

  it('selects official trailer over non-official teaser by priority', () => {
    const mockVideos: Video[] = [
      {
        id: 'v1',
        key: 'clip_key_123',
        name: 'Behind the scenes',
        site: 'YouTube',
        type: 'Clip',
        official: false,
      },
      {
        id: 'v2',
        key: 'teaser_key_456',
        name: 'Teaser 1',
        site: 'YouTube',
        type: 'Teaser',
        official: false,
      },
      {
        id: 'v3',
        key: 'official_trailer_789',
        name: 'Main Official Trailer',
        site: 'YouTube',
        type: 'Trailer',
        official: true,
      },
    ];

    const best = selectBestTrailer(mockVideos);
    expect(best?.key).toBe('official_trailer_789');
  });

  it('renders trailer unavailable message when no videos exist', () => {
    render(
      <TrailerModal
        isOpen={true}
        onClose={vi.fn()}
        title="Mystery Film"
        videos={[]}
      />
    );

    expect(screen.getByText('Trailer not available for this title yet')).toBeInTheDocument();
  });
});
