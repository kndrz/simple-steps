/**
 * One lesson, several devices (docs/LESSONS.md, "One lesson, several devices"). A step that
 * differs by device is written once per device, each a step entry of its own with `only: [iphone]`.
 *
 * - A step's number is its place in `steps:` (1-based), whatever the device: progress on the
 *   device, the server's rows, the progress card and the picture files (`4.webp`) all use it.
 * - What the learner sees is counted over the steps of their device (the steps without `only:` and
 *   those whose `only:` names it): "Step 4 of 5", the stones, Back and Next, where to continue,
 *   "Steps seen: 3 of 5", finished, the print sheet, the progress card.
 * - The device comes from the address only (/lessons/<id>/<device>/…). Nothing about it is stored:
 *   elsewhere it is read from the steps already seen, and when they do not tell, the learner is
 *   asked (the lesson's first page lists the devices).
 *
 * Pure: the pages use it at build time, the browser scripts with the lists the pages hand them
 * (`data-variants`). No imports, so command-line tools can load it too.
 */

/** Each device's steps (step numbers in lesson order), in the order of the lesson's `platforms:`. */
export type Variants = Record<string, number[]>;

/** What these functions need of a lesson (src/lib/schema.ts › Lesson fits). */
export interface DeviceLesson {
  platforms?: readonly string[];
  steps: readonly { only?: readonly string[] }[];
  /** Only the short version is shown: no steps to follow, so no lists either. */
  draft?: boolean;
}

/** True when some step is for some devices only: the lesson then has a list of steps per device. */
export function isSplit(lesson: DeviceLesson): boolean {
  return lesson.steps.some((s) => s.only !== undefined);
}

/** The step numbers a learner on `platform` follows: the steps without `only:` and those for that device. */
export function deviceSteps(lesson: DeviceLesson, platform: string): number[] {
  return lesson.steps.flatMap((s, i) => (!s.only || s.only.includes(platform) ? [i + 1] : []));
}

/**
 * Every device's steps, in the order of `platforms:`; undefined for a lesson that is the same on
 * every device, and for one that shows only its short version.
 */
export function variantsOf(lesson: DeviceLesson): Variants | undefined {
  if (lesson.draft || !isSplit(lesson) || !lesson.platforms?.length) return undefined;
  return Object.fromEntries(lesson.platforms.map((p) => [p, deviceSteps(lesson, p)]));
}

/**
 * The device "Next lesson" keeps: the learner's device when the next lesson has steps of its own
 * for it, else none (the next lesson's first page, which asks when it needs to).
 */
export function deviceForNext(next: DeviceLesson | null | undefined, device: string | undefined): string | undefined {
  return device && next && variantsOf(next)?.[device] ? device : undefined;
}

export interface DeviceGuess {
  /** The device whose steps are counted. */
  device: string;
  /** False when neither the address nor the steps seen say which device it is: `device` is then a best guess. */
  known: boolean;
}

/**
 * Which device's steps to count. The address wins (`urlDevice`). Otherwise the steps seen tell
 * it when every one of them is in the steps of exactly one device. Not known: the steps seen fit
 * several devices (nothing that tells them apart was seen yet, or two devices share those steps:
 * a Chromebook learner must not be sent to the Mac pages because both have the same list), or
 * steps of two devices were seen (the learner changed device). The best guess is then the device
 * with the most seen steps in its list, on a tie the first in the lesson's `platforms:`; its list
 * may be counted, but links ask for the device.
 */
export function deviceFor(seenSteps: readonly number[], variants: Variants, urlDevice?: string): DeviceGuess {
  const devices = Object.keys(variants);
  if (urlDevice && devices.includes(urlDevice)) return { device: urlDevice, known: true };
  // Only steps the lesson has count (an old record may hold numbers of a lesson that was longer).
  const any = new Set(Object.values(variants).flat());
  const seen = [...new Set(seenSteps)].filter((n) => any.has(n));
  const fits = devices.filter((d) => seen.every((n) => variants[d]?.includes(n)));
  const only = fits.length === 1 ? fits[0] : undefined;
  if (only !== undefined) return { device: only, known: true };
  let best = devices[0] ?? '';
  let most = -1;
  for (const d of devices) {
    const count = seen.filter((n) => variants[d]?.includes(n)).length;
    if (count > most) {
      best = d;
      most = count;
    }
  }
  return { device: best, known: false };
}

/** A lesson as one learner sees it: their device's steps and how far along them they are. */
export interface View {
  /** The device whose steps are counted; null for a lesson that is the same on every device. */
  device: string | null;
  /** True when the address or the steps seen name the device (always for a lesson that is the same everywhere). */
  known: boolean;
  /** The step numbers of this device, in order. */
  list: number[];
  /** How many steps of the list were seen. */
  seen: number;
  /** How many steps the list has. */
  total: number;
  /**
   * Where to continue, by its step number: where the learner stopped, the furthest step of the list
   * they opened (a learner who opened step 6 straight away and practised there continues on step 6,
   * not on step 1); the list's first step when they opened none.
   */
  resume: number;
  /** The place of `resume` in the list, 1-based: what the learner reads ("You stopped at step 5 of 7"). */
  position: number;
  /** Every step of the list was seen. */
  allSeen: boolean;
}

/**
 * How far a learner is in a lesson: `steps` is the lesson's lists per device (a lesson that
 * differs by device) or its number of steps (one list for every device, 1 … n). For a lesson that
 * is the same everywhere `seen` and `allSeen` mean what "Steps seen" and `resumeStep` always meant.
 */
export function viewFor(progress: { seenSteps: readonly number[] } | undefined, steps: Variants | number, urlDevice?: string): View {
  const seenSteps = progress?.seenSteps ?? [];
  let device: string | null = null;
  let known = true;
  let list: number[];
  if (typeof steps === 'number') {
    list = Array.from({ length: Math.max(0, steps) }, (_, i) => i + 1);
  } else {
    ({ device, known } = deviceFor(seenSteps, steps, urlDevice));
    list = steps[device] ?? [];
  }
  const seen = new Set(seenSteps);
  const next = list.find((n) => !seen.has(n));
  const resume = list.filter((n) => seen.has(n)).at(-1) ?? list[0] ?? 1;
  return {
    device,
    known,
    list,
    seen: list.filter((n) => seen.has(n)).length,
    total: list.length,
    resume,
    position: Math.max(1, list.indexOf(resume) + 1),
    allSeen: list.length > 0 && next === undefined,
  };
}

/**
 * Where "Continue" leads: the step to continue on, on the device's own address; or, when the
 * device is not known, the lesson's first page, which asks for it. `lessonHref` is the address of
 * the lesson's first page, ending in "/".
 */
export function viewHref(lessonHref: string, view: View): string {
  if (!view.known) return lessonHref;
  return view.device ? `${lessonHref}${view.device}/${view.resume}/` : `${lessonHref}${view.resume}/`;
}

/**
 * The step of a device's list that stands for step `n` of the lesson: `n` itself when the device
 * has it, else the nearest step before it, else the device's first step. An old link to step 5
 * of a lesson that later got steps per device still lands on the right spot.
 */
export function nearestStep(list: readonly number[], n: number): number {
  if (list.includes(n)) return n;
  const before = list.filter((m) => m < n);
  return before.at(-1) ?? list[0] ?? 1;
}

/** The lists a page hands its script (`data-variants`), or undefined when there are none or they are not valid. */
export function parseVariants(text: string | undefined): Variants | undefined {
  if (!text) return undefined;
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    return undefined;
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) return undefined;
  const entries = Object.entries(data as Record<string, unknown>);
  const valid = (v: unknown): v is number[] => Array.isArray(v) && v.every((n) => Number.isInteger(n) && n > 0);
  if (!entries.length || !entries.every(([, v]) => valid(v))) return undefined;
  return Object.fromEntries(entries) as Variants;
}
