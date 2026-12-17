/**
 * "Open gmail.com" (docs/LESSONS.md, "Doing it on the same device"). A step that sends the learner
 * to a real website says so in its data, `open:`, and the player shows a big key that opens the site
 * in a new tab: the lesson keeps its own tab, and nobody types an address into the lesson's address
 * bar. The key's words are a UI string with the address in it (locales › open.button, "Open
 * {address}"), so a fork's language gets them without touching a lesson.
 *
 *   open: https://gmail.com                                  the key says "Open gmail.com"
 *   open: {url: https://lt.wikipedia.org, label: wikipedia.org}   another address on the key
 *
 * Pure, no imports: the player, `lessons:check` (Node's type stripping) and the tests load it.
 */

/** `open:` as a lesson writes it. */
export type OpenField = string | { url: string; label?: string };

/** What the player needs: where the key goes and the address it shows. */
export interface OpenLink {
  /** The address the key opens, as written: `https://gmail.com`. */
  url: string;
  /** The address on the key, as the address bar shows it: `gmail.com` (no https://, no www.). */
  address: string;
}

/** Only a real website on the open internet: https, a host with a dot, no user name or port. */
const WEB = /^https:\/\/(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}(?:[/?#]|$)/;

/** The host of a web address, as people say it: `https://www.google.com/x` → `google.com`. */
export function hostOf(url: string): string {
  return new URL(url).hostname.replace(/^www\./, '');
}

/** The key of a step's `open:`, or undefined when the step has none. */
export function openLink(open: OpenField | undefined): OpenLink | undefined {
  if (open === undefined) return undefined;
  const { url, label } = typeof open === 'string' ? { url: open, label: undefined } : open;
  return { url, address: label ?? hostOf(url) };
}

/** What is wrong with an `open:` (empty when nothing is): checked by the schema and `lessons:check`. */
export function openProblems(open: OpenField): string[] {
  const { url, label } = typeof open === 'string' ? { url: open, label: undefined } : open;
  const problems: string[] = [];
  if (!WEB.test(url)) {
    problems.push(
      `open: ${url} is not the address of a website: write it whole, in small letters, starting with https:// (https://gmail.com)`,
    );
  }
  if (label !== undefined && !/^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/.test(label)) {
    problems.push(`open: label "${label}" is not a web address: the key shows an address as the address bar does (gmail.com), never words`);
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

/** The way back for a device id of a lesson (`android`, `iphone`, `windows` …). */
export function backFamily(device: string | undefined): BackFamily | undefined {
  if (device === undefined) return undefined;
  if (device === 'android' || device === 'iphone') return device;
  return 'computer';
}
