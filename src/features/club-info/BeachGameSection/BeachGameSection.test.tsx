import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BEACH_GAME_URL } from '../../../shared/utils/config';
import { BeachGameSection } from './BeachGameSection';

describe('BeachGameSection', () => {
  it('links to the game in a new tab', () => {
    render(<BeachGameSection />);

    expect(screen.getByRole('region', { name: 'Zagraj online' })).toBeInTheDocument();

    const link = screen.getByRole('link', { name: 'Zagraj teraz' });
    expect(link).toHaveAttribute('href', BEACH_GAME_URL);
    expect(link).toHaveAttribute('target', '_blank');
  });

  it('opens the same game from the screenshot without a second link for screen readers', () => {
    const { container } = render(<BeachGameSection />);

    expect(container.querySelector('img')?.closest('a')).toHaveAttribute('href', BEACH_GAME_URL);
    expect(within(container).getAllByRole('link')).toHaveLength(1);
  });
});
