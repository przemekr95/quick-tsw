import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MatchForm } from './MatchForm';

afterEach(cleanup);

describe('MatchForm', () => {
  it('lists results from the oldest match with a label and readable titles', () => {
    render(<MatchForm form={['W', 'P', '-']} label="Nasza forma" />);

    expect(screen.getByText('Nasza forma')).toBeInTheDocument();
    const items = within(screen.getByRole('list', { name: 'Nasza forma' })).getAllByRole(
      'listitem',
    );
    expect(items.map((item) => item.textContent)).toEqual(['W', 'P', '-']);
    expect(items.map((item) => item.getAttribute('title'))).toEqual([
      'wygrana',
      'porażka',
      'brak meczu',
    ]);
  });
});
