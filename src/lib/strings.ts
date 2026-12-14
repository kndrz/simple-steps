/**
 * UI string files (locales/<lang>.json) as plain data: lookups and key lists. No Vite, no config,
 * so the command-line tools (i18n:status) use the same code as the site.
 */
export type Strings = { [key: string]: string | Strings };

/** A dotted key ("player.next") in a strings file, or undefined. */
export function lookup(strings: Strings | undefined, key: string): string | undefined {
  let cur: string | Strings | undefined = strings;
  for (const part of key.split('.')) {
    if (cur === undefined || typeof cur === 'string') return undefined;
    cur = cur[part];
  }
  return typeof cur === 'string' ? cur : undefined;
}

/** Every key of a strings file, as dotted paths (for the translation checks). */
export function flatKeys(strings: Strings, prefix = ''): string[] {
  return Object.entries(strings).flatMap(([k, v]) => (typeof v === 'string' ? [prefix + k] : flatKeys(v, `${prefix}${k}.`)));
}
