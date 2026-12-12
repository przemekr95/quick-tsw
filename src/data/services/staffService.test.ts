import { describe, expect, it, vi } from 'vitest';
import { getStaffData } from './staffService';

vi.mock('virtual:hover-photos', () => ({ default: ['/images/team/milosz_budzilko_2.jpg'] }));

describe('staffService', () => {
  it('returns staff data for mezczyzni', async () => {
    const data = await getStaffData('mezczyzni');

    expect(data.length).toBeGreaterThan(0);
  });

  it('adds the _2 photo only to staff members who have one', async () => {
    const data = await getStaffData('mezczyzni');

    expect(data.filter((member) => member.hoverPhotoSrc)).toEqual([
      expect.objectContaining({
        lastName: 'Budziłko',
        hoverPhotoSrc: '/images/team/milosz_budzilko_2.jpg',
      }),
    ]);
  });
});
