// Date a source file was last changed, from git history (used for sitemap <lastmod> and
// article:modified_time). Needs the full history: the deploy workflow checks out with fetch-depth: 0.
import { execFileSync } from 'node:child_process';

const cache = new Map<string, string | undefined>();

export function lastModified(file: string): string | undefined {
  if (cache.has(file)) return cache.get(file);
  let out: string | undefined;
  try {
    out = execFileSync('git', ['log', '-1', '--format=%cI', '--', file], { encoding: 'utf8' }).trim() || undefined;
  } catch {
    out = undefined;
  }
  cache.set(file, out);
  return out;
}
