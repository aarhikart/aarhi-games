import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const GAMES_SOURCE_DIR = path.resolve(__dirname, '..', 'Games-all');
const PUBLIC_GAMES_DIR = path.resolve(__dirname, 'public', 'games');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.wasm': 'application/wasm',
};

function createGamesMiddleware(rootDir) {
  return (req, res, next) => {
    const rawUrl = req.url || '';
    if (!rawUrl.startsWith('/games/')) return next();

    const urlPath = decodeURIComponent(rawUrl.split('?')[0].split('#')[0]);
    const relativePath = urlPath.slice('/games/'.length);
    const resolved = path.resolve(rootDir, relativePath);

    // Security: strictly prevent directory traversal outside rootDir
    if (!resolved.startsWith(rootDir + path.sep) && resolved !== rootDir) {
      res.statusCode = 403;
      res.end('Forbidden');
      return;
    }

    let filePath = resolved;
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      const indexCandidate = path.join(filePath, 'index.html');
      if (fs.existsSync(indexCandidate)) {
        filePath = indexCandidate;
      }
    }

    if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
      res.statusCode = 404;
      res.end('Game asset not found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');
    res.setHeader('Cache-Control', 'no-cache');
    fs.createReadStream(filePath).pipe(res);
  };
}

function resolveGamesRoot() {
  if (fs.existsSync(GAMES_SOURCE_DIR)) return GAMES_SOURCE_DIR;
  return PUBLIC_GAMES_DIR;
}

function gamesAllPlugin() {
  return {
    name: 'serve-games-all',
    configureServer(server) {
      server.middlewares.use(createGamesMiddleware(resolveGamesRoot()));
    },
    configurePreviewServer(server) {
      const distGames = path.resolve(__dirname, 'dist', 'games');
      const root = fs.existsSync(distGames) ? distGames : resolveGamesRoot();
      server.middlewares.use(createGamesMiddleware(root));
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), gamesAllPlugin()],
  server: {
    port: 5173,
    open: false,
  },
  preview: {
    port: 4173,
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    emptyOutDir: true,
  },
});
