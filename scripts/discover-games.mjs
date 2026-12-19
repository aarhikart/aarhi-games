import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const hubRoot = path.resolve(__dirname, '..');
const gamesAllDir = path.resolve(hubRoot, '..', 'Games-all');
const publicGamesDir = path.resolve(hubRoot, 'public', 'games');
const outFile = path.resolve(hubRoot, 'src', 'data', 'discoveredGames.json');

function slugify(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function extractTitle(htmlPath, fallback) {
  try {
    const content = fs.readFileSync(htmlPath, 'utf8');
    const match = content.match(/<title>([^<]+)<\/title>/i);
    if (match && match[1]) {
      return match[1].trim();
    }
  } catch {
    // ignore read error
  }
  return fallback;
}

function copyRuntimeGames(srcRoot, destRoot) {
  fs.rmSync(destRoot, { recursive: true, force: true });
  fs.mkdirSync(destRoot, { recursive: true });

  const entries = fs.readdirSync(srcRoot, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const gameDir = path.join(srcRoot, entry.name);
    const distIndex = path.join(gameDir, 'dist', 'index.html');
    const rootIndex = path.join(gameDir, 'index.html');

    if (fs.existsSync(distIndex)) {
      const targetDist = path.join(destRoot, entry.name, 'dist');
      fs.cpSync(path.join(gameDir, 'dist'), targetDist, { recursive: true });
    } else if (fs.existsSync(rootIndex)) {
      const targetDir = path.join(destRoot, entry.name);
      fs.cpSync(gameDir, targetDir, {
        recursive: true,
        filter: (src) => !src.includes(`${path.sep}node_modules`),
      });
    }
  }
}

function scanGames(rootDir) {
  const entries = fs.readdirSync(rootDir, { withFileTypes: true });
  const games = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const folderName = entry.name;
    const folderPath = path.join(rootDir, folderName);
    const distEntry = path.join(folderPath, 'dist', 'index.html');
    const rootEntry = path.join(folderPath, 'index.html');

    let entryRel = null;
    let buildType = 'static-html';
    if (fs.existsSync(distEntry)) {
      entryRel = `${folderName}/dist/index.html`;
      buildType = 'vite-dist';
    } else if (fs.existsSync(rootEntry)) {
      entryRel = `${folderName}/index.html`;
      buildType = 'single-file';
    } else {
      continue;
    }

    const fullEntry = path.join(rootDir, entryRel);
    const stat = fs.statSync(fullEntry);
    const htmlTitle = extractTitle(fullEntry, folderName);

    games.push({
      folderName,
      slug: slugify(folderName),
      htmlTitle,
      buildType,
      playUrl: `/games/${entryRel.split('/').map(encodeURIComponent).join('/')}`,
      lastModified: stat.mtime.toISOString(),
      sizeBytes: stat.size,
    });
  }

  games.sort((a, b) => a.folderName.localeCompare(b.folderName));
  return games;
}

function discover() {
  let sourceDir = null;

  if (fs.existsSync(gamesAllDir)) {
    // Local development: sync read-only runtime copies into public/games/
    // so deployments (e.g. Vercel) work even when ../Games-all isn't in the repo.
    sourceDir = gamesAllDir;
    copyRuntimeGames(gamesAllDir, publicGamesDir);
    console.log('[discover-games] Synced runtime game copies into public/games/.');
  } else if (fs.existsSync(publicGamesDir)) {
    // Cloud build (e.g. Vercel): discover from committed public/games/
    sourceDir = publicGamesDir;
    console.log('[discover-games] Using bundled games from public/games/.');
  } else if (fs.existsSync(outFile)) {
    // Never overwrite existing manifest if neither folder is present
    console.warn('[discover-games] No Games-all or public/games found; keeping existing manifest.');
    return;
  } else {
    console.warn('[discover-games] No game directories found.');
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, JSON.stringify([], null, 2) + '\n', 'utf8');
    return;
  }

  const games = scanGames(sourceDir);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, JSON.stringify(games, null, 2) + '\n', 'utf8');
  console.log(`[discover-games] Found ${games.length} playable games.`);
}

discover();
