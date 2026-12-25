/**
 * Which version of a lesson a build shows, and whether with its steps. Pure functions (no Astro),
 * used by src/lib/content.ts and unit-tested.
 */
import type { SiteConfig } from './config';
import type { Lesson } from './schema';

/**
 * How much of a lesson a build shows: `full`, `short` (its short version only) or `none`. A
 * production build shows a published lesson whole, a lesson in review short, a draft not at all;
 * a lesson marked `unverified:` (words nobody read off the real screen yet) whole only where the
 * site allows it (allowUnverified), otherwise short, so a new site that has not decided still
 * builds and shows no unchecked button names. Preview builds and `npm run dev` show everything.
 */
export function shownAs(
  lesson: Pick<Lesson, 'status' | 'unverified'>,
  site: { showUnpublished: boolean; allowUnverified: boolean },
): 'full' | 'short' | 'none' {
  if (site.showUnpublished) return 'full';
  if (lesson.status === 'published') return lesson.unverified && !site.allowUnverified ? 'short' : 'full';
  return lesson.status === 'review' ? 'short' : 'none';
}

/**
 * A lesson as this build shows it. Without its steps (short version only, like `draft: true`):
 *   - while a switch it needs is off (`needs: emailCodeLogin` and no login on this site);
 *   - `shortOnly`: in a production build while its steps are in review, or unverified on a site
 *     that does not allow it (shownAs).
 */
export function asShown(lesson: Lesson, features: Record<string, boolean>, shortOnly = false): Lesson {
  if (shortOnly) return { ...lesson, draft: true, status: 'published' };
  return switchedOff(lesson, features) ? { ...lesson, draft: true } : lesson;
}

type Open = Lesson['open'];

/**
 * The lesson with every `open:` that names one of this country's websites (`site: doctorBooking`)
 * opening that website, with its address and name, where site.config.yaml › countrySites has it.
 * Without it the general site stays (a search engine). The text names the site through
 * {{countrySites.<key>.name}} and picks its words with {{#if countrySites.<key>.url}}.
 */
export function withCountrySites(lesson: Lesson, sites: SiteConfig['countrySites']): Lesson {
  const swap = <O extends Open>(open: O): O => {
    if (!open || typeof open === 'string' || !open.site) return open;
    const own = sites[open.site];
    return (own ? { url: own.url, ...(own.label ? { label: own.label } : {}), name: own.name } : open) as O;
  };
  const uses = [lesson.open, ...lesson.steps.map((s) => s.open)].some((o) => o && typeof o !== 'string' && o.site && sites[o.site]);
  if (!uses) return lesson;
  return { ...lesson, open: swap(lesson.open), steps: lesson.steps.map((s) => (s.open === undefined ? s : { ...s, open: swap(s.open) })) };
}

/**
 * True while a switch the lesson needs is off on this site (`needs: emailCodeLogin` without
 * login). Such a lesson is in no list, path or sitemap: its page stays at its address, with its
 * short version and a note that this is not switched on here.
 */
export function switchedOff(lesson: Pick<Lesson, 'needs'>, features: Record<string, boolean>): boolean {
  return lesson.needs !== undefined && !features[lesson.needs];
}

/**
 * Which version of each lesson (or page) a language shows. `versions` holds, per language, what
 * is published; `inReview` what is in review; `order` the languages to try. A published version
 * always wins: the page's own language first, then the default language, then any other one (a
 * fork whose default language is still being translated shows its template language). Only when
 * no language has a lesson published does a version in review count: its short version stays
 * public (docs/LESSONS.md).
 */
export function pickVersions<V>(
  order: string[],
  versions: Map<string, Map<string, V>>,
  inReview: Map<string, Map<string, V>> = new Map(),
): { slug: string; version: V; from: string }[] {
  const slugs = new Set(order.flatMap((l) => [...(versions.get(l)?.keys() ?? []), ...(inReview.get(l)?.keys() ?? [])]));
  return [...slugs].flatMap((slug) => {
    for (const source of [versions, inReview]) {
      for (const from of order) {
        const version = source.get(from)?.get(slug);
        if (version) return [{ slug, version, from }];
      }
    }
    return [];
  });
}
