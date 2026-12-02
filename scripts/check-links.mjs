// Checks that every internal link of the built site points to a file that exists in `dist/`.
// Run after `npm run build`: `npm run check:links`. CI runs it before publishing.
// External URLs (http, https, //), mailto:, tel: and same-page fragments are ignored: the
// point is to catch a page renamed or deleted without its inbound links being updated.

import { readdir, readFile, stat } from 'node:fs/promises';
import { join, relative, resolve } from 'node:path';

const DIST = 'dist';
const HREF = /(?:href|src)="([^"]*)"/g;
// Fragments that GitHub Pages serves from `dist/` but that are not links we can resolve.
const IGNORED_PREFIXES = ['http://', 'https://', '//', 'mailto:', 'tel:', 'javascript:', 'data:'];

async function htmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((entry) => {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) return htmlFiles(path);
      return entry.name.endsWith('.html') ? [path] : [];
    }),
  );
  return files.flat();
}

async function exists(path) {
  try {
    const stats = await stat(path);
    return stats.isFile();
  } catch {
    return false;
  }
}

// Astro is built with `format: 'file'`: `/contact` is served by `dist/contact.html`.
async function targetsFor(urlPath) {
  const decoded = decodeURIComponent(urlPath);
  const clean = decoded.replace(/^\/+/, '');
  if (clean === '') return [join(DIST, 'index.html')];
  if (clean.endsWith('/')) return [join(DIST, clean, 'index.html')];
  return [join(DIST, clean), join(DIST, `${clean}.html`), join(DIST, clean, 'index.html')];
}

async function check(file) {
  const html = await readFile(file, 'utf8');
  const from = `/${relative(DIST, file).replace(/\\/g, '/')}`;
  const broken = [];

  for (const [, rawHref] of html.matchAll(HREF)) {
    if (rawHref === '' || rawHref.startsWith('#')) continue;
    if (IGNORED_PREFIXES.some((prefix) => rawHref.startsWith(prefix))) continue;

    // Drop the query and fragment, then resolve relative links against the current page URL.
    const path = rawHref.split(/[?#]/)[0];
    if (path === '') continue;
    const base = path.startsWith('/') ? path : new URL(path, `https://x${from}`).pathname;

    const candidates = await targetsFor(base);
    const found = await Promise.all(candidates.map(exists));
    if (!found.includes(true)) broken.push(rawHref);
  }

  return broken;
}

const files = await htmlFiles(DIST);
const results = await Promise.all(files.map(async (file) => ({ file, broken: await check(file) })));
const failures = results.filter((result) => result.broken.length > 0);

for (const { file, broken } of failures) {
  console.error(`${relative(DIST, file)}: ${broken.length} broken link(s)`);
  for (const href of broken) console.error(`  ${href}`);
}

const count = results.reduce((total, result) => total + result.broken.length, 0);
if (count > 0) {
  console.error(`\n${count} broken internal link(s) in ${failures.length} page(s).`);
  process.exit(1);
}

console.log(`${files.length} pages checked, no broken internal link.`);
