import { existsSync, readdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import type { Plugin } from 'vite';

const MODULE_ID = 'virtual:hover-photos';
const RESOLVED_ID = `\0${MODULE_ID}`;
const PHOTO_DIR = 'images/team';
const HOVER_PHOTO = /_2\.(?:jpe?g|png|webp|avif)$/i;

export function listHoverPhotos(photoDir: string): string[] {
  if (!existsSync(photoDir)) {
    return [];
  }

  return readdirSync(photoDir)
    .filter((file) => HOVER_PHOTO.test(file))
    .sort()
    .map((file) => `/${PHOTO_DIR}/${file}`);
}

// Lists the second photos (`<name>_2.jpg`) in public/images/team, so the app
// knows at build time which players have one, without requesting files that
// may not exist.
export function hoverPhotos(): Plugin {
  let photoDir = '';

  return {
    name: 'quick-tsw:hover-photos',
    configResolved(config) {
      photoDir = resolve(config.publicDir, PHOTO_DIR);
    },
    resolveId(id) {
      return id === MODULE_ID ? RESOLVED_ID : undefined;
    },
    load(id) {
      if (id !== RESOLVED_ID) {
        return undefined;
      }

      return `export default ${JSON.stringify(listHoverPhotos(photoDir))};`;
    },
    configureServer(server) {
      const refresh = (file: string) => {
        if (!HOVER_PHOTO.test(file) || resolve(dirname(file)) !== photoDir) {
          return;
        }

        const module = server.moduleGraph.getModuleById(RESOLVED_ID);
        if (module) {
          server.moduleGraph.invalidateModule(module);
        }
        server.ws.send({ type: 'full-reload' });
      };

      server.watcher.on('add', refresh).on('unlink', refresh);
    },
  };
}
