/**
 * One lesson, several devices (docs/LESSONS.md, "One lesson, several devices"). A step that
 * differs by device is written once per device, each a step entry of its own with `only: [iphone]`.
 *
 * - A step's number is its place in `steps:` (1-based), whatever the device: progress on the
 *   device, the server's rows, the progress card and the picture files (`4.webp`) all use it.
 * - What the learner sees is counted over the steps of their device (the steps without `only:` and
 *   those whose `only:` names it): "Step 4 of 5", the stones, Back and Next, where to continue,
 *   "Steps seen: 3 of 5", finished, the print sheet, the progress card.
 * - The device comes from the address (/lessons/<id>/<device>/…). Elsewhere it is read from the
 *   steps already seen, and when they do not tell, the learner is asked (the lesson's first page
 *   lists the devices). The device they pressed there is kept (my-device.ts) and later pages that
 *   ask go straight to it; these functions never read it.
 * - A lesson for every device (`platforms:` names them all, lesson 0) is about something else than
 *   the device: only a step or two differ (where the tabs are). Its first page asks too, but the
 *   steps every device has at the start still play without a device (/lessons/<id>/<n>/), for a
 *   link that leads there; such a walk asks on the first step that differs (`sharedStart`).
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

/** Every device a lesson can name (src/lib/schema.ts › PLATFORMS; tests/unit/devices.test.ts keeps them equal). */
export const EVERY_DEVICE = ['android', 'iphone', 'windows', 'mac', 'chromebook'] as const;

/** The phones of EVERY_DEVICE: their browsers put the tabs and the address bar in places of their own. */
export const PHONES: readonly string[] = ['android', 'iphone'];

/** The computers: every other device of EVERY_DEVICE (a row of tabs at the top, a mouse, often no microphone). */
export const COMPUTERS: readonly string[] = EVERY_DEVICE.filter((d) => !PHONES.includes(d));

/** True when `platforms:` names every device: the lesson is for any device ("For: …" says nothing then). */
export function forEveryDevice(platforms: readonly string[] | undefined): boolean {
  return EVERY_DEVICE.every((d) => platforms?.includes(d));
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
 * The keys that go on from step `i` (from 0), over the devices that see it: `next` when some device
 * has a step after it, `finish` when it is the last step of some device. A step for some devices
 * only can be the last of theirs before the lesson's last entry: lesson 10's phone step 7 shows
 * "I did it, finish", its computer step 8 comes after it in the file (src/components/Player.astro).
 */
export function forwardKeys(lesson: DeviceLesson, i: number): { next: boolean; finish: boolean } {
  const devices = lesson.steps[i]?.only ?? lesson.platforms ?? EVERY_DEVICE;
  const later = devices.map((d) => lesson.steps.slice(i + 1).some((s) => !s.only || s.only.includes(d)));
  return { next: later.some(Boolean), finish: later.some((l) => !l) };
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
 * The steps a lesson plays before it asks for the device: for a lesson for every device whose
 * devices have as many steps each, the steps they all have at the same place, from the first one to
 * the one before the first that differs. Empty for any other lesson (a lesson for some devices
 * asks on its first page). Lesson 0: steps 1 to 7, then step 8 asks (the new tab differs).
 */
export function sharedStart(variants: Variants | undefined): number[] {
  const lists = variants ? EVERY_DEVICE.map((d) => variants[d]) : [];
  if (!lists.length || lists.some((l) => !l?.length)) return [];
  const first = lists[0] ?? [];
  if (lists.some((l) => l?.length !== first.length)) return [];
  const shared: number[] = [];
  for (const [k, n] of first.entries()) {
    if (!lists.every((l) => l?.[k] === n)) break;
    shared.push(n);
  }
  return shared.length < first.length ? shared : [];
}

/**
 * The device "Next lesson" keeps: the learner's device when the next lesson has steps of its own
 * for it, else none (the next lesson's first page, which asks when it needs to).
 */
export function deviceForNext(next: DeviceLesson | null | undefined, device: string | undefined): string | undefined {
  return device && next && variantsOf(next)?.[device] ? device : undefined;
}

/** The device the learner said they have, among a lesson's devices (undefined: none said, or none of them). */
export type DeviceHint = (devices: readonly string[]) => string | undefined;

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
 * `finished` (viewFor): the devices on which the lesson counts as finished. When some are given,
 * the guess is one of them: a lesson finished on a computer stays finished after the learner only
 * opened the phone's last step (lesson 10), on My progress, the card and the lists alike.
 * `guess`: the device the learner said they have (my-device.ts › remembered), asked with the
 * lesson's devices. When the steps seen fit it, it counts as known: "Continue from step 3" then
 * opens step 3 on that device, not the lesson's first page asking for the device again (live
 * review 2026-12-28, finding 6).
 */
export function deviceFor(
  seenSteps: readonly number[],
  variants: Variants,
  urlDevice?: string,
  finished: readonly string[] = [],
  guess?: DeviceHint,
): DeviceGuess {
  const devices = Object.keys(variants);
  if (urlDevice && devices.includes(urlDevice)) return { device: urlDevice, known: true };
  // Only steps the lesson has count (an old record may hold numbers of a lesson that was longer).
  const any = new Set(Object.values(variants).flat());
  const seen = [...new Set(seenSteps)].filter((n) => any.has(n));
  const fits = devices.filter((d) => seen.every((n) => variants[d]?.includes(n)));
  const pool = devices.filter((d) => finished.includes(d));
  const from = pool.length ? pool : devices;
  const only = fits.length === 1 ? fits[0] : undefined;
  if (only !== undefined && from.includes(only)) return { device: only, known: true };
  const said = guess?.(devices);
  if (said !== undefined && fits.includes(said) && from.includes(said)) return { device: said, known: true };
  let best = from[0] ?? '';
  let most = -1;
  for (const d of from) {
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
  /** The steps it plays without a device (sharedStart): where "Continue" may lead while the device is not known. */
  shared: number[];
}

/**
 * How far a learner is in a lesson: `steps` is the lesson's lists per device (a lesson that
 * differs by device) or its number of steps (one list for every device, 1 … n). For a lesson that
 * is the same everywhere `seen` and `allSeen` mean what "Steps seen" and `resumeStep` always meant.
 * A ticked step counts as seen. `ticks` (the lesson's tasks): a lesson finished on one device
 * keeps that device when no address names one (deviceFor › `finished`): one with every task ticked,
 * else one where only tasks that came in after its end (`added`, types.ts) are not.
 */
export function viewFor(
  progress: { seenSteps: readonly number[]; doneSteps?: readonly number[]; finishedAt?: string; added?: readonly number[] } | undefined,
  steps: Variants | number,
  urlDevice?: string,
  ticks?: readonly number[],
  guess?: DeviceHint,
): View {
  // A ticked step was seen, even when only the tick came here (sync keeps visits on each device).
  const seenSteps = [...(progress?.seenSteps ?? []), ...(progress?.doneSteps ?? [])];
  let device: string | null = null;
  let known = true;
  let list: number[];
  if (typeof steps === 'number') {
    list = Array.from({ length: Math.max(0, steps) }, (_, i) => i + 1);
  } else {
    // Finished (state.ts › lessonStatus): the end reached and every task of the device ticked, or added since.
    const on = (settled: readonly number[]) =>
      progress?.finishedAt && ticks
        ? Object.keys(steps).filter((d) => (steps[d] ?? []).every((n) => !ticks.includes(n) || settled.includes(n)))
        : [];
    const done = progress?.doneSteps ?? [];
    const ticked = on(done);
    const finished = ticked.length ? ticked : on([...done, ...(progress?.added ?? [])]);
    ({ device, known } = deviceFor(seenSteps, steps, urlDevice, finished, guess));
    list = steps[device] ?? [];
  }
  const seen = new Set(seenSteps);
  const next = list.find((n) => !seen.has(n));
  const shared = typeof steps === 'number' ? [] : sharedStart(steps);
  let resume = list.filter((n) => seen.has(n)).at(-1) ?? list[0] ?? 1;
  // The device not known and the last step every device plays done (its task ticked): "Continue" leads
  // on to the step that asks for the device, not back to the finished task (lesson 5, the first task
  // "Start here" opens: review of PR 506).
  const lastShared = shared.at(-1);
  if (!known && resume === lastShared && progress?.doneSteps?.includes(resume) && list.includes(resume + 1)) resume += 1;
  return {
    device,
    known,
    list,
    seen: list.filter((n) => seen.has(n)).length,
    total: list.length,
    resume,
    position: Math.max(1, list.indexOf(resume) + 1),
    allSeen: list.length > 0 && next === undefined,
    shared,
  };
}

/**
 * Where "Continue" leads: the step to continue on, on the device's own address; or, when the
 * device is not known, the lesson's first page, which asks for it (a step every device plays
 * before the question, sharedStart: that step, without a device; the last of them done: the step after
 * them, which asks). `lessonHref` is the address of
 * the lesson's first page, ending in "/".
 */
export function viewHref(lessonHref: string, view: View): string {
  if (!view.known) {
    // A step every device plays, or the one right after them, which asks for the device (viewFor).
    const asks = (view.shared.at(-1) ?? -1) + 1;
    return view.shared.includes(view.resume) || view.resume === asks ? `${lessonHref}${view.resume}/` : lessonHref;
  }
  return view.device ? `${lessonHref}${view.device}/${view.resume}/` : `${lessonHref}${view.resume}/`;
}

/**
 * The questions page of a lesson (its `check/` page), told the learner's device when it is known,
 * as the last step's key opens it (src/components/Player.astro).
 */
export function checkHref(lessonHref: string, view: View): string {
  return `${lessonHref}check/#from=lesson${view.known && view.device ? `&device=${view.device}` : ''}`;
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

/**
 * The step a device shows for step `n` of the lesson: `n` itself when the device has it; else its
 * own version of that step (a step written once per device: in the run of steps for some devices
 * only around `n`, the first that is the device's); else nearestStep. The question "Which device
 * do you have?" on lesson 0's step 8 (Android) leads an iPhone to step 9, its own new tab.
 */
export function stepOn(variants: Variants, device: string, n: number): number {
  const list = variants[device] ?? [];
  if (list.includes(n)) return n;
  const lists = Object.values(variants);
  const forAll = (m: number) => lists.every((l) => l.includes(m));
  const last = Math.max(0, ...lists.flat());
  let from = n;
  let to = n;
  while (from > 1 && !forAll(from - 1)) from--;
  while (to < last && !forAll(to + 1)) to++;
  return list.find((m) => m >= from && m <= to) ?? nearestStep(list, n);
}

/**
 * Where a step without a device stands for the learner, as "n of total" (the device question at
 * /lessons/<id>/<n>/, src/components/DeviceQuestion.astro): its place among the steps of the first
 * device that has it, else of the lesson's first device (its own version of the step, stepOn).
 * Lesson 0's /8/, /9/ and /10/ are each 8 of 8.
 */
export function questionPlace(variants: Variants, n: number): { n: number; total: number } {
  const lists = Object.entries(variants);
  const [device, list = []] = lists.find(([, l]) => l.includes(n)) ?? lists[0] ?? [];
  const at = device === undefined ? -1 : list.indexOf(stepOn(variants, device, n));
  return { n: at < 0 ? n : at + 1, total: list.length || n };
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
