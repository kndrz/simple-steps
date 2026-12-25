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
 * - that says so itself, `away: true` (an email from this website, read in the learner's own email
 *   app) or `away: notice` (a code by text message, read in its notice).
 * A step that says `away: none` is done away from any screen (on paper, by hand): it sends the
 * learner nowhere, whatever its drawing shows.
 * A step is on this website when its picture is a capture of this site (`media/<lang>/<lesson>/`) or
 * one of its own drawings (`media/shared/how-to-use/`); a step without a picture (a "Try it" screen)
 * goes nowhere unless its text names an address.
 *
 * Pure, no imports but the pure src/lib/open-link.ts: the player, `lessons:check` (Node's type
 * stripping) and the tests load it.
 */
import { siteNameOf } from './open-link.ts';

/** The address an `open:` field opens (its `url:`), when it is a web address; else undefined. */
function openedUrl(open: unknown): string | undefined {
  const url = typeof open === 'string' ? open : open && typeof open === 'object' ? (open as { url?: unknown }).url : undefined;
  return typeof url === 'string' && URL.canParse(url) ? url : undefined;
}

/**
 * The site's own screen a step's text opens in a new tab, `[**My progress**](tab:progress)`
 * (src/lib/links.ts): the link's words, as the screen's tab is called. Undefined without one.
 */
export function ownTabName(text: string | undefined): string | undefined {
  const m = text?.match(/\[([^\]]+)\]\(\s*tab:[a-z0-9-]+\s*\)/);
  return m ? m[1]!.replace(/[*_]/g, '').trim() : undefined;
}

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
  /**
   * In another app (`true`), on the site with a notice of another app to read (`notice`), away
   * from any screen, on paper or by hand (`none`: it goes nowhere), or in the browser's own menu
   * or settings, from any tab (`browser`: not in the site's tab).
   */
  away?: boolean | 'notice' | 'none' | 'browser';
  /** The step's "Open gmail.com" key (src/lib/open-link.ts): it opens a real website in a new tab. */
  open?: unknown;
  image?: { src: string };
  video?: { mp4?: string; webm?: string; poster?: string };
  /** The title the tab of one of this website's own screens shows from this step on (src/lib/schema.ts › inTab). */
  inTab?: string;
  /** Goes on in the tab the key of this earlier step opened (its number in the lesson; src/lib/schema.ts › tabOf). */
  tabOf?: number;
}

/** Is this picture or clip one of this website's own (a capture of it, or its own drawing)? */
export function isOwnMedia(src: string): boolean {
  return src.startsWith(OWN_DRAWINGS) || (/^media\/[^/]+\/[^/]+\//.test(src) && !src.startsWith('media/shared/'));
}

/** Does this step send the learner to another website or app? */
export function goesAway(step: AwayStep): boolean {
  if (step.kind !== 'do' || step.away === 'none' || step.away === 'browser') return false;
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

/**
 * What a step says about the other tab or app (src/components/WayBack.astro, docs/LESSONS.md
 * "Doing it on the same device"), the same everywhere:
 * - `site`: the step goes on in the tab the "Open …" key opened, while the learner reads it here,
 *   in the lesson's tab. Under its title, both ways: "Switch to the Gmail tab: press ② and choose
 *   it. Come back the same way: choose this lesson." (`site` is the site's name, open-link.ts ›
 *   siteNameOf.) The tabs are the one way back: Back walks through the site's pages, and on a phone
 *   Back on the site's first page closes its tab. That is why the line ends with "Tab gone? Open
 *   Google again" (`url`, the key's address): it opens the site in a new tab once more.
 * - `app`: the step sends the learner to another app (`away:`). After its text, once the step has
 *   said what to do there: "If you opened another app: go to the home screen and press the browser."
 * A step with `away: notice` has both: it goes on in the site's tab, and a code arrives in a notice
 * of another app (a text message), to be read without opening it; if the app opened anyway, the
 * way back from it follows the text.
 */
export interface StepWayBack {
  site?: string;
  /** With `site`: the address the "Open …" key opened, for "Tab gone? Open Google again". */
  url?: string;
  /** With `url`, when the tab shows another page now (`inTab:`): the key's own site, named in "Open Google again". */
  opened?: string;
  app?: true;
}

/**
 * Each of the learner's steps' way back (same order as `steps`; undefined: none). Read from the
 * steps' data, the same in every language, so no lesson has to switch it on:
 * - the step with the "Open …" key has its way back under the key (src/components/OpenKey.astro);
 * - from there on, every step to do that is not on this website (goesAway: a picture of the site,
 *   another site or an app) goes on in the opened tab: `site`, the name of the key's site, and
 *   `url`, the key's address (when it is one);
 * - the site's part is over at the first step to do on this website again (its own picture, or
 *   none: a Try it screen), or in the browser's own settings (`away: browser`): no line from there
 *   until the next "Open …" key. A Try it on a step that shows the site (decision 009) keeps it:
 *   the practice comes first, then that step is done in the site's tab (src/scripts/try-it.ts);
 * - a step with `tabOf: 2` goes on in the tab step 2's key opened, when a later key opened another
 *   one since (lesson 26: the cinema's tab, then ChatGPT's); so do the steps after it;
 * - a step with `away: true` is in another app: `app` only, wherever it stands (the site's part goes
 *   on after it; on the key's own step too, whose way back stands under the key); with `away:
 *   notice` it is in the site's tab with a notice of another app: `site`
 *   (inside the site's part) and `app`;
 * - a step whose text opens one of this website's own screens in a new tab (`tab:` link, lesson 2's
 *   [**My progress**](tab:progress)) starts that screen's part like a key, named by the link's
 *   words: the steps to do after it on this website (its own pictures) go on in that tab, until the
 *   next key; another app's step (`away: true`) leaves it, as above (clarity round 4: lesson 2's
 *   steps 3, 4 and 6 had no way between the tabs). A step with `inTab:` names that tab by the
 *   title it shows from then on (lesson 2: My progress → Save my progress after step 3);
 * - steps to read or to spot are read here, in the lesson: no line, and the site's part goes on; so
 *   is a step done away from any screen (`away: none`: on paper, by hand);
 * - the lesson that teaches the way back (`isHome`, lesson 0) has no line at all.
 * lessons:check (rule `way-back`) reports a step after an "Open …" key the reading cannot place,
 * and a site whose name the learner never read.
 */
export function wayBackLines(steps: readonly AwayStep[], isHome = false, all: readonly AwayStep[] = steps): (StepWayBack | undefined)[] {
  let site: string | undefined;
  let url: string | undefined;
  /** The name of the key's site, for "Tab gone? Open … again" once the tab shows another page (inTab:). */
  let opened: string | undefined;
  /** In the tab of one of this website's own screens (a `tab:` link), not another site's. */
  let own = false;
  /** The site's line: its name, and the key's address when there is one. */
  const siteLine = (more: { app?: true } = {}): StepWayBack => ({
    site,
    ...(url ? { url } : {}),
    ...(url && opened !== undefined && opened !== site ? { opened } : {}),
    ...more,
  });
  return steps.map((s) => {
    if (isHome) return undefined;
    if (s.open !== undefined) {
      site = siteNameOf(s.open) ?? '';
      url = openedUrl(s.open);
      opened = site;
      own = false;
      // The key's own step may go through another app too (lesson 11 step 1 on a phone: copy from
      // the document's app, paste in the site's tab): the app's way back after its text.
      return s.away === true ? { app: true } : undefined;
    }
    const earlier = s.tabOf === undefined ? undefined : all[s.tabOf - 1]?.open;
    if (earlier !== undefined) {
      site = siteNameOf(earlier) ?? '';
      url = openedUrl(earlier);
      opened = site;
      own = false;
    }
    const screen = s.kind === 'do' ? ownTabName(s.text) : undefined;
    if (screen !== undefined) {
      site = screen;
      url = undefined;
      own = true;
      return undefined;
    }
    if (s.kind !== 'do' || s.away === 'none') return undefined;
    if (s.away === true) return { app: true };
    if (s.away === 'notice') return site === undefined ? { app: true } : siteLine({ app: true });
    // A key of the page opened another page in that tab, so the tab has a new title from here on:
    // a key of one of this website's own screens, or a search page that led to a booking page
    // (lesson 32 in a language whose key opens a search, not the booking page itself).
    if (s.inTab && site !== undefined) site = s.inTab;
    if (own) {
      if (s.away !== 'browser' && !goesAway(s)) return siteLine();
      own = false;
      site = undefined;
      url = undefined;
    }
    if (!goesAway(s)) {
      site = undefined;
      url = undefined;
      return undefined;
    }
    return site === undefined ? undefined : siteLine();
  });
}

/**
 * The steps (1-based places in `steps`) the way-back reading cannot place: a step to do after an
 * "Open …" key with no picture or clip, no web address and no `away:`, which is not the Try it step
 * (`tryStep`). Is it still on the site, back here, or in an app? Empty when every step is placed.
 */
export function unplacedSteps(steps: readonly AwayStep[], tryStep?: number): number[] {
  const out: number[] = [];
  let onSite = false;
  steps.forEach((s, i) => {
    if (s.open !== undefined) {
      onSite = true;
      return;
    }
    if (s.away === 'browser') onSite = false;
    if (s.kind !== 'do' || s.away) return;
    const shown = s.image !== undefined || s.video !== undefined || webAddresses(s.text).length > 0;
    if (onSite && !shown && tryStep !== i + 1) out.push(i + 1);
    if (!goesAway(s)) onSite = false;
  });
  return out;
}
