/**
 * The site's own keys never share their words with an app button the same step names in bold
 * (docs/DESIGN.md, "Lesson player"). A step that said "press **Next**" (Google's key) had the site's
 * "Next" right under it, and the learner pressed the wrong one. So this test compares, step by step and in every language, the bold words of
 * the text, tip and warning with the words of the keys that step shows (locales/<lang>.json).
 * Collisions known and kept on purpose are listed below by lesson, step and key, so they hold in
 * every language and in a fork; any other one fails.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { loadConfig } from '../../src/lib/config';
import { forwardKeys } from '../../src/lib/progress/devices';

/** `lesson:step:key` (or `lesson:*`) → why the same words are right there. */
const KEPT: Record<string, string> = {
  '00-how-to-use:*': 'the lesson about this website: its bold words are the site’s own keys',
  '06-letter-photo:1:nav.lessons': 'names the site’s own Lessons key: how to find this step on the phone',
  '08-part-photo:2:nav.lessons': 'names the site’s own Lessons key: how to find this step on the phone',
  '10-client-reply:1:nav.lessons': 'names the site’s own Lessons key: how to find this step on the device with the message',
  '22-find-a-recipe:7:player.back': 'the text says which Back it means: the browser’s arrow at the top left',
};

interface Step {
  kind: string;
  text?: string;
  tip?: string;
  warning?: string;
  image?: unknown;
  video?: unknown;
  only?: string[];
}

/**
 * The keys a step shows besides the lesson text (src/components/Player.astro). `on`: which keys go
 * on from it over the devices that see it (forwardKeys): a step for phones only can be the phones'
 * last while a computer step follows it in the file. A device's last step says "Finish" only when
 * no Check page follows it.
 */
function keysOf(step: Step, on: { next: boolean; finish: boolean }): string[] {
  const keys = ['player.back', 'nav.lessons', 'help.open'];
  if (step.image) keys.push('player.zoom', 'player.zoomWhole');
  if (step.video) keys.push('player.play', 'player.pause', 'player.replay');
  if (on.next) keys.push(step.kind === 'do' ? 'player.didItNext' : 'player.next');
  if (on.finish) keys.push(step.kind === 'do' ? 'player.didItFinish' : 'player.finish');
  return keys;
}

/** Words to compare: no punctuation or spaces around them, small letters. */
const plain = (s: string) => s.replace(/^[\s\p{P}]+|[\s\p{P}]+$/gu, '').toLocaleLowerCase();

describe('the site’s keys and the app buttons a step names', () => {
  const config = loadConfig();
  for (const lang of config.locales) {
    const dir = `content/${lang}/lessons`;
    if (!existsSync(dir) || !existsSync(`locales/${lang}.json`)) continue;
    it(`${lang}: no step names an app button with the words of a key the step shows`, () => {
      const strings = JSON.parse(readFileSync(`locales/${lang}.json`, 'utf8'));
      const say = (key: string): string => key.split('.').reduce((o, k) => o?.[k], strings) ?? '';
      const found: string[] = [];
      for (const id of readdirSync(dir)) {
        const file = `${dir}/${id}/index.md`;
        if (!existsSync(file)) continue;
        const front = readFileSync(file, 'utf8').match(/^---\n([\s\S]*?)\n---/)?.[1];
        const data = (front && parse(front)) || {};
        const steps: Step[] = data.steps || [];
        // A lesson with questions at the end (practice.yaml `check:`) has its Check page after the
        // last step, so that step's key goes on ("Next"), as in src/components/Player.astro.
        const practice = `${dir}/${id}/practice.yaml`;
        const hasCheck = existsSync(practice) && Boolean(parse(readFileSync(practice, 'utf8'))?.check?.length);
        steps.forEach((step, i) => {
          const ends = forwardKeys({ platforms: data.platforms, steps }, i);
          const on = hasCheck ? { next: ends.next || ends.finish, finish: false } : ends;
          const words = new Map(keysOf(step, on).map((key) => [plain(say(key)), key]));
          const text = [step.text, step.tip, step.warning].filter(Boolean).join('\n');
          // A task with nothing to do for some learners names the key that ticks it, "Signed in? Press
          // **I did it, next**." (rule skip-unfinished): the words of that very key, on no app's button.
          // The other tick key is not on this page: on a device's last step it is "I did it, finish".
          // A step that is one device's last and not another's shows either: both are its own.
          const own = [on.next && 'player.didItNext', on.finish && 'player.didItFinish'].filter(Boolean);
          const others = [!on.next && 'player.didItNext', !on.finish && 'player.didItFinish'].filter(Boolean) as string[];
          for (const [, bold] of text.matchAll(/\*\*([^*]+)\*\*/g)) {
            if (step.kind === 'do' && others.some((k) => plain(bold ?? '') === plain(say(k))) && !KEPT[`${id}:*`])
              found.push(`${id}:${i + 1}: **${bold}** is not on this step`);
            const key = words.get(plain(bold ?? ''));
            if (!key || (step.kind === 'do' && own.includes(key))) continue;
            const where = `${id}:${i + 1}:${key}`;
            if (!KEPT[where] && !KEPT[`${id}:*`]) found.push(`${where} (**${bold}**)`);
          }
        });
      }
      expect(found, 'rename the key in locales/ or say which button the text means').toEqual([]);
    });
  }
});
