// Copies the Ginou web app (repo root) into www/ for the native apps. The service worker is left out:
// inside the app the files are already on the phone.
import { cpSync, rmSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const app = join(dirname(fileURLToPath(import.meta.url)), '..');
const root = join(app, '..');
const www = join(app, 'www');
rmSync(www, { recursive: true, force: true });
mkdirSync(www, { recursive: true });
for (const f of ['index.html', 'manifest.webmanifest', 'assets', 'icons']) {
  if (existsSync(join(root, f))) cpSync(join(root, f), join(www, f), { recursive: true });
}
console.log('Ginou web app copied to www/');
