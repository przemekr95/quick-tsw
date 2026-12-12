import { describe, expect, it, vi } from 'vitest';
import type { PlayerPosition } from '../../shared/types/domain';
import { getTeamData } from './teamService';

vi.mock('virtual:hover-photos', () => ({ default: ['/images/team/przemek_rura_2.jpg'] }));

const knownPositions: PlayerPosition[] = [
  'Rozgrywający',
  'Atakujący',
  'Przyjmujący',
  'Środkowy',
  'Libero',
];

describe('teamService', () => {
  it('returns roster data for mezczyzni', async () => {
    const data = await getTeamData('mezczyzni');

    expect(data.length).toBeGreaterThan(0);
  });

  it('assigns every player one of the known positions', async () => {
    const data = await getTeamData('mezczyzni');

    for (const player of data) {
      expect(knownPositions).toContain(player.position);
    }
  });

  it('adds the _2 photo only to players who have one', async () => {
    const data = await getTeamData('mezczyzni');
    const withHoverPhoto = data.filter((player) => player.hoverPhotoSrc);

    expect(withHoverPhoto).toEqual([
      expect.objectContaining({
        lastName: 'Rura',
        photoSrc: '/images/team/przemek_rura.jpg',
        hoverPhotoSrc: '/images/team/przemek_rura_2.jpg',
      }),
    ]);
  });
});
