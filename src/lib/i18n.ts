/**
 * UI strings (locales/<lang>.json) with fallback to the default locale,
 * and the template context that content files can use.
 */
import { loadConfig, type SiteConfig } from './config';
import { siteContext } from './context';
import { flatKeys, formatMessage, lookup as get, type Strings } from './strings';

export { flatKeys };

const files = import.meta.glob<Strings>('/locales/*.json', { eager: true, import: 'default' });

export const localeFiles: Record<string, Strings> = Object.fromEntries(
  Object.entries(files).map(([path, data]) => [path.replace(/^.*\/(.+)\.json$/, '$1'), data]),
);

/** Look up a UI string: the page's language first, then the default language; fill its {slots} and plural forms (formatMessage). */
export function makeT(lang: string, config: SiteConfig = loadConfig()) {
  return (key: string, vars: Record<string, string | number> = {}): string => {
    const raw = get(localeFiles[lang], key) ?? get(localeFiles[config.defaultLocale], key);
    if (raw === undefined) {
      throw new Error(`UI string "${key}" is missing in locales/${lang}.json and locales/${config.defaultLocale}.json`);
    }
    return formatMessage(lang, raw, vars);
  };
}

/**
 * "Windows, Mac or Chromebook": the short names of devices (locales › platforms.<id>.name) as one
 * list, joined the way the page's language joins "this or that".
 */
export function deviceList(lang: string, platforms: readonly string[], config: SiteConfig = loadConfig()): string {
  const t = makeT(lang, config);
  return new Intl.ListFormat(lang, { type: 'disjunction' }).format(platforms.map((p) => t(`platforms.${p}.name`)));
}

/**
 * The tab's name of a step page (locales › player.tabTitle, "Ir aš moku · 3/8 Susikurkite el. pašto
 * dėžutę"): the site's name first, then the step and the lesson, so the lesson's tab is the one
 * with the site's name in a list of tabs (docs/DESIGN.md, "Lesson player"). The step pages and the
 * device question a step without a device shows (lesson 0's way back) use it; the layout adds
 * nothing after it (`bareTitle`).
 */
export function stepTabTitle(lang: string, place: { n: number; total: number }, lesson: string, config: SiteConfig = loadConfig()): string {
  const site = config.siteName[lang] ?? config.siteName[config.defaultLocale] ?? '';
  return makeT(lang, config)('player.tabTitle', { site, n: place.n, total: place.total, lesson });
}

/**
 * Subtrees of the UI strings for a page's client script (e.g. ["save", "progress"]),
 * default language first, then the page's language on top.
 */
export function stringsFor(lang: string, prefixes: string[], config: SiteConfig = loadConfig()): Strings {
  const pick = (strings: Strings | undefined, key: string) => {
    const v = strings?.[key];
    return v && typeof v === 'object' ? v : {};
  };
  const merge = (a: Strings, b: Strings): Strings => {
    const out: Strings = { ...a };
    for (const [k, v] of Object.entries(b)) {
      const prev = out[k];
      out[k] = typeof v === 'object' && prev && typeof prev === 'object' ? merge(prev, v) : v;
    }
    return out;
  };
  return Object.fromEntries(prefixes.map((p) => [p, merge(pick(localeFiles[config.defaultLocale], p), pick(localeFiles[lang], p))]));
}

/** Values content files may use as {{placeholders}}. */
export function templateContext(lang: string, config: SiteConfig = loadConfig()) {
  return siteContext(lang, config);
}

/**
 * The cookie window a site shows a first visitor (`meta.cookieWindows`: "host = key"), or undefined.
 * `via`: the keys after " + ", pressed on the way to the key in the same window when it is not in
 * sight yet ("gemini.google.com = Reject all + Read more": a phone shows Read more first).
 */
export function cookieWindow(lang: string, url: string): { host: string; key: string; via: string[] } | undefined {
  const host = new URL(url).hostname.replace(/^www\./, '').toLowerCase();
  const list = (localeFiles[lang] as { meta?: { cookieWindows?: string } } | undefined)?.meta?.cookieWindows ?? '';
  for (const item of list.split(',')) {
    const [site, keys] = item.split(' = ').map((part) => part.trim());
    const [key, ...via] = (keys ?? '').split(' + ').map((part) => part.trim());
    if (site === host && key) return { host, key, via: via.filter(Boolean) };
  }
  return undefined;
}
