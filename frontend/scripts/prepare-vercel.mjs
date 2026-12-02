import { copyFileSync, existsSync } from 'node:fs';

const appEntry = 'dist/index.html';
const landingEntry = 'dist/landing/index.html';

if (!existsSync(appEntry) || !existsSync(landingEntry)) {
  throw new Error('Both the React app and existing landing page must be built.');
}

copyFileSync(appEntry, 'dist/app.html');
copyFileSync(landingEntry, appEntry);
