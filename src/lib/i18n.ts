/**
 * UI strings (locales/<lang>.json) with fallback to the default locale,
 * and the template context that content files can use.
 */
import { loadConfig, type SiteConfig } from './config';
import { siteContext } from './context';
import { flatKeys, lookup as get, type Strings } from './strings';

export { flatKeys };

const files = import.meta.glob<Strings>('/locales/*.json', { eager: true, import: 'default' });

export const localeFiles: Record<string, Strings> = Object.fromEntries(
  Object.entries(files).map(([path, data]) => [path.replace(/^.*\/(.+)\.json$/, '$1'), data]),
);

/** Look up a UI string: the page's language first, then the default language. */
export function makeT(lang: string, config: SiteConfig = loadConfig()) {
  return (key: string, vars: Record<string, string | number> = {}): string => {
    const raw = get(localeFiles[lang], key) ?? get(localeFiles[config.defaultLocale], key);
    if (raw === undefined) {
      throw new Error(`UI string "${key}" is missing in locales/${lang}.json and locales/${config.defaultLocale}.json`);
    }
    return raw.replace(/\{(\w+)\}/g, (whole, name: string) => (name in vars ? String(vars[name]) : whole));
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
