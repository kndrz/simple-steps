/**
 * What the "Stuck?" sheet (src/components/HelpPanel.astro) offers on a step, read from the step's
 * data, the same in every language (walkthrough round 1, sitewide finding 7):
 * - a step whose screen holds a secret (`sensitive:`) never says to photograph it for an AI app;
 * - the way back between the lesson and the step's place speaks of tabs only where a site's tab
 *   is open, and of apps where the step is done in another app;
 * - the ready question for a step to read asks what it means, not what to press.
 *
 * Pure, no imports but the pure src/lib/come-back.ts: the player and the tests load it.
 */
import type { AwayStep, StepWayBack } from './come-back.ts';

/** The step's own `sensitive:` wins; else the lesson's; else not sensitive. */
export function isSensitive(lesson: { sensitive?: boolean }, step: { sensitive?: boolean }): boolean {
  return step.sensitive ?? lesson.sensitive ?? false;
}

/**
 * The way back "Stuck?" draws for a step that has one (src/components/WayBackHow.astro):
 * `tabs` where a site's tab is open (the step with the "Open …" key, a step that goes on in that
 * tab), `app` where the step is done in another app and no site's tab is open (the camera, the
 * phone's settings, the bank's app: lessons 24, 27, 29), `tabs` for any other step that goes away
 * (a site named in its text, without the key).
 */
export function backWay(step: Pick<AwayStep, 'open' | 'away'>, line: StepWayBack | undefined): 'tabs' | 'app' {
  if (step.open !== undefined || line?.site !== undefined) return 'tabs';
  return line?.app || step.away === true ? 'app' : 'tabs';
}

/** The ready question's key in locales › help: what to press on a step to do; what it means on one to read. */
/**
 * A lesson's or step's title for the question to an AI app, which puts it in quotes of its own
 * ("lesson „{lesson}“"): its own quotes go, so „„WhatsApp“ kompiuteryje“ reads „WhatsApp kompiuteryje“
 * (live review 2026-12-28, finding 23). Apostrophes stay.
 */
export const unquoted = (title: string): string => title.replace(/[„“”«»"]/g, '');

export function askKey(kind: string): 'help.askText' | 'help.askTextRead' {
  return kind === 'do' ? 'help.askText' : 'help.askTextRead';
}
