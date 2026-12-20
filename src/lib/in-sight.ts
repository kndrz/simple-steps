/**
 * What a learner on a Mac needs in sight (clarity round 3): readers on a Mac pressed Ctrl and V, as the
 * text said, and nothing was pasted; Cmd stood only in the tip, folded under "Help" (lessons 7, 9 and
 * 10). Rule `mac-keys`, an error in a published lesson: a step of a lesson for Macs too (no
 * `platforms:`, or one with `mac`) whose text or warning names a shortcut with Ctrl names the Mac's
 * Cmd there too. Key names are the same in every language (the keyboard prints them), so no word list.
 */
import type { Lesson } from './schema';

type Add = (level: 'error' | 'warning', rule: string, where: string, message: string) => void;

const CTRL = /(^|[^\p{L}])ctrl([^\p{L}]|$)/iu;
const CMD = /(^|[^\p{L}])(cmd|command|⌘)([^\p{L}]|$)/iu;

export function checkMacKeys(lesson: Pick<Lesson, 'platforms' | 'steps'>, add: Add) {
  if (lesson.platforms && !lesson.platforms.includes('mac')) return;
  for (const [i, step] of lesson.steps.entries()) {
    if (step.only && !step.only.includes('mac')) continue;
    const inSight = [step.text, step.warning].filter(Boolean).join('\n');
    if (!CTRL.test(inSight) || CMD.test(inSight)) continue;
    add(
      'error',
      'mac-keys',
      `step ${i + 1}`,
      'names a shortcut with Ctrl but not the Mac\'s: on a Mac it is Cmd, and a tip waits folded under "Help". Say it in the text too: "press Ctrl and V (on a Mac, Cmd and V)"',
    );
  }
}
