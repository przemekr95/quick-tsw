/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string;
}

declare module 'virtual:hover-photos' {
  const hoverPhotos: readonly string[];
  export default hoverPhotos;
}
