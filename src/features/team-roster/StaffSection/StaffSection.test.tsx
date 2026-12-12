import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import type { StaffMember } from '../../../shared/types/domain';
import { StaffSection } from './StaffSection';

afterEach(() => {
  cleanup();
});

const staff: StaffMember[] = [
  {
    role: 'Trener',
    firstName: 'Anna',
    lastName: 'Nowak',
    photoSrc: '/images/backgrounds/hero-m.jpg',
  },
  {
    role: 'Statystyk',
    firstName: 'Piotr',
    lastName: 'Wiśniewski',
    photoSrc: '/images/backgrounds/hero-m.jpg',
  },
];

describe('StaffSection', () => {
  it('renders a card for the coach and the stats analyst', () => {
    render(<StaffSection staff={staff} />);

    expect(screen.getByRole('heading', { name: 'Sztab szkoleniowy' })).toBeInTheDocument();
    expect(screen.getByText('Anna Nowak')).toBeInTheDocument();
    expect(screen.getByText('Trener')).toBeInTheDocument();
    expect(screen.getByText('Piotr Wiśniewski')).toBeInTheDocument();
    expect(screen.getByText('Statystyk')).toBeInTheDocument();
  });

  it('adds the second photo, hidden from screen readers, when a staff member has one', () => {
    const hoverPhotoSrc = '/images/team/anna_nowak_2.jpg';

    render(<StaffSection staff={[{ ...staff[0], hoverPhotoSrc }, staff[1]]} />);

    const [withSecondPhoto, withoutSecondPhoto] = screen.getAllByRole('listitem');

    expect(within(withSecondPhoto).getAllByRole('img')).toHaveLength(1);
    expect(within(withSecondPhoto).getByRole('presentation')).toHaveAttribute('src', hoverPhotoSrc);
    expect(within(withoutSecondPhoto).queryByRole('presentation')).not.toBeInTheDocument();
  });
});
