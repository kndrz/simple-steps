/**
 * How a newcomer starts (site.config.yaml › start; docs/DESIGN.md, "Home" and "Start question").
 *
 * - **The start flow** (`/start/`, decision 014): "Start here" on home asks three short questions,
 *   which device, how far the learner is (the levels), what to learn first (`start.choices`: up to
 *   four tasks, each the key of its words in locales/<lang>.json and the lesson of its topic), and
 *   suggests three lessons in order (startPath).
 *
 * Pure: the pages hand in their language's lessons (src/lib/content.ts), the tests made-up ones.
 */
import type { SiteConfig } from './config';

/** What starting needs to know of a lesson, as one language shows it. */
export interface StartLesson {
  slug: string;
  /** Only its short version is shown here (a draft, or in review): no step 1 to open. */
  shortOnly: boolean;
  /** Its step 1 without a device asks "Which device do you have?" first (its steps differ per device from step 1 on). */
  perDevice: boolean;
  /** A switch it needs is off on this site (`needs:`): in no list or path. */
  switchedOff: boolean;
  /** Its topic (groups.yaml) and level (levels.yaml) ids. */
  group?: string;
  level?: string;
  /** The devices it is written for; none = every device. */
  platforms?: readonly string[];
}

type Start = SiteConfig['start'];

/** The site has the start question (`/start/`, the link on home). */
export const hasStartQuestion = (start: Start): boolean => Boolean(start?.choices?.length);

/**
 * The tasks of the start question in one language, each with its lesson. Throws when a task names
 * a lesson this language has no page for, or one switched off here (no list names those).
 */
export function startChoices<L extends StartLesson>(start: Start, lessons: readonly L[], lang: string): { words: string; lesson: L }[] {
  return (start?.choices ?? []).map(({ words, lesson: id }) => {
    const lesson = lessons.find((l) => l.slug === id);
    const why = !lesson
      ? `there is no such lesson in content/${lang}/`
      : lesson.switchedOff
        ? 'it is switched off on this site (needs:)'
        : '';
    if (!lesson || why) throw new Error(`site.config.yaml: start.choices names "${id}" (${words}), but ${why}`);
    return { words, lesson };
  });
}

/** The kinds of device the start flow asks about, with the devices of each (src/lib/progress/devices.ts). */
export const DEVICE_KINDS = { phone: ['android', 'iphone'], computer: ['windows', 'mac', 'chromebook'] } as const;
export type DeviceKind = keyof typeof DEVICE_KINDS;
/** The last answer of "What would you like to learn first?": no topic, the walking order itself. */
export const ANY_TOPIC = 'any';
/** How many lessons the start flow suggests. */
export const PATH_LENGTH = 3;

/**
 * The lessons the start flow suggests (docs/DESIGN.md, "Start flow"; decision 014), in order, for a
 * device kind, a level (levels.yaml › levels: where the learner stands) and a topic (the lesson of a
 * start.choices task: its group; ANY_TOPIC for none):
 * - a learner on one of the first two levels starts with the walking order's first lesson ("How
 *   this website works" upstream);
 * - then the topic's lesson, if it is for that device, whatever the level: "new to AI" on any level
 *   reaches the first AI lesson (the level question asks about the device as much as about AI);
 * - then the next lessons of its group in the walking order, for that device, not below the level;
 * - too few: lessons of the group below the level, then of any group, so the list is never short.
 * Only lessons with steps, not switched off. `lessons`: the walking order; `levels`: level ids in order.
 */
export function startPath<L extends StartLesson>(
  lessons: readonly L[],
  levels: readonly string[],
  answers: { device: DeviceKind; level: string; topic: string },
): L[] {
  const devices: readonly string[] = DEVICE_KINDS[answers.device];
  const at = (l: L) => levels.indexOf(l.level ?? '');
  const from = Math.max(0, levels.indexOf(answers.level));
  const usable = lessons.filter(
    (l) => !l.shortOnly && !l.switchedOff && (!l.platforms?.length || l.platforms.some((p) => devices.includes(p))),
  );
  const anchor = answers.topic === ANY_TOPIC ? undefined : lessons.find((l) => l.slug === answers.topic);
  const inTopic = (l: L) => !anchor || l.group === anchor.group;
  const path: L[] = [];
  const add = (l: L | undefined) => {
    if (l && path.length < PATH_LENGTH && !path.includes(l) && usable.includes(l)) path.push(l);
  };
  if (from <= 1) add(usable[0]);
  add(anchor);
  for (const l of usable) if (inTopic(l) && at(l) >= from) add(l);
  for (const l of usable) if (inTopic(l)) add(l);
  for (const l of usable) if (at(l) >= from) add(l);
  for (const l of usable) add(l);
  return path;
}
