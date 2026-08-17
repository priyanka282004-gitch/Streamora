import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '../test-utils';
import { PosterImage } from '@/components/common/PosterImage';

describe('PosterImage Component', () => {
  it('renders image when a valid poster path is provided', () => {
    render(<PosterImage src="/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg" alt="Titanic" />);

    const img = screen.getByAltText('Titanic');
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute('src', expect.stringContaining('9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg'));
  });

  it('renders consistent custom placeholder fallback when src is null or empty', () => {
    render(<PosterImage src={null} alt="Mystery Movie" />);

    expect(screen.getByRole('img', { name: /Mystery Movie - Poster Unavailable/i })).toBeInTheDocument();
    expect(screen.getByText('Mystery Movie')).toBeInTheDocument();
    expect(screen.getByText('POSTER UNAVAILABLE')).toBeInTheDocument();
  });

  it('switches to fallback placeholder when image onError event fires', () => {
    render(<PosterImage src="https://invalid-url.example/broken.jpg" alt="Broken Title" />);

    const img = screen.getByAltText('Broken Title');
    expect(img).toBeInTheDocument();

    // Trigger onError
    fireEvent.error(img);

    expect(screen.getByRole('img', { name: /Broken Title - Poster Unavailable/i })).toBeInTheDocument();
    expect(screen.getByText('Broken Title')).toBeInTheDocument();
    expect(screen.getByText('POSTER UNAVAILABLE')).toBeInTheDocument();
  });
});
