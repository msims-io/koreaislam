import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SURAHS } from '../data/surahs';
import { lastModified } from '../lib/lastmod';

// Every page in Korean (root) and English (/en/), with its last-updated date from git and
// links to its other-language version (hreflang), as Google and Naver recommend.
const source = (p: string, en: boolean): string | undefined => {
  const q = p.match(/^\/questions\/([^/]+)\/$/);
  if (q) return `src/content/${en ? 'questions-en' : 'questions'}/${q[1]}.md`;
  if (/^\/verses\/[^/]+\/$/.test(p)) return 'src/data/surahs.ts';
  if (p === '/verses/') return 'src/data/verses.ts';
  if (p === '/prayer/') return 'src/data/salah.ts';
  if (p === '/mosques/') return 'src/data/mosques.ts';
  if (p === '/questions/') return `src/content/${en ? 'questions-en' : 'questions'}`;
  if (p === '/') return `src/views/Home.astro`;
  if (p === '/you/') return `src/pages/${en ? 'en/' : ''}you/index.astro`;
  return `src/pages/${en ? 'en/' : ''}${p.replace(/^\/|\/$/g, '')}.astro`;
};

export const GET: APIRoute = async ({ site }) => {
  const qs = await getCollection('questions');
  const ko = ['/', '/questions/', '/you/', '/you/christian/', '/you/buddhist/', '/you/non-religious/', '/verses/',
    ...SURAHS.map((s) => `/verses/${s.slug}/`), '/prayer/', '/mosques/', '/ask/', '/about/',
    ...qs.map((q) => `/questions/${q.id}/`)];
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const url = (p: string) => new URL(base + p, site).href;
  const entry = (p: string, en: boolean) => {
    const loc = en ? `/en${p}` : p;
    const mod = (() => { const f = source(p, en); return f ? lastModified(f) : undefined; })();
    return [
      `  <url>`,
      `    <loc>${url(loc)}</loc>`,
      ...(mod ? [`    <lastmod>${mod}</lastmod>`] : []),
      `    <xhtml:link rel="alternate" hreflang="ko" href="${url(p)}"/>`,
      `    <xhtml:link rel="alternate" hreflang="en" href="${url(`/en${p}`)}"/>`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${url(p)}"/>`,
      `  </url>`,
    ].join('\n');
  };
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${[
    ...ko.map((p) => entry(p, false)),
    ...ko.map((p) => entry(p, true)),
  ].join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
