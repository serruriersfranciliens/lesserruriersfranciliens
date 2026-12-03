import { execFileSync } from 'node:child_process';
import type { APIRoute } from 'astro';
import { absoluteUrl, pages } from '@/content/seo';

// Date of the deployed revision, not of the build: Google distrusts a `lastmod` that changes
// without a content change. CI checks out a single commit, so HEAD's commit date is enough.
function lastModified(): string {
  try {
    return execFileSync('git', ['log', '-1', '--format=%cs'], { encoding: 'utf8' }).trim();
  } catch {
    // No git available (e.g. a tarball build): fall back to the previous behaviour.
    return new Date().toISOString().slice(0, 10);
  }
}

export const GET: APIRoute = () => {
  const lastmod = lastModified();
  const urls = pages
    .filter((p) => !p.noindex && p.priority !== undefined)
    .map(
      (p) =>
        `  <url><loc>${absoluteUrl(p.path)}</loc><lastmod>${lastmod}</lastmod><priority>${p.priority!.toFixed(1)}</priority></url>`,
    );
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
  );
};
