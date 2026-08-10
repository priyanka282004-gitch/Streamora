import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '../test-utils';
import { TrailerModal } from '@/components/common/TrailerModal';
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

  it('renders trailer unavailable message when no videos exist', () => {
    render(
      <TrailerModal
        isOpen={true}
        onClose={vi.fn()}
        title="Mystery Film"
        videos={[]}
      />
    );

    expect(screen.getByText('Trailer Unavailable')).toBeInTheDocument();
  });
});
