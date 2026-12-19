import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const gamesAllDir = path.resolve(__dirname, '..', '..', 'Games-all');
const outFile = path.resolve(__dirname, '..', 'src', 'data', 'discoveredGames.json');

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

function discover() {
  if (!fs.existsSync(gamesAllDir)) {
    console.warn(`[discover-games] Folder not found: ${gamesAllDir}`);
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, JSON.stringify([], null, 2));
    return;
  }

  const entries = fs.readdirSync(gamesAllDir, { withFileTypes: true });
  const games = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const folderName = entry.name;
    const folderPath = path.join(gamesAllDir, folderName);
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

    const fullEntry = path.join(gamesAllDir, entryRel);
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
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, JSON.stringify(games, null, 2) + '\n', 'utf8');
  console.log(`[discover-games] Found ${games.length} playable games in Games-all.`);
}

discover();
