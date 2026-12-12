import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { listHoverPhotos } from './hoverPhotos.ts';

describe('listHoverPhotos', () => {
  let photoDir = '';

  beforeEach(() => {
    photoDir = mkdtempSync(join(tmpdir(), 'hover-photos-'));
  });

  afterEach(() => {
    rmSync(photoDir, { recursive: true, force: true });
  });

  it('lists only the _2 photos, sorted, as public paths', () => {
    for (const file of [
      'karol_sala_2.jpg',
      'karol_sala.jpg',
      'adam_nowak_2.webp',
      'jan_kowalski_2.JPG',
      'notatki_2.txt',
      'zdjecie_22.jpg',
    ]) {
      writeFileSync(join(photoDir, file), '');
    }

    expect(listHoverPhotos(photoDir)).toEqual([
      '/images/team/adam_nowak_2.webp',
      '/images/team/jan_kowalski_2.JPG',
      '/images/team/karol_sala_2.jpg',
    ]);
  });

  it('returns an empty list when the folder does not exist', () => {
    expect(listHoverPhotos(join(photoDir, 'brak'))).toEqual([]);
  });
});
