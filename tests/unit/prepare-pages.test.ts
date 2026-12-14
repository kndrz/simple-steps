/** What a deploy adds to the build: CNAME, .nojekyll and (while testing) noindex everywhere. */
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { addNoindex, preparePages, ROBOTS_META } from '../../scripts/prepare-pages.mjs';

function fakeDist() {
  const dir = mkdtempSync(join(tmpdir(), 'pages-'));
  mkdirSync(join(dir, 'es'));
  writeFileSync(join(dir, 'index.html'), '<!doctype html><html lang="es"><head><meta charset="utf-8"></head></html>');
  writeFileSync(join(dir, 'es/index.html'), '<html lang="es"><head lang="x"><title>a</title></head></html>');
  return dir;
}
const config = (url: string) => ({ url });

describe('prepare-pages', () => {
  it('writes CNAME for a custom domain and .nojekyll; leaves pages indexable by default', () => {
    const dist = fakeDist();
    preparePages({ dist, config: config('https://pasosfaciles.es') });
    expect(readFileSync(join(dist, 'CNAME'), 'utf8')).toBe('pasosfaciles.es\n');
    expect(existsSync(join(dist, '.nojekyll'))).toBe(true);
    expect(existsSync(join(dist, 'robots.txt'))).toBe(false);
    expect(readFileSync(join(dist, 'index.html'), 'utf8')).not.toContain('robots');
  });

  it('no CNAME on a github.io address', () => {
    const dist = fakeDist();
    preparePages({ dist, config: config('https://lucia.github.io') });
    expect(existsSync(join(dist, 'CNAME'))).toBe(false);
  });

  it('noindex: every page gets the robots meta once, robots.txt lets crawlers read it, no sitemap', () => {
    const dist = fakeDist();
    const out = join(dist, '..', `${dist.split('/').pop()}-out`);
    preparePages({ dist, out, noindex: true, config: config('https://x.example') });
    expect(readFileSync(join(out, 'robots.txt'), 'utf8')).toBe('User-agent: *\nAllow: /\n');
    expect(existsSync(join(out, 'sitemap.xml'))).toBe(false);
    for (const page of ['index.html', 'es/index.html']) {
      expect(readFileSync(join(out, page), 'utf8').split(ROBOTS_META)).toHaveLength(2);
    }
    expect(readFileSync(join(dist, 'index.html'), 'utf8')).not.toContain('robots'); // dist untouched
  });

  it('addNoindex is idempotent', () => {
    const once = addNoindex('<html><head></head></html>');
    expect(addNoindex(once)).toBe(once);
    const built = '<html><head><meta name="robots" content="noindex"></head></html>';
    expect(addNoindex(built)).toBe(built);
  });
});
