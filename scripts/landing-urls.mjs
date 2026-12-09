// Ad landing pages are served without a trailing slash, so the Google Ads final URL
// (/ppc-emergency) answers directly instead of redirecting first.
// Cloudflare Pages serves dist/name.html at /name.
import { existsSync, readdirSync, renameSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
for (const name of readdirSync(dist)) {
  const index = join(dist, name, 'index.html');
  if (!name.startsWith('ppc-') || !existsSync(index)) continue;
  renameSync(index, join(dist, `${name}.html`));
  rmSync(join(dist, name), { recursive: true });
  console.log(`landing page: /${name}`);
}
