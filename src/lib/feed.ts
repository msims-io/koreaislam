// RSS feed of the question pages, one per language. Naver Search Advisor and some readers use it to find new pages.
import { getCollection } from 'astro:content';
import { UI, localePath, type Lang } from '../i18n';
import { lastModified } from './lastmod';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function feed(lang: Lang, site: URL) {
  const t = UI[lang];
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const url = (p: string) => new URL(base + localePath(lang, p), site).href;
  const qs = await getCollection(lang === 'en' ? 'questionsEn' : 'questions');
  const items = qs
    .map((q) => ({ q, date: lastModified(`src/content/${lang === 'en' ? 'questions-en' : 'questions'}/${q.id}.md`) }))
    .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${esc(t.siteName)}</title>
  <link>${url('/')}</link>
  <description>${esc(t.description)}</description>
  <language>${lang === 'en' ? 'en' : 'ko'}</language>
  <atom:link href="${url('/rss.xml')}" rel="self" type="application/rss+xml"/>
${items
  .map(({ q, date }) => `  <item>
    <title>${esc(q.data.title)}</title>
    <link>${url(`/questions/${q.id}/`)}</link>
    <guid>${url(`/questions/${q.id}/`)}</guid>
    <description>${esc(q.data.answer)}</description>
    <category>${esc(t.categories[q.data.category as keyof typeof t.categories])}</category>${date ? `\n    <pubDate>${new Date(date).toUTCString()}</pubDate>` : ''}
  </item>`)
  .join('\n')}
</channel>
</rss>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
