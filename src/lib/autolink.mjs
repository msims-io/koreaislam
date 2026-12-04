// Turns the first mention of a key word in a question's body into a link to the page that explains it
// (e.g. the first "히잡" links to the hijab question). Runs on the built HTML, between the
// <!--al-start--> and <!--al-end--> markers that QuestionPage.astro puts around the body.
// Words and targets live in src/data/links.ts (AUTOLINK). Skips headings, quotes, bold text,
// existing links, and links to the page itself or to a page the body already links to.
import { AUTOLINK } from '../data/links.ts';

const MAX_LINKS = 6;
const SKIP = new Set(['a', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'blockquote', 'code', 'pre', 'strong', 'figcaption', 'script', 'style']);
const START = '<!--al-start-->';
const END = '<!--al-end-->';

export function autolinkHtml(html, lang, selfPath) {
  const i = html.indexOf(START);
  const j = html.indexOf(END);
  if (i < 0 || j < i) return html;
  const body = html.slice(i + START.length, j);
  const prefix = lang === 'en' ? '/en' : '';
  const used = new Set([selfPath.replace(/^\/en\//, '/')]);
  for (const m of body.matchAll(/<a\s[^>]*href="([^"]+)"/g)) used.add(m[1].replace(/^\/en\//, '/'));
  const rules = AUTOLINK[lang].map((r) => ({ re: new RegExp(r.re), to: r.to }));
  let count = 0;

  const linkText = (text) => {
    let out = '';
    let rest = text;
    while (count < MAX_LINKS && rest) {
      let best = null;
      for (const r of rules) {
        if (used.has(r.to)) continue;
        const x = r.re.exec(rest);
        if (x && (!best || x.index < best.x.index || (x.index === best.x.index && x[0].length > best.x[0].length))) best = { x, r };
      }
      if (!best) break;
      used.add(best.r.to);
      count++;
      out += rest.slice(0, best.x.index) + `<a href="${prefix}${best.r.to}">${best.x[0]}</a>`;
      rest = rest.slice(best.x.index + best.x[0].length);
    }
    return out + rest;
  };

  // Walk tags and text; only rewrite text that is not inside a skipped element.
  const stack = [];
  const out = body.replace(/(<[^>]+>)|([^<]+)/g, (m, tag, text) => {
    if (tag) {
      const t = tag.match(/^<\/?([a-zA-Z0-9]+)/);
      if (t) {
        const name = t[1].toLowerCase();
        if (tag.startsWith('</')) {
          const k = stack.lastIndexOf(name);
          if (k >= 0) stack.length = k;
        } else if (!tag.endsWith('/>') && !['br', 'hr', 'img', 'input', 'meta', 'link', 'wbr'].includes(name)) stack.push(name);
      }
      return tag;
    }
    if (count >= MAX_LINKS || stack.some((s) => SKIP.has(s))) return text;
    return linkText(text);
  });
  return html.slice(0, i) + out + html.slice(j + END.length);
}
