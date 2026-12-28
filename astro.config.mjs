import { defineConfig } from 'astro/config';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { autolinkHtml } from './src/lib/autolink.mjs';

// SITE_URL: the site's origin, e.g. https://msims-io.github.io or https://islam-algi.kr
// BASE_PATH: sub-path when hosted under one, e.g. /gunggeumhan-islam (GitHub Pages project site). Empty for a custom domain.
// GitHub reports http:// for a custom domain until HTTPS is enforced; canonical links should always be https.
const site = (process.env.SITE_URL || 'https://example.kr').replace(/^http:\/\/(?!localhost)/, 'https://');
const base = (process.env.BASE_PATH || '').replace(/\/$/, '');

// After the build: (1) put back "~" where Markdown struck text out: Korean writes ranges as 85~90%, and two of them in
// one paragraph read as strikethrough, which this site never uses. (2) Link the first mention of key words in question
// pages to the page that explains them (src/lib/autolink.mjs). (3) When the site lives under a sub-path, prefix every
// root-relative href/src/action in the built HTML with it (pages and Markdown link with root paths like "/questions/").
const postBuild = {
  name: 'post-build',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const root = fileURLToPath(dir);
      const walk = async (d) => {
        for (const e of await readdir(d, { withFileTypes: true })) {
          const p = join(d, e.name);
          if (e.isDirectory()) await walk(p);
          else if (e.name.endsWith('.html')) {
            const s = await readFile(p, 'utf8');
            let out = s.replace(/<del>([\s\S]*?)<\/del>/g, '~$1~');
            const rel = '/' + p.slice(root.length).replace(/\\/g, '/').replace(/^\//, '').replace(/index\.html$/, '');
            const q = rel.match(/^(\/en)?\/questions\/[^/]+\/$/);
            if (q) out = autolinkHtml(out, q[1] ? 'en' : 'ko', rel);
            if (base) {
              out = out.replace(/(href|src|action)="(\/(?!\/)[^"]*)"/g, (m, a, url) =>
                url === base || url.startsWith(`${base}/`) ? m : `${a}="${base}${url}"`,
              );
            }
            if (out !== s) await writeFile(p, out);
          }
        }
      };
      await walk(root);
    },
  },
};

export default defineConfig({
  site,
  base: base || undefined,
  trailingSlash: 'always',
  // Smart quotes turn Korean opening quotes the wrong way round (’이슬람’), so quotes stay as typed.
  markdown: { smartypants: false },
  integrations: [postBuild],
});
