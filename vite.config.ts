import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import fs from 'node:fs';
import path from 'node:path';

const IMAGE_EXT_RE = /\.(jpe?g|png|webp|avif|gif)$/i;

function galleryImagesPlugin(): Plugin {
  const virtualModuleId = 'virtual:gallery-images';
  const resolvedVirtualModuleId = '\0' + virtualModuleId;
  const galleryRoot = fileURLToPath(new URL('./public/images/gallery', import.meta.url));

  const readGalleryMap = (): Record<string, string[]> => {
    const result: Record<string, string[]> = {};
    if (!fs.existsSync(galleryRoot)) return result;

    const entries = fs.readdirSync(galleryRoot, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      const folderPath = path.join(galleryRoot, entry.name);
      const files = fs
        .readdirSync(folderPath, { withFileTypes: true })
        .filter((f) => f.isFile() && IMAGE_EXT_RE.test(f.name))
        .map((f) => f.name)
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

      if (files.length > 0) {
        result[entry.name] = files.map((file) => `/images/gallery/${entry.name}/${file}`);
      }
    }
    return result;
  };

  return {
    name: 'gallery-images-virtual',
    resolveId(id) {
      if (id === virtualModuleId) return resolvedVirtualModuleId;
    },
    load(id) {
      if (id === resolvedVirtualModuleId) {
        return `export default ${JSON.stringify(readGalleryMap())};`;
      }
    },
    configureServer(server) {
      server.watcher.add(galleryRoot);
      const reloadGallery = (filePath: string) => {
        if (filePath.startsWith(galleryRoot)) {
          const mod = server.moduleGraph.getModuleById(resolvedVirtualModuleId);
          if (mod) server.moduleGraph.invalidateModule(mod);
          server.ws.send({ type: 'full-reload' });
        }
      };
      server.watcher.on('add', reloadGallery);
      server.watcher.on('unlink', reloadGallery);
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), galleryImagesPlugin()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
