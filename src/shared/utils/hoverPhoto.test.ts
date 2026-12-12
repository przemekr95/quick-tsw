import { describe, expect, it, vi } from 'vitest';
import { hoverPhotoFor, withHoverPhoto } from './hoverPhoto';

vi.mock('virtual:hover-photos', () => ({ default: ['/images/team/jan_kowalski_2.jpg'] }));

const available = new Set(['/images/team/jan_kowalski_2.jpg', '/images/team/adam_nowak_2.png']);

describe('hoverPhotoFor', () => {
  it('returns the _2 photo when it exists', () => {
    expect(hoverPhotoFor('/images/team/jan_kowalski.jpg', available)).toBe(
      '/images/team/jan_kowalski_2.jpg',
    );
    expect(hoverPhotoFor('/images/team/adam_nowak.png', available)).toBe(
      '/images/team/adam_nowak_2.png',
    );
  });

  it('returns nothing when there is no _2 photo', () => {
    expect(hoverPhotoFor('/images/team/piotr_zielinski.jpg', available)).toBeUndefined();
    expect(hoverPhotoFor('/images/backgrounds/avatar.png', available)).toBeUndefined();
  });

  it('requires the same extension as the main photo', () => {
    expect(hoverPhotoFor('/images/team/jan_kowalski.png', available)).toBeUndefined();
  });

  it('ignores a photo without an extension', () => {
    expect(hoverPhotoFor('/images/team/jan_kowalski', available)).toBeUndefined();
  });
});

describe('withHoverPhoto', () => {
  it('adds the _2 photo listed at build time', () => {
    expect(withHoverPhoto({ photoSrc: '/images/team/jan_kowalski.jpg' })).toEqual({
      photoSrc: '/images/team/jan_kowalski.jpg',
      hoverPhotoSrc: '/images/team/jan_kowalski_2.jpg',
    });
  });

  it('returns the item unchanged without a _2 photo', () => {
    const item = { photoSrc: '/images/team/adam_nowak.jpg' };

    expect(withHoverPhoto(item)).toBe(item);
  });

  it('returns the item unchanged when the panel sends no photo', () => {
    const withoutPhoto = { photoSrc: null };
    const withEmptyPhoto = { photoSrc: '' };

    expect(withHoverPhoto(withoutPhoto)).toBe(withoutPhoto);
    expect(withHoverPhoto(withEmptyPhoto)).toBe(withEmptyPhoto);
  });
});
