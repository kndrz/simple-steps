/**
 * Language codes: one rule for the site, its tools and its checks. A code is a BCP 47 tag of the
 * form browsers and `lang=""` use: a language (2 or 3 small letters), then, if needed, a script
 * (4 letters, the first a capital: zh-Hant, sr-Latn), a region (2 capitals or 3 digits: pt-BR,
 * es-419) and registered variants (5 to 8 small letters or digits, or a digit and 3 more: de-CH-1996,
 * ca-ES-valencia, sl-rozaj), each written in its canonical case (RFC 5646 section 2.1; extensions
 * such as -u- and private use -x- are not language names and stay out). The code names folders (content/<code>/,
 * locales/<code>.json, public/media/<code>/) and addresses (/<code>/), so there is one way to
 * write it: "iw" (now "he") or "pt-br" are refused with the form to use.
 *
 * No imports: the site (src/lib/config.ts), astro.config.ts and the Node tools (scripts/) share it.
 */

/** The pattern without anchors, for rules that look for a code inside a longer text (`--name-<code>`). */
export const LOCALE_PATTERN = '[a-z]{2,3}(?:-[A-Z][a-z]{3})?(?:-(?:[A-Z]{2}|[0-9]{3}))?(?:-(?:[a-z0-9]{5,8}|[0-9][a-z0-9]{3}))*';

/** A whole string that has the shape of a language code (isLocaleCode also asks for its canonical form). */
export const LOCALE_CODE = new RegExp(`^${LOCALE_PATTERN}$`);

/** Examples for messages. */
export const LOCALE_EXAMPLES = '"lt", "es", "pt-BR", "es-419", "zh-Hant" or "de-CH-1996"';

/** The canonical form of a tag (Intl.getCanonicalLocales: "pt-br" → "pt-BR", "iw" → "he"), or undefined. */
export function canonicalLocale(code: string): string | undefined {
  try {
    return Intl.getCanonicalLocales(code)[0];
  } catch {
    return undefined;
  }
}

/** True for a language code this project accepts: the shape above, written as the standard writes it. */
export function isLocaleCode(code: string): boolean {
  return LOCALE_CODE.test(code) && canonicalLocale(code) === code;
}

/** Why a code is refused (with the form to use when there is one), or undefined when it is fine. */
export function localeCodeProblem(code: string): string | undefined {
  if (isLocaleCode(code)) return undefined;
  const canonical = canonicalLocale(code);
  if (canonical && canonical !== code && LOCALE_CODE.test(canonical)) return `"${code}" is written "${canonical}"`;
  return `"${code}" is not a language code like ${LOCALE_EXAMPLES}`;
}
