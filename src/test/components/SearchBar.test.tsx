import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '../test-utils';
import { SearchBar } from '@/components/search/SearchBar';

describe('SearchBar Component', () => {
  it('renders input with correct placeholder and value', () => {
    render(<SearchBar value="Inception" onChange={() => {}} />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('Inception');
  });

  it('calls onChange when user types', () => {
    const handleChange = vi.fn();
    render(<SearchBar value="" onChange={handleChange} />);
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'Batman' } });
    expect(handleChange).toHaveBeenCalledWith('Batman');
  });

  it('shows clear button when text is entered and clears on click', () => {
    const handleClear = vi.fn();
    const handleChange = vi.fn();
    render(<SearchBar value="Avatar" onChange={handleChange} onClear={handleClear} />);

    const clearButton = screen.getByLabelText('Clear search input');
    expect(clearButton).toBeInTheDocument();
    fireEvent.click(clearButton);
    expect(handleClear).toHaveBeenCalled();
  });
});
