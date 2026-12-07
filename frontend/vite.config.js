import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Drapeaux officiels (bibliothèque flag-icons, licence MIT) servis sous /flags/<code ISO>.svg.
// Seul le drapeau demandé est téléchargé par le navigateur.
const FLAGS_DIR = fileURLToPath(new URL('./node_modules/flag-icons/flags/4x3/', import.meta.url));
const isCountryFlag = (f) => /^[a-z]{2}\.svg$/.test(f);

function flags() {
  return {
    name: 'sds-flags',
    configureServer(server) {
      server.middlewares.use('/flags', (req, res, next) => {
        const file = (req.url || '').replace(/^\//, '').split('?')[0];
        if (!isCountryFlag(file)) return next();
        res.setHeader('Content-Type', 'image/svg+xml');
        res.end(readFileSync(FLAGS_DIR + file));
      });
    },
    generateBundle() {
      for (const file of readdirSync(FLAGS_DIR).filter(isCountryFlag)) {
        this.emitFile({ type: 'asset', fileName: `flags/${file}`, source: readFileSync(FLAGS_DIR + file) });
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), flags()],
  server: {
    port: 5173,
    // En développement, /api est redirigé vers le backend FastAPI.
    proxy: {
      '/api': 'http://localhost:8000',
    },
  },
});
