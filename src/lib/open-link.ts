/**
 * "Open gmail.com" (docs/LESSONS.md, "Doing it on the same device"). A step that sends the learner
 * to a real website says so in its data, `open:`, and the player shows a big key that opens the site
 * in a new tab: the lesson keeps its own tab, and nobody types an address into the lesson's address
 * bar. The key's words are a UI string with the address in it (locales › open.button, "Open
 * {address}"), so a fork's language gets them without touching a lesson.
 *
 *   open: https://gmail.com                                  the key says "Open gmail.com"
 *   open: {url: https://lt.wikipedia.org, label: wikipedia.org}   another address on the key
 *   open: {url: https://gmail.com, name: Gmail}              the site's name in the way back
 *   open: {url: https://www.google.com, name: Google, site: doctorBooking}
 *                     the country's own site when site.config.yaml › countrySites has it (src/lib/schema.ts)
 *
 * The site's name (`name:`, else the address on the key) is how the steps after the key call the
 * tab the key opened: "Switch to the Gmail tab: press ② and choose it" (src/lib/come-back.ts ›
 * wayBackLines). Write it as the site calls itself, the word the learner sees on its tab.
 *
 * Pure, no imports: the player, `lessons:check` (Node's type stripping) and the tests load it.
 */

/** `open:` as a lesson writes it. */
export type OpenField = string | { url: string; label?: string; name?: string; site?: string };

/** What the player needs: where the key goes and the address it shows. */
export interface OpenLink {
  /** The address the key opens, as written: `https://gmail.com`. */
  url: string;
  /** The address on the key, as the address bar shows it: `gmail.com` (no https://, no www.). */
  address: string;
  /** The site's name, when `open:` gives one (`name:`). */
  name?: string;
}

/** Only a real website on the open internet: https, a host with a dot, no user name or port. */
const WEB = /^https:\/\/(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}(?:[/?#]|$)/;

/** The host of a web address, as people say it: `https://www.google.com/x` → `google.com`. */
export function hostOf(url: string): string {
  return new URL(url).hostname.replace(/^www\./, '');
}

/** Does an address on a key or in a link's words tell the truth about its host: the host itself, or the site it belongs to (`wikipedia.org` for lt.wikipedia.org)? */
export function showsHost(address: string, host: string): boolean {
  const shown = address.replace(/^www\./, '');
  const real = host.replace(/^www\./, '');
  return real === shown || real.endsWith(`.${shown}`);
}

/** The key of a step's `open:`, or undefined when the step has none. */
export function openLink(open: OpenField | undefined): OpenLink | undefined {
  if (open === undefined) return undefined;
  const { url, label } = typeof open === 'string' ? { url: open, label: undefined } : open;
  const name = typeof open === 'string' ? undefined : open.name;
  return { url, address: label ?? hostOf(url), ...(name ? { name } : {}) };
}

/**
 * The site's name for the steps that go on in the tab the key opened: `name:`, else the address on
 * the key (gmail.com). Undefined for a field that is no `open:`.
 */
export function siteNameOf(open: unknown): string | undefined {
  if (typeof open === 'string') return URL.canParse(open) ? hostOf(open) : undefined;
  if (!open || typeof open !== 'object') return undefined;
  const { url, label, name } = open as { url?: unknown; label?: unknown; name?: unknown };
  if (typeof name === 'string' && name.trim()) return name.trim();
  if (typeof label === 'string' && label) return label;
  return typeof url === 'string' && URL.canParse(url) ? hostOf(url) : undefined;
}

/** What is wrong with an `open:` (empty when nothing is): checked by the schema and `lessons:check`. */
export function openProblems(open: OpenField): string[] {
  const { url, label, name } = typeof open === 'string' ? { url: open, label: undefined, name: undefined } : open;
  const problems: string[] = [];
  if (!WEB.test(url)) {
    problems.push(
      `open: ${url} is not the address of a website: write it whole, in small letters, starting with https:// (https://gmail.com)`,
    );
  }
  if (label !== undefined && !/^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/.test(label)) {
    problems.push(`open: label "${label}" is not a web address: the key shows an address as the address bar does (gmail.com), never words`);
  }
  if (label !== undefined && WEB.test(url) && !showsHost(label, new URL(url).hostname)) {
    problems.push(
      `open: the key would say ${label} but open ${hostOf(url)}: label is the site's own address, whole (${hostOf(url)}) or without its first part (wikipedia.org for lt.wikipedia.org)`,
    );
  }
  if (name !== undefined && (!name.trim() || name.length > 40 || /[*_[\]{}<>`\n]/.test(name))) {
    problems.push(
      `open: name "${name}" is not a site's name: write it as the site calls itself on its tab, plain words up to 40 characters (Gmail, ChatGPT)`,
    );
  }
  return problems;
}

/** The key's words: the UI string (locales › open.button, "Open {address}") with the address in it. */
export function openLabel(template: string, address: string): string {
  return template.replace('{address}', address);
}

/**
 * The devices the way back is written for (locales › open.back.<family>): the phone's own Back on
 * Android, Safari's ‹ on an iPhone, the lesson's tab on a computer. The lesson's device ids
 * (locales › platforms) map onto them.
 */
export const BACK_FAMILIES = ['android', 'iphone', 'computer'] as const;
export type BackFamily = (typeof BACK_FAMILIES)[number];

/**
 * Browsers whose way between the tabs differs from their device's usual one (review 2026-12-20:
 * Chrome on an iPhone was told Safari's way). Chrome, Firefox and Edge on an iPhone have their tabs
 * key, a square with a number, at the bottom ("Switch tabs" in Chrome), not Safari's ⋯ then "All
 * Tabs"; Samsung Internet has it at the bottom, not at the top right as Chrome on Android. Each has
 * its own words (locales › wayBack.<kind>.<way>, wayBack.how.<way>); a kind of line without its
 * own words for a browser says the device's (Samsung Internet's tab line is Android's).
 * src/scripts/open-link.ts › wayOf picks the way from the browser's name for itself.
 */
export const BROWSER_WAYS = { iphoneOther: 'iphone', androidSamsung: 'android' } as const satisfies Record<string, BackFamily>;
export type BrowserWay = keyof typeof BROWSER_WAYS;
/** The words of a way back: a device's (its usual browser), or a browser's own (BROWSER_WAYS). */
export type BackWay = BackFamily | BrowserWay;

/** A step's own words for a browser of BROWSER_WAYS (`browsers:` of a step, src/lib/schema.ts). */
export interface BrowserVersion {
  text: string;
  image?: { src: string; alt: string; credit?: string };
  tip?: string;
}

/**
 * A step as the browser with way `way` reads it: its `browsers:` version's text, picture and tip
 * in place of the step's own (a version without a picture or a tip keeps the step's). The step
 * itself for any other way. Pure: the player renders each version, the checks check each.
 */
export function stepForWay<S extends BrowserVersion & { browsers?: Partial<Record<BrowserWay, BrowserVersion>> }>(
  step: S,
  way: BackWay,
): S {
  const own = way in BROWSER_WAYS ? step.browsers?.[way as BrowserWay] : undefined;
  if (!own) return step;
  return { ...step, text: own.text, image: own.image ?? step.image, tip: own.tip ?? step.tip };
}

/** The ways of a device: its usual browser's first, then the browsers with their own. */
export function waysOf(family: BackFamily): BackWay[] {
  return [family, ...(Object.keys(BROWSER_WAYS) as BrowserWay[]).filter((way) => BROWSER_WAYS[way] === family)];
}

/** The device a way is for. */
export function familyOfWay(way: BackWay): BackFamily {
  return way in BROWSER_WAYS ? BROWSER_WAYS[way as BrowserWay] : (way as BackFamily);
}

/** The way back for a device id of a lesson (`android`, `iphone`, `windows` …). */
export function backFamily(device: string | undefined): BackFamily | undefined {
  if (device === undefined) return undefined;
  if (device === 'android' || device === 'iphone') return device;
  return 'computer';
}
