/**
 * "Do it for real, then come back" (docs/LESSONS.md, "Doing it on the same device"). Most lessons
 * send the learner to another website or app, often on the phone they read the lesson on: typed
 * into the lesson's own address bar, the address takes the lesson away. Lesson 0 teaches a new tab
 * and the way back; the player shows a card once, on the first step that sends the learner out.
 * A real website has its own key instead, "Open gmail.com" (`open:`, src/lib/open-link.ts): it opens
 * the site in a new tab, so a lesson whose first such step has one (or an earlier one) has no card.
 * The card stays for another app (the camera, an email app) and for a website without the key.
 *
 * Which step that is comes from the step's data, the same in every language, so nobody has to
 * remember to switch the card on:
 * - a step to do (`kind: do`) whose text names a real web address (**gmail.com**), or
 * - whose picture or clip is not of this website (another company's screenshot, a drawing of an
 *   app or of a browser), or
 * - that says so itself, `away: true` (an email from this website, read in the learner's own email app).
 * A step is on this website when its picture is a capture of this site (`media/<lang>/<lesson>/`) or
 * one of its own drawings (`media/shared/how-to-use/`); a step without a picture (a "Try it" screen)
 * goes nowhere unless its text names an address.
 *
 * Pure, no imports: the player, `lessons:check` (Node's type stripping) and the tests load it.
 */

/** Made-up and reserved names (RFC 2606, 6761): practice screens use them; nobody can be sent there. */
const NOT_REAL = /\.(example|test|invalid|localhost)$/;

/**
 * The real web addresses a text names, in its order, without repeats: `gmail.com`,
 * `gemini.google.com`. Not the made-up ones of a practice screen (`shop.example`), not a
 * {{placeholder}}, not the part of an email address after the @ (it is not a page to open).
 */
export function webAddresses(text: string | undefined): string[] {
  if (!text) return [];
  const plain = text.replace(/\{\{[^}]*\}\}/g, ' ');
  const found = plain.match(/(?<![@\w.-])(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,6}(?![\w@-])(?!\.\w)/g) ?? [];
  return [...new Set(found.filter((a) => !NOT_REAL.test(a)))];
}

/** The drawings of this website itself (lesson 0): a step that shows one stays here. */
export const OWN_DRAWINGS = 'media/shared/how-to-use/';

/** What the derivation reads of a step (src/lib/schema.ts › Step fits). */
export interface AwayStep {
  kind: string;
  text: string;
  away?: boolean;
  /** The step's "Open gmail.com" key (src/lib/open-link.ts): it opens a real website in a new tab. */
  open?: unknown;
  image?: { src: string };
  video?: { mp4?: string; webm?: string; poster?: string };
}

/** Is this picture or clip one of this website's own (a capture of it, or its own drawing)? */
export function isOwnMedia(src: string): boolean {
  return src.startsWith(OWN_DRAWINGS) || (/^media\/[^/]+\/[^/]+\//.test(src) && !src.startsWith('media/shared/'));
}

/** Does this step send the learner to another website or app? */
export function goesAway(step: AwayStep): boolean {
  if (step.kind !== 'do') return false;
  if (step.away) return true;
  if (webAddresses(step.text).length) return true;
  const media = step.image?.src ?? step.video?.mp4 ?? step.video?.webm ?? step.video?.poster;
  return media !== undefined && !isOwnMedia(media);
}

/**
 * The step (1-based) that shows the come-back card: the first one that sends the learner out;
 * undefined when none does. `home` is the lesson that teaches the way back: it never shows the card.
 * Neither does a lesson whose "Open …" key comes first (on that step or before it): the key opens
 * the site in a new tab and says how to come back.
 */
export function comeBackStep(steps: readonly AwayStep[], isHome = false): number | undefined {
  if (isHome) return undefined;
  const i = steps.findIndex(goesAway);
  if (i < 0 || steps.slice(0, i + 1).some((s) => s.open !== undefined)) return undefined;
  return i + 1;
}
