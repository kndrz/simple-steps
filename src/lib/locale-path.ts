/**
 * Where a language lives in the site's URLs. The default language (site.config.yaml
 * `defaultLocale`) is at the root: `/`, `/lessons/`, ...; every other language under its own
 * code: `/en/`, `/en/lessons/`, ... Pure and free of relative imports, so plain Node tools
 * (capture, screenshots, tests) use the same rule as the pages.
 */
export interface LocaleUrlConfig {
  basePath: string;
  defaultLocale: string;
}

/** The URL segment of a language: undefined for the default language (no prefix). */
export function localeSegment(config: LocaleUrlConfig, lang: string): string | undefined {
  return lang === config.defaultLocale ? undefined : lang;
}

/** A path inside the site for one language, with the base path and a trailing slash. */
export function localePath(config: LocaleUrlConfig, lang: string, ...parts: (string | number)[]): string {
  const path = [localeSegment(config, lang) ?? '', ...parts]
    .map((p) => String(p).replace(/^\/+|\/+$/g, ''))
    .filter(Boolean)
    .join('/');
  return config.basePath + (path ? `${path}/` : '');
}

/**
 * The language of a path inside the site and the rest of it ("lessons/01-email/"), so the same
 * page can be found in another language. Paths outside the base path belong to no language.
 */
export function splitLocalePath(
  config: LocaleUrlConfig & { locales: string[] },
  pathname: string,
): { lang: string; rest: string } | undefined {
  if (!pathname.startsWith(config.basePath)) return undefined;
  const inside = pathname.slice(config.basePath.length);
  const first = inside.split('/')[0];
  if (first && first !== config.defaultLocale && config.locales.includes(first) && inside.startsWith(`${first}/`)) {
    return { lang: first, rest: inside.slice(first.length + 1) };
  }
  return { lang: config.defaultLocale, rest: inside };
}
