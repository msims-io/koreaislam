// Makes the share images (1200x630 PNG) shown when a page is shared on KakaoTalk, Instagram, X, Facebook
// and in search results, plus the PNG app icons. Run after a build, then commit what changed under public/:
//
//   npm run build && node scripts/og-images.mjs
//
// Each page's image goes to public/og/<ko|en>/<page>.png (see the `image` prop in src/layouts/Base.astro).
// Pages without their own image use public/og/<lang>/default.png. Needs Playwright with Chromium
// (npx playwright install chromium). Optional: OG_FONT_DIR=<folder with Pretendard-*.otf> to use local fonts
// instead of loading Pretendard from the jsDelivr CDN.
import { readdir, readFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const DIST = 'dist';
const OUT = 'public';

const fontDir = process.env.OG_FONT_DIR;
const fontCss = fontDir
  ? [400, 600, 700, 800]
      .map((w) => {
        const name = { 400: 'Regular', 600: 'SemiBold', 700: 'Bold', 800: 'ExtraBold' }[w];
        return `@font-face{font-family:Pretendard;font-weight:${w};src:url('${pathToFileURL(join(fontDir, `Pretendard-${name}.otf`)).href}')}`;
      })
      .join('')
  : `@import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css');`;

const LOGO = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#2f6b5e"/><path d="M38 16a17 17 0 1 0 0 32 14 14 0 1 1 0-32z" fill="#faf8f4"/><circle cx="44" cy="25" r="3" fill="#faf8f4"/></svg>`;

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const unesc = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

const card = ({ title, eyebrow, site, domain, lang }) => `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><style>
${fontCss}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;font-family:Pretendard,sans-serif;background:#faf8f4;color:#1d2321;word-break:keep-all;overflow-wrap:break-word}
.wrap{position:absolute;inset:0;padding:72px 80px;display:flex;flex-direction:column}
.bar{position:absolute;left:0;top:0;bottom:0;width:18px;background:#2f6b5e}
.eyebrow{font-size:30px;font-weight:700;color:#2f6b5e;letter-spacing:-0.01em}
h1{margin-top:22px;font-weight:800;letter-spacing:-0.035em;line-height:1.28;font-size:${title.length > 44 ? 54 : title.length > 26 ? 64 : 76}px;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}
.foot{margin-top:auto;display:flex;align-items:center;gap:18px;font-size:30px;font-weight:700}
.foot svg{width:56px;height:56px}
.domain{margin-left:auto;color:#6b736f;font-weight:600}
</style></head><body><div class="bar"></div><div class="wrap">
<div class="eyebrow">${esc(eyebrow)}</div><h1>${esc(title)}</h1>
<div class="foot">${LOGO}<span>${esc(site)}</span><span class="domain">${esc(domain)}</span></div>
</div></body></html>`;

// Same naming as the `image` props in the views: questions/<id>, verses/<slug>, you/<slug>, and section pages.
const imageFor = (rel) => {
  const m = rel.match(/^(en\/)?(.*)$/);
  const lang = m[1] ? 'en' : 'ko';
  const p = m[2].replace(/\/?index\.html$/, '');
  if (p === '' ) return { lang, key: 'default' };
  if (/^(questions|verses|you)\/[^/]+$/.test(p) || ['questions', 'verses', 'you', 'mosques', 'prayer'].includes(p)) return { lang, key: p };
  return null;
};

const walk = async (d, acc = []) => {
  for (const e of await readdir(d, { withFileTypes: true })) {
    const p = join(d, e.name);
    if (e.isDirectory()) await walk(p, acc);
    else if (e.name === 'index.html') acc.push(p);
  }
  return acc;
};

const pages = [];
for (const file of await walk(DIST)) {
  const rel = file.slice(DIST.length + 1).replace(/\\/g, '/');
  const target = imageFor(rel);
  if (!target) continue;
  const html = await readFile(file, 'utf8');
  const lang = target.lang;
  const site = lang === 'en' ? 'Islam Iyagi' : '이슬람 이야기';
  const ogTitle = unesc(html.match(/<meta property="og:title" content="([^"]*)"/)?.[1] ?? site);
  let eyebrow = lang === 'en' ? 'Honest answers about Islam' : '이슬람에 대한 솔직한 답, 한국어로';
  const crumbs = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)]
    .map((x) => { try { return JSON.parse(x[1]); } catch { return null; } })
    .find((x) => x && x['@type'] === 'BreadcrumbList');
  if (crumbs && crumbs.itemListElement.length > 2) eyebrow = crumbs.itemListElement.at(-2).name;
  const title = target.key === 'default' ? (lang === 'en' ? 'Questions about Islam, answered honestly' : '이슬람이 궁금할 때, 솔직한 답부터') : ogTitle;
  pages.push({ out: join(OUT, 'og', lang, `${target.key}.png`), title, eyebrow, site, lang });
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
for (const p of pages) {
  await mkdir(dirname(p.out), { recursive: true });
  await page.setContent(card({ ...p, domain: 'islamiyagi.com' }), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: p.out, type: 'png' });
  console.log(p.out);
}

// App icons (home screen, search results, Organization logo).
for (const size of [180, 192, 512]) {
  const name = size === 180 ? 'apple-touch-icon.png' : `icon-${size}.png`;
  const iconPage = await browser.newPage({ viewport: { width: size, height: size } });
  // Full-bleed square: phones round the corners themselves.
  await iconPage.setContent(`<body style="margin:0">${LOGO.replace('rx="14"', 'rx="0"').replace('<svg ', `<svg width="${size}" height="${size}" `)}</body>`);
  await iconPage.screenshot({ path: join(OUT, name), omitBackground: false });
  await iconPage.close();
  if (!existsSync(join(OUT, name))) throw new Error(`icon not written: ${name}`);
  console.log(join(OUT, name));
}
await browser.close();
