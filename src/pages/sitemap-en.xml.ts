import { getCollection } from 'astro:content';
import { livePosts, postUrl } from '../lib/posts';
import { GROUP_SLUGS } from '../data/catalog';
import { SURFACES } from '../data/surfaces';
import { STATIC_PAGES } from './sitemap.xml';

// English app pages, guides and blog only (no Lịch âm), with lastmod, listed in robots.txt.
// A short list Google can read in full; the full list stays in /sitemap.xml.
const site = 'https://deeplyai.app';

export async function GET() {
  const entries = await getCollection('apps');
  const posts = await livePosts();
  const day = (d: Date) => d.toISOString().slice(0, 10);
  const newest = posts.length ? day(posts[0].data.published) : undefined;
  const rows: [string, string | undefined][] = [
    ['/', newest],
    ['/guides/', newest],
    ['/blog/', newest],
    ...posts.map((p): [string, string] => [postUrl(p), day(p.data.updated ?? p.data.published)]),
    ...GROUP_SLUGS.map((g): [string, undefined] => [`/apps/${g}/`, undefined]),
    ...entries.filter((e) => !e.data.page).map((e): [string, undefined] => [`/apps/${e.id}/`, undefined]),
    ...SURFACES.map((s): [string, undefined] => [`/platforms/${s.slug}/`, undefined]),
    ...STATIC_PAGES.filter((p) => p !== '/' && !p.startsWith('/vi/')).map((p): [string, undefined] => [p, undefined]),
  ];
  const seen = new Set<string>();
  const urls = rows
    .filter(([p]) => !seen.has(p) && seen.add(p))
    .map(([p, m]) => `  <url><loc>${site}${p}</loc>${m ? `<lastmod>${m}</lastmod>` : ''}</url>`)
    .join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml' },
  });
}
