/**
 * One lesson, several devices (src/lib/progress/devices.ts): what a learner sees is counted over
 * the steps of their device, while every stored number stays the step's place in the lesson.
 * The cases the review asked for: a 6-entry lesson whose step 4 is for iPhone only and step 5 for
 * Android only.
 */
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { decodeProgress, encodeProgress } from '../../src/lib/progress/card';
import {
  COMPUTERS,
  deviceFor,
  deviceForNext,
  deviceSteps,
  EVERY_DEVICE,
  forEveryDevice,
  forwardKeys,
  isSplit,
  nearestStep,
  sharedStart,
  stepOn,
  parseVariants,
  PHONES,
  variantsOf,
  viewFor,
  viewHref,
} from '../../src/lib/progress/devices';
import { LocalProgressStore } from '../../src/lib/progress/local';
import { lessonView, useSaidDevice } from '../../src/lib/progress/state';
import { resumeStep } from '../../src/lib/progress/merge';
import type { KeyValueStorage } from '../../src/lib/progress/types';
import { lessonSchema, PLATFORMS } from '../../src/lib/schema';

const step = (title: string, only?: string[]) => ({ title, kind: 'do', text: `${title}.`, ...(only ? { only } : {}) });
/** The review's lesson: steps 1-3 and 6 for everyone, 4 for iPhone, 5 for Android. */
const lesson = {
  platforms: ['android', 'iphone'],
  steps: [step('Open'), step('Find'), step('Press'), step('iPhone way', ['iphone']), step('Android way', ['android']), step('Check')],
};
const variants = { android: [1, 2, 3, 5, 6], iphone: [1, 2, 3, 4, 6] };
const seen = (...steps: number[]) => ({ seenSteps: steps });
const lessonHref = '/lessons/900-device-test/';

class MemoryStorage implements KeyValueStorage {
  map = new Map<string, string>();
  getItem = (k: string) => this.map.get(k) ?? null;
  setItem = (k: string, v: string) => void this.map.set(k, v);
  removeItem = (k: string) => void this.map.delete(k);
}

describe('the steps of each device', () => {
  it('a device follows the steps without only: and its own, by their place in the lesson', () => {
    expect(deviceSteps(lesson, 'android')).toEqual([1, 2, 3, 5, 6]);
    expect(deviceSteps(lesson, 'iphone')).toEqual([1, 2, 3, 4, 6]);
    expect(variantsOf(lesson)).toEqual(variants);
    expect(Object.keys(variantsOf(lesson)!), 'in the order of platforms:').toEqual(['android', 'iphone']);
  });

  it('a device’s last step finishes, even with another device’s step after it in the file (lesson 10 step 7)', () => {
    expect(forwardKeys(lesson, 2)).toEqual({ next: true, finish: false });
    expect(forwardKeys(lesson, 5)).toEqual({ next: false, finish: true });
    const ends = {
      platforms: ['android', 'iphone', 'windows', 'mac', 'chromebook'],
      steps: [step('Copy'), step('Paste', ['android', 'iphone']), step('Paste', ['windows', 'mac', 'chromebook'])],
    };
    expect(forwardKeys(ends, 1), 'the phones’ last step').toEqual({ next: false, finish: true });
    expect(forwardKeys(ends, 2)).toEqual({ next: false, finish: true });
    expect(forwardKeys(ends, 0)).toEqual({ next: true, finish: false });
    // The last step of one device and not of another: either key.
    const mixed = {
      platforms: ['android', 'windows'],
      steps: [step('Open'), step('Done', ['android']), step('Close'), step('Last', ['windows'])],
    };
    expect(forwardKeys(mixed, 2)).toEqual({ next: true, finish: true });
  });

  it('a lesson is split only when a step says only:; platforms: alone keeps one list and today’s addresses', () => {
    expect(isSplit(lesson)).toBe(true);
    const sameEverywhere = { platforms: ['windows', 'mac', 'chromebook'], steps: [step('One'), step('Two')] };
    expect(isSplit(sameEverywhere)).toBe(false);
    expect(variantsOf(sameEverywhere)).toBeUndefined();
    expect(variantsOf({ steps: [step('One')] })).toBeUndefined();
  });

  it('a lesson that shows only its short version has no steps to follow, so no lists', () => {
    expect(variantsOf({ ...lesson, draft: true })).toBeUndefined();
  });
});

describe('which device', () => {
  it('the address wins', () => {
    expect(deviceFor([1, 2, 3, 4], variants, 'android')).toEqual({ device: 'android', known: true });
    // A device the lesson does not have is no answer: the steps seen decide.
    expect(deviceFor([1, 2, 3, 4], variants, 'windows')).toEqual({ device: 'iphone', known: true });
  });

  it('the steps seen tell it when only one device has them all', () => {
    expect(deviceFor([1, 2, 3, 4], variants)).toEqual({ device: 'iphone', known: true });
    expect(deviceFor([5], variants)).toEqual({ device: 'android', known: true });
  });

  it('steps every device has tell nothing: not known, the first device is the guess', () => {
    expect(deviceFor([1, 2, 3], variants)).toEqual({ device: 'android', known: false });
    expect(deviceFor([], variants)).toEqual({ device: 'android', known: false });
  });

  it('the device the learner said they have tells it when the steps seen fit it (live review 2026-12-28, finding 6)', () => {
    // Steps 1 to 3 are every device's: without the hint "Continue" would open the page that asks again.
    expect(deviceFor([1, 2, 3], variants, undefined, [], () => 'iphone')).toEqual({ device: 'iphone', known: true });
    // A hint the steps seen do not fit is no answer (they walked Android's step 5).
    expect(deviceFor([5], variants, undefined, [], () => 'iphone')).toEqual({ device: 'android', known: true });
    // No hint, or one for a device the lesson does not have: still not known.
    expect(deviceFor([1, 2, 3], variants, undefined, [], () => undefined)).toEqual({ device: 'android', known: false });
    // The address still wins over the hint.
    expect(deviceFor([1, 2, 3], variants, 'android', [], () => 'iphone')).toEqual({ device: 'android', known: true });
  });

  it('the said device counts on every screen, also where no hint is passed (PR 501 review: My progress, the card)', () => {
    const facts = { steps: { windows: [1, 2, 4], chromebook: [1, 2] }, ticks: [1, 2, 4] };
    const p = { seenSteps: [1, 2], doneSteps: [1, 2], updatedAt: '' };
    expect(lessonView(p, facts).view.device).toBe('windows');
    useSaidDevice(() => () => 'chromebook');
    try {
      expect(lessonView(p, facts).view.device).toBe('chromebook');
      expect(lessonView(p, facts).status).toMatchObject({ ticked: 2, toDo: 2 });
    } finally {
      useSaidDevice(() => undefined);
    }
  });

  it('steps that fit more than one device do not tell it, even when those devices have the same steps', () => {
    // The review's case: step 2 for Windows, step 3 for Mac and Chromebook. A Chromebook learner
    // who saw 1 and 3 must not be sent to the Mac pages: links ask for the device instead.
    const three = { windows: [1, 2, 4], mac: [1, 3, 4], chromebook: [1, 3, 4] };
    expect(deviceFor([1, 3], three)).toEqual({ device: 'mac', known: false });
    expect(deviceFor([1, 2], three)).toEqual({ device: 'windows', known: true });
    expect(deviceFor([4], three).known).toBe(false);
    // Counts may still use the shared list: the view counts Mac's steps, but "Continue" asks.
    const v = viewFor(seen(1, 3), three);
    expect(v).toMatchObject({ device: 'mac', known: false, seen: 2, total: 3, resume: 3, position: 2 });
    expect(viewHref(lessonHref, v)).toBe(lessonHref);
    // The address still names it.
    expect(deviceFor([1, 3], three, 'chromebook')).toEqual({ device: 'chromebook', known: true });
  });

  it('a learner who changed device: the device with the most seen steps is the guess, not known', () => {
    expect(deviceFor([1, 2, 3, 4, 5, 6], variants)).toEqual({ device: 'android', known: false });
    expect(deviceFor([1, 4, 5, 6], variants)).toEqual({ device: 'android', known: false });
    const more = { android: [1, 2, 3, 5, 6], iphone: [1, 2, 3, 4, 6, 7] };
    expect(deviceFor([1, 4, 5, 6, 7], more)).toEqual({ device: 'iphone', known: false });
  });

  it('numbers the lesson does not have are left out', () => {
    expect(deviceFor([1, 4, 9], variants)).toEqual({ device: 'iphone', known: true });
  });
});

describe('what the learner sees (the review’s cases)', () => {
  it('an iPhone learner who saw 1, 2, 3, 4, 6: every step seen, 5 of 5', () => {
    const v = viewFor(seen(1, 2, 3, 4, 6), variants);
    expect(v).toMatchObject({ device: 'iphone', known: true, seen: 5, total: 5, allSeen: true });
    // On the address of the device too, and on any other way in.
    expect(viewFor(seen(1, 2, 3, 4, 6), variants, 'iphone')).toEqual(v);
  });

  it('an iPhone learner finishes: the end page marks the lesson finished, nothing waits for step 5', () => {
    const store = new LocalProgressStore('site', new MemoryStorage());
    for (const n of variants.iphone) store.markStepSeen('900-device-test', n);
    store.markLessonFinished('900-device-test');
    const p = store.get().lessons['900-device-test'];
    expect(p?.finishedAt).toBeTruthy();
    expect(p?.seenSteps).toEqual([1, 2, 3, 4, 6]);
    expect(viewFor(p, variants)).toMatchObject({ device: 'iphone', seen: 5, total: 5, allSeen: true });
  });

  it('saw 1, 2, 3: the device is not known, "Continue" leads to the question "Which device?"', () => {
    const v = viewFor(seen(1, 2, 3), variants);
    expect(v.known).toBe(false);
    expect(viewHref(lessonHref, v)).toBe(lessonHref);
    // The count is the same for both devices here: 3 of 5, stopped at step 3.
    expect(v).toMatchObject({ seen: 3, total: 5, position: 3 });
  });

  it('saw 1, 2, 3, 4: iPhone, continue where they stopped, step 4 of the lesson, shown as step 4 of 5', () => {
    const v = viewFor(seen(1, 2, 3, 4), variants);
    expect(v).toMatchObject({ device: 'iphone', known: true, resume: 4, position: 4, total: 5, seen: 4, allSeen: false });
    expect(viewHref(lessonHref, v)).toBe(`${lessonHref}iphone/4/`);
    // Then step 6 of the lesson, the iPhone's step 5: they continue there.
    expect(viewFor(seen(1, 2, 3, 4, 6), variants)).toMatchObject({ resume: 6, position: 5 });
  });

  it('an Android learner never gets step 4', () => {
    expect(variants.android).not.toContain(4);
    expect(viewFor(seen(), variants, 'android').list).toEqual([1, 2, 3, 5, 6]);
    expect(viewFor(seen(1, 2, 3, 5), variants, 'android')).toMatchObject({ resume: 5, position: 4 });
    expect(viewHref(lessonHref, viewFor(seen(1, 2, 3, 5, 6), variants))).toBe(`${lessonHref}android/6/`);
  });

  it('a learner who changed device: counts use the guess, "Continue" asks which device', () => {
    const v = viewFor(seen(1, 2, 3, 4, 5), variants);
    expect(v).toMatchObject({ device: 'android', known: false, seen: 4, total: 5, resume: 5, position: 4 });
    expect(viewHref(lessonHref, v)).toBe(lessonHref);
  });

  it('nothing seen yet: step 1 of the device on its address', () => {
    expect(viewFor(undefined, variants, 'iphone')).toMatchObject({ resume: 1, position: 1, seen: 0, total: 5, allSeen: false });
    expect(viewHref(lessonHref, viewFor(undefined, variants, 'iphone'))).toBe(`${lessonHref}iphone/1/`);
  });

  it('the progress card keeps the device view: step numbers travel, the device is read again', () => {
    for (const steps of [
      [1, 2, 3, 4],
      [1, 2, 3],
      [1, 2, 3, 5, 6],
      [1, 2, 3, 4, 5],
    ]) {
      const progress = {
        version: 1 as const,
        updatedAt: '2026-12-15T10:00:00.000Z',
        lessons: { '900-device-test': { seenSteps: steps, updatedAt: '2026-12-15T10:00:00.000Z' } },
      };
      const back = decodeProgress(encodeProgress(progress), ['900-device-test'])!;
      expect(viewFor(back.lessons['900-device-test'], variants), String(steps)).toEqual(
        viewFor(progress.lessons['900-device-test'], variants),
      );
    }
  });
});

describe('a lesson that is the same on every device', () => {
  it('counts what "Steps seen: n of total" always counted; continues where the learner stopped', () => {
    for (const steps of [[], [1], [1, 2], [2, 3], [1, 2, 3, 4, 5], [1, 3, 5]]) {
      const v = viewFor(seen(...steps), 5);
      expect(v.resume, String(steps)).toBe(steps.length ? Math.max(...steps) : 1);
      expect(v.position).toBe(v.resume);
      expect(v.seen).toBe(Math.min(steps.length, 5));
      expect(v.total).toBe(5);
      expect(v.allSeen).toBe(resumeStep(seen(...steps) as never, 5) === null);
      expect(v).toMatchObject({ device: null, known: true });
    }
    expect(viewFor(undefined, 4)).toMatchObject({ resume: 1, position: 1, seen: 0 });
    expect(viewHref(lessonHref, viewFor(seen(1, 2), 4))).toBe(`${lessonHref}2/`);
    // Opened step 6 straight away (a link from someone) and practised there: continue on step 6.
    expect(viewFor(seen(6), 7)).toMatchObject({ resume: 6, position: 6, seen: 1, allSeen: false });
  });
});

describe('addresses', () => {
  it('"Next lesson" keeps the device when the next lesson has steps for it', () => {
    const next = { platforms: ['android', 'iphone', 'windows'], steps: [step('One'), step('Windows way', ['windows'])] };
    expect(deviceForNext(next, 'iphone')).toBe('iphone');
    expect(deviceForNext({ ...next, platforms: ['android', 'windows'] }, 'iphone'), 'a device it is not for').toBeUndefined();
    expect(deviceForNext({ platforms: ['android', 'iphone'], steps: [step('One')] }, 'iphone'), 'the same on every device').toBeUndefined();
    expect(deviceForNext({ ...next, draft: true }, 'iphone'), 'only its short version').toBeUndefined();
    expect(deviceForNext(null, 'iphone')).toBeUndefined();
    expect(deviceForNext(next, undefined)).toBeUndefined();
  });

  it('an old link to a step lands on that step of each device, or the nearest one before it', () => {
    expect(nearestStep(variants.iphone, 4)).toBe(4);
    expect(nearestStep(variants.android, 4)).toBe(3);
    expect(nearestStep(variants.android, 6)).toBe(6);
    expect(nearestStep([3, 4], 1)).toBe(3);
  });

  it('the lists a page hands its script', () => {
    expect(parseVariants(JSON.stringify(variants))).toEqual(variants);
    for (const bad of [undefined, '', 'nope', '[]', '{}', '{"android":[0]}', '{"android":"1"}', '{"android":[1.5]}', 'null']) {
      expect(parseVariants(bad), String(bad)).toBeUndefined();
    }
  });
});

/** Lesson 0's shape: 7 steps for everyone, then the new tab once per device (Android, iPhone, computers). */
const everyDevice = {
  platforms: [...EVERY_DEVICE],
  steps: [
    ...[1, 2, 3, 4, 5, 6, 7].map((n) => step(`Step ${n}`)),
    step('New tab', ['android']),
    step('New tab', ['iphone']),
    step('New tab', ['windows', 'mac', 'chromebook']),
  ],
};
const everyVariants = variantsOf(everyDevice)!;

describe('a lesson for every device: it asks on its first step that differs', () => {
  it('the device list is the schema’s', () => {
    expect([...EVERY_DEVICE]).toEqual([...PLATFORMS]);
    expect(forEveryDevice([...PLATFORMS])).toBe(true);
    expect(forEveryDevice(['android', 'iphone'])).toBe(false);
    expect(forEveryDevice(undefined)).toBe(false);
  });

  it('phones and computers split the list, each device once (lessons:check and the "Show me how" panel use them)', () => {
    expect([...PHONES, ...COMPUTERS].sort()).toEqual([...EVERY_DEVICE].sort());
    expect(PHONES.filter((d) => COMPUTERS.includes(d))).toEqual([]);
    expect([...COMPUTERS]).toEqual(['windows', 'mac', 'chromebook']);
  });

  it('the steps every device has at the start play without a device; a lesson for some devices asks first', () => {
    expect(sharedStart(everyVariants)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(sharedStart(variants)).toEqual([]); // Android and iPhone only: the first page asks
    expect(sharedStart(undefined)).toEqual([]);
    // Devices with a different number of steps: "Step 3 of ?" cannot be said, so it asks first.
    const uneven = { ...everyDevice, steps: [...everyDevice.steps, step('More', ['android'])] };
    expect(sharedStart(variantsOf(uneven))).toEqual([]);
  });

  it('the question on a step leads each device to its own version of it', () => {
    expect(stepOn(everyVariants, 'android', 8)).toBe(8);
    expect(stepOn(everyVariants, 'iphone', 8)).toBe(9);
    expect(stepOn(everyVariants, 'mac', 8)).toBe(10);
    expect(stepOn(everyVariants, 'android', 10)).toBe(8);
    expect(stepOn(everyVariants, 'chromebook', 3)).toBe(3);
    // The review's lesson: Android has no step 4, its version is 5.
    expect(stepOn(variants, 'android', 4)).toBe(5);
    expect(stepOn(variants, 'iphone', 5)).toBe(4);
  });

  it('"Continue" while the device is not known: a shared step without a device; after it, the question', () => {
    const v = viewFor(seen(1, 2, 3), everyVariants);
    expect(v).toMatchObject({ known: false, resume: 3, position: 3, total: 8, shared: [1, 2, 3, 4, 5, 6, 7] });
    expect(viewHref('/lessons/00-how-to-use/', v)).toBe('/lessons/00-how-to-use/3/');
    // The iPhone's own step seen: known, on its address.
    expect(viewHref('/lessons/00-how-to-use/', viewFor(seen(1, 9), everyVariants))).toBe('/lessons/00-how-to-use/iphone/9/');
    // A lesson for some devices: still its first page.
    expect(viewHref(lessonHref, viewFor(seen(1, 2, 3), variants))).toBe(lessonHref);
  });

  it('"Continue" after the last shared step was done: the step that asks for the device, not the task again', () => {
    const v = viewFor({ seenSteps: [1, 2, 3, 4, 5, 6, 7], doneSteps: [7] }, everyVariants);
    expect(v).toMatchObject({ known: false, resume: 8, position: 8 });
    expect(viewHref('/lessons/00-how-to-use/', v)).toBe('/lessons/00-how-to-use/8/');
    // Only seen, not done: back to it.
    expect(viewHref('/lessons/00-how-to-use/', viewFor(seen(1, 2, 3, 4, 5, 6, 7), everyVariants))).toBe('/lessons/00-how-to-use/7/');
  });
});

describe('the lesson file', () => {
  const base = {
    id: '900-device-test',
    order: 900,
    group: 'device',
    level: 'start',
    title: 'T',
    summary: 'S',
    minutes: 5,
    short: ['a', 'b', 'c'],
  };
  const parse = (extra: object) => lessonSchema.safeParse({ ...base, ...extra });

  it('accepts the review’s lesson', () => {
    expect(parse(lesson).success).toBe(true);
  });

  it('only: names devices of the lesson’s platforms:', () => {
    expect(parse({ ...lesson, steps: [...lesson.steps, step('Mac way', ['mac'])] }).success).toBe(false);
  });

  it('only: without platforms: fails', () => {
    expect(parse({ steps: lesson.steps }).success).toBe(false);
  });

  it('every device keeps steps to follow', () => {
    const allIphone = { platforms: ['android', 'iphone'], steps: [step('iPhone way', ['iphone'])] };
    expect(parse(allIphone).success).toBe(false);
    // One device may have several steps of its own; two look-alike entries are not an error.
    const twice = { ...lesson, steps: [...lesson.steps, step('iPhone way', ['iphone'])] };
    expect(parse(twice).success).toBe(true);
  });

  it('a device is named once', () => {
    expect(parse({ ...lesson, platforms: ['android', 'android', 'iphone'] }).success).toBe(false);
    expect(parse({ ...lesson, steps: [...lesson.steps, step('Twice', ['iphone', 'iphone'])] }).success).toBe(false);
  });
});

describe('the test lessons with steps per device', () => {
  // They live in tests/fixtures/devices/ and are added only to the scratch copy npm run devices-e2e
  // builds: never to content/, so never to a real build or a fork.
  const fixtures = 'tests/fixtures/devices';
  it('are not lessons of the site', () => {
    for (const lang of readdirSync(fixtures)) {
      for (const id of readdirSync(join(fixtures, lang, 'lessons'))) {
        for (const site of readdirSync('content'))
          expect(existsSync(join('content', site, 'lessons', id)), `content/${site}/lessons/${id}`).toBe(false);
      }
    }
  });
});

describe('a finished lesson stays finished on another device’s page', () => {
  // Lesson 10's shape: steps 1-6 for every device, 7 for phones, 8 for computers; every step a task.
  const facts = {
    steps: {
      android: [1, 2, 3, 4, 5, 6, 7],
      iphone: [1, 2, 3, 4, 5, 6, 7],
      windows: [1, 2, 3, 4, 5, 6, 8],
      mac: [1, 2, 3, 4, 5, 6, 8],
      chromebook: [1, 2, 3, 4, 5, 6, 8],
    },
    ticks: [1, 2, 3, 4, 5, 6, 7, 8],
  };
  const ids = Array.from({ length: 11 }, (_, i) => (i === 10 ? '10-x' : `0${i}-x`));
  // The card from the live site (22 Dec 2026): finished on a computer, every task ticked.
  const restored = decodeProgress('v4~m13~10=1-6,8.1-6,8!', ids)!.lessons['10-x']!;

  it('finished on Windows, then only the phone’s last task opened: still 7 of 7', () => {
    expect(lessonView(restored, facts).status).toEqual({ state: 'finished', ticked: 7, toDo: 7 });
    const opened = { ...restored, seenSteps: [...restored.seenSteps, 7] };
    const { status, view } = lessonView(opened, facts);
    expect(status).toEqual({ state: 'finished', ticked: 7, toDo: 7 });
    expect(view.device).toBe('windows');
    // The phone's own pages still count the phone's steps: its last task is not ticked.
    expect(lessonView(opened, facts, 'android').status).toEqual({ state: 'end', ticked: 6, toDo: 7 });
  });

  it('and a task for every device that came in after its end (decision 012): still finished, still on Windows', () => {
    const now = {
      steps: Object.fromEntries(Object.entries(facts.steps).map(([device, list]) => [device, [...list, 9]])),
      ticks: [...facts.ticks, 9],
    };
    const opened = { ...restored, seenSteps: [...restored.seenSteps, 7], added: [9] };
    const { status, view } = lessonView(opened, now);
    expect(status).toEqual({ state: 'finished', ticked: 7, toDo: 8, updated: true });
    expect(view.device).toBe('windows');
  });

  it('not finished: the old rule (most steps seen, then the first device)', () => {
    const under = { seenSteps: [1, 2, 3, 4, 5, 6, 7, 8], doneSteps: [1, 2, 3, 4, 5, 6, 8], updatedAt: '2026-12-22T00:00:00.000Z' };
    expect(lessonView(under, facts).view.device).toBe('android');
    expect(deviceFor([1, 2, 3, 4, 5, 6, 7, 8], facts.steps, undefined, ['mac', 'windows'])).toEqual({ device: 'windows', known: false });
  });
});
