/**
 * The end of a lesson (docs/DESIGN.md, "End of lesson"): a clear win, never a score. "You can now:"
 * lists the names of the skills the lesson teaches (`teaches:`, content/<lang>/skills.yaml), with
 * "Print my progress card" under it, then the next lesson as the one amber key. No points, no
 * streak, no badge, no percentage.
 */
import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { parse } from 'yaml';
import { builtPages, config, t } from './helpers';

const html = (p: string) => readFileSync(`dist/${p}index.html`, 'utf8');
const others = (config.locales as string[]).filter((l) => l !== config.defaultLocale);
const langOf = (p: string) => others.find((o) => p.startsWith(`${o}/`)) ?? config.defaultLocale;
/** Every end page: /lessons/<id>/done/ and /lessons/<id>/<device>/done/, in every language. */
const ends = builtPages()
  .map((p) => ({ p, id: p.match(/^(?:[a-z-]+\/)?lessons\/([^/]+)\/(?:[a-z]+\/)?done\/$/)?.[1] }))
  .filter((x): x is { p: string; id: string } => x.id !== undefined);

/** What a lesson teaches, as written in a language (its own file, else the default language's). */
function teaches(lang: string, id: string): string[] {
  for (const l of [lang, config.defaultLocale]) {
    try {
      const front = readFileSync(`content/${l}/lessons/${id}/index.md`, 'utf8').match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
      return parse(front)?.teaches ?? [];
    } catch {
      /* not in this language */
    }
  }
  return [];
}
/** The name of a skill in a language, else in the default one (src/lib/content.ts › skillNamesFor). */
function skillName(lang: string, id: string): string | undefined {
  for (const l of [lang, config.defaultLocale]) {
    try {
      const name = parse(readFileSync(`content/${l}/skills.yaml`, 'utf8'))?.names?.[id];
      if (name) return name;
    } catch {
      /* no names in this language */
    }
  }
  return undefined;
}

test('every end page says "You can now:" with the skills of its lesson, and links to the progress card; no score', () => {
  test.skip(test.info().project.name !== 'phone', 'reads the built pages once');
  expect(ends.length).toBeGreaterThan(0);
  const misses: string[] = [];
  for (const { p, id } of ends) {
    const lang = langOf(p);
    const page = html(p);
    const block = page.match(/<section class="can-now"[^>]*data-can-now[^>]*>([\s\S]*?)<\/section>/)?.[1];
    if (!block) {
      misses.push(`${p}: no "You can now" block`);
      continue;
    }
    const plain = (s: string) =>
      s
        .replace(/<[^>]+>/g, '')
        .replace(/&#39;|&#x27;/g, "'")
        .replace(/&quot;/g, '"')
        .replace(/&amp;/g, '&')
        .replace(/\s+/g, ' ')
        .trim();
    const shown = [...block.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map((m) => plain(m[1]!));
    const want = teaches(lang, id).map((s) => skillName(lang, s) ?? s);
    if (shown.join(' | ') !== want.join(' | ')) misses.push(`${p}: says ${JSON.stringify(shown)}, the lesson teaches ${JSON.stringify(want)}`);
    if (!/<a class="button button-secondary" href="[^"]*\/card\/"[^>]*data-card-link/.test(block)) misses.push(`${p}: no link to the progress card`);
    // A result, not a score: no percentage, no points.
    if (/\d\s?%/.test(plain(page.split('<main')[1]?.split('</main>')[0] ?? ''))) misses.push(`${p}: a percentage on the end page`);
  }
  expect(misses).toEqual([]);
});

test('the end page in a browser: the win under the title, the card one press away, the next lesson the amber key', async ({ page }) => {
  const end = ends.find(({ p }) => langOf(p) === config.defaultLocale && html(p).includes('data-next-lesson'));
  test.skip(!end, 'no end page with a next lesson');
  await page.goto(end!.p);
  const win = page.locator('[data-can-now]');
  await expect(win.getByRole('heading', { name: t('player.canNow') })).toBeVisible();
  await expect(win.locator('li').first()).toBeVisible();
  // Under the title and the stones, above the next lesson.
  const [title, block, next] = await Promise.all(
    [page.locator('h1'), win, page.locator('[data-next-lesson]')].map(async (l) => (await l.boundingBox())!.y),
  );
  expect(block).toBeGreaterThan(title!);
  expect(next).toBeGreaterThan(block!);
  await expect(page.locator('main .button:not(.button-secondary)')).toHaveCount(1);
  await win.getByRole('link', { name: t('progress.print') }).click();
  await expect(page).toHaveURL(/\/card\/$/);
});
