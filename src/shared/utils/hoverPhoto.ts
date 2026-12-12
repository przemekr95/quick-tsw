import hoverPhotoFiles from 'virtual:hover-photos';

const availableHoverPhotos: ReadonlySet<string> = new Set(hoverPhotoFiles);

// The second photo shares the first one's name with a `_2` suffix:
// /images/team/jan_kowalski.jpg -> /images/team/jan_kowalski_2.jpg.
export function hoverPhotoFor(
  photoSrc: string,
  availablePhotos: ReadonlySet<string> = availableHoverPhotos,
): string | undefined {
  const candidate = photoSrc.replace(/(\.[^./]+)$/, '_2$1');

  return candidate !== photoSrc && availablePhotos.has(candidate) ? candidate : undefined;
}

// Players come from the panel unvalidated, so a missing photo must not break
// the whole roster.
export function withHoverPhoto<T extends { photoSrc?: string | null; hoverPhotoSrc?: string }>(
  item: T,
): T {
  const hoverPhotoSrc = item.photoSrc ? hoverPhotoFor(item.photoSrc) : undefined;

  return hoverPhotoSrc ? { ...item, hoverPhotoSrc } : item;
}
