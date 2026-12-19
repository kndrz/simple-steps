/**
 * "Do it for real, then come back" (src/lib/come-back.ts): which step shows the come-back card is
 * read from the step's data, and the lesson checks make sure the reading finds every web address.
 * On the real lessons: a step that sends the learner to a website opens it with its "Open …" key in
 * a new tab (no card then), lesson 0 (the way back) never shows the card, and every language has
 * the step the card links to.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { comeBackStep, goesAway, isOwnMedia, webAddresses } from '../../src/lib/come-back';
import { loadConfig } from '../../src/lib/config';
import { checkLesson, type CheckContext } from '../../src/lib/lesson-check';
import { variantsOf } from '../../src/lib/progress/devices';
import { lessonSchema, type Lesson } from '../../src/lib/schema';

describe('web addresses a step names', () => {
  it('finds real addresses, in bold or not, once each', () => {
    expect(webAddresses('Type **gmail.com** and press Enter. Then gmail.com again.')).toEqual(['gmail.com']);
    expect(webAddresses('Open gemini.google.com or copilot.microsoft.com.')).toEqual(['gemini.google.com', 'copilot.microsoft.com']);
    expect(webAddresses('See [the store](https://chromewebstore.google.com/category).')).toEqual(['chromewebstore.google.com']);
    expect(webAddresses('**chatgpt.com**')).toEqual(['chatgpt.com']);
  });

  it('skips made-up addresses, placeholders, email addresses and dotted words', () => {
    expect(webAddresses('The practice page search.example and shop.example/soup.')).toEqual([]);
    expect(webAddresses('The newest message from “{{site.name}}”.')).toEqual([]);
    expect(webAddresses('Your address looks like jonas.petrai@gmail.com or name@gmail.com.')).toEqual([]);
    expect(webAddresses('Write firstname.lastname, then press Next. It ends. Then 2.5 more.')).toEqual([]);
    expect(webAddresses(undefined)).toEqual([]);
  });
});

describe('which step sends the learner away', () => {
  const step = (more: Record<string, unknown>) => ({ kind: 'do', text: 'Press it.', ...more });
  it('a step to do with a web address, a picture of another app or site, or away: true', () => {
    expect(goesAway(step({ text: 'Type **gmail.com**.' }))).toBe(true);
    expect(goesAway(step({ image: { src: 'third-party/en/01-email/1.webp' } }))).toBe(true);
    expect(goesAway(step({ image: { src: 'media/shared/chatgpt/phone-send.svg' } }))).toBe(true);
    expect(goesAway(step({ image: { src: 'media/en/02-save-progress/5.webp' }, away: true }))).toBe(true);
  });

  it('not a step on this website, one without a picture, or one to read', () => {
    expect(goesAway(step({ image: { src: 'media/en/02-save-progress/2.webp' } }))).toBe(false);
    expect(goesAway(step({ image: { src: 'media/shared/how-to-use/new-tab-android.svg' } }))).toBe(false);
    expect(goesAway(step({ video: { mp4: 'media/lt/00-how-to-use/5.mp4' } }))).toBe(false);
    expect(goesAway(step({}))).toBe(false); // a "Try it" screen
    expect(goesAway({ kind: 'read', text: 'Type **gmail.com**.' })).toBe(false);
    expect(isOwnMedia('media/es/00-how-to-use/1.webp')).toBe(true);
    expect(isOwnMedia('media/shared/search/type.svg')).toBe(false);
  });

  it('away: none, done on paper or by hand: never away, whatever its drawing shows', () => {
    const paper = step({ image: { src: 'media/shared/ai/notes.svg' }, away: 'none' });
    expect(goesAway(paper)).toBe(false);
    expect(comeBackStep([paper, step({ image: { src: 'media/shared/phone/paste.svg' } })])).toBe(2);
  });

  it("away: browser, in the browser's own settings from any tab: never away, whatever its drawing shows", () => {
    expect(goesAway(step({ image: { src: 'media/shared/browser/ai-off.svg' }, away: 'browser' }))).toBe(false);
    expect(goesAway(step({ image: { src: 'media/shared/browser/ai-off.svg' } }))).toBe(true);
  });

  it('the card goes on the first step that sends the learner away; never in the lesson that teaches the way back', () => {
    const steps = [
      step({ image: { src: 'media/en/02-save-progress/2.webp' } }),
      { kind: 'read', text: 'An idea.' },
      step({ text: 'Open **gmail.com**.' }),
      step({ image: { src: 'third-party/en/01-email/2.webp' } }),
    ];
    expect(comeBackStep(steps)).toBe(3);
    expect(comeBackStep(steps, true)).toBeUndefined();
    expect(comeBackStep(steps.slice(0, 2))).toBeUndefined();
  });

  it('no card where the "Open …" key comes first: on the first step that goes out, or before it', () => {
    const app = step({ image: { src: 'media/shared/phone/paste.svg' } });
    const site = { ...step({ text: 'Press **Open gmail.com**.' }), open: 'https://gmail.com' };
    expect(comeBackStep([site, app])).toBeUndefined();
    expect(comeBackStep([{ kind: 'do', text: 'Practise here.', open: 'https://gmail.com' }, app])).toBeUndefined();
    // An app first (the camera, an email app): the card, and later keys change nothing.
    expect(comeBackStep([app, site])).toBe(1);
  });
});

describe('lesson checks', () => {
  const ctx: CheckContext = {
    exists: () => true,
    read: () => '<svg xmlns="http://www.w3.org/2000/svg"><circle r="9" stroke="#FFC53D"/></svg>',
    lessonExists: () => true,
    pageExists: () => true,
  };
  const lesson = (first: Record<string, unknown>): Lesson =>
    lessonSchema.parse({
      id: '01-x',
      order: 1,
      group: 'start',
      title: 'Open a website',
      summary: 'You open a website.',
      minutes: 5,
      level: 'beginner',
      short: ['Open the browser.', 'Type the address.', 'Press Enter.'],
      steps: [
        { title: 'Open it', kind: 'do', text: 'Press **Open**.', image: { src: 'media/shared/a.svg', alt: 'A page' }, ...first },
        { title: 'Read', kind: 'read', text: 'An idea.', image: { src: 'media/shared/a.svg', alt: 'A page' } },
      ],
    });
  const found = (l: Lesson) =>
    checkLesson({ lang: 'en', folder: '01-x', lesson: l, body: '', practice: undefined }, ctx).filter((i) => i.rule === 'come-back');

  it('an address the card cannot read (capital letters) stops a lesson', () => {
    expect(found(lesson({ text: 'Type **Gmail.com** and press Enter.' }))).toMatchObject([{ rule: 'come-back', level: 'error' }]);
    expect(found(lesson({ text: 'Type **gmail.com** and press Enter.' }))).toEqual([]);
  });

  it('away: true only on a step to do; it also picks the way back from an app, so it is never left over', () => {
    const read = lesson({});
    read.steps[1] = { ...read.steps[1]!, away: true };
    expect(found(read)).toMatchObject([{ rule: 'come-back', level: 'error' }]);
    expect(found(lesson({ image: { src: 'media/shared/phone/paste.svg', alt: 'An app' }, away: true }))).toEqual([]);
    expect(found(lesson({ image: { src: 'media/en/01-x/1.webp', alt: 'This site' }, away: true }))).toEqual([]);
  });

  it('a step that names a text message or a notice (meta.appWords) says away: notice or away: true', () => {
    const words = {
      address: ['address bar'],
      type: ['type'],
      go: ['open'],
      app: ['text message', 'sms', 'notification*'],
      button: 'Open {address}',
    };
    const withWords: CheckContext = { ...ctx, openWords: () => words };
    const check = (l: Lesson) =>
      checkLesson({ lang: 'en', folder: '01-x', lesson: l, body: '', practice: undefined }, withWords).filter(
        (i) => i.rule === 'come-back',
      );
    expect(check(lesson({ text: 'A text message with a code arrives. Type the code.' }))).toMatchObject([
      { rule: 'come-back', level: 'error' },
    ]);
    expect(check(lesson({ text: 'Read the code in the Notifications, then type it.' }))).toMatchObject([{ level: 'error' }]);
    expect(check(lesson({ text: 'A text message with a code arrives. Type the code.' }))[0]?.message).toMatch(
      /add away: notice .* or away: true/,
    );
    expect(check(lesson({ text: 'A text message with a code arrives. Type the code.', away: true }))).toEqual([]);
    // Read in its notice, typed on the site: the site's tab, and the way back from the app if it opened.
    expect(check(lesson({ text: 'A text message with a code arrives. Type the code.', away: 'notice' }))).toEqual([]);
    expect(check(lesson({ text: 'Press **Next**.' }))).toEqual([]);
    expect(() => lesson({ text: 'Press **Next**.', away: 'app' })).toThrow();
  });
});

describe('the real lessons', () => {
  for (const lang of loadConfig().locales) {
    const dir = `content/${lang}/lessons`;
    if (!existsSync(dir)) continue;
    const written = readdirSync(dir)
      .filter((id) => existsSync(`${dir}/${id}/index.md`))
      .map((id) => ({
        id,
        data: parse(readFileSync(`${dir}/${id}/index.md`, 'utf8').match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '') as Lesson,
      }));
    const lessons = written.filter((l) => (l.data.status ?? 'published') === 'published' && !l.data.draft);

    it(`${lang}: every step to do that names a web address opens it with its key, in a new tab`, () => {
      const missed: string[] = [];
      for (const l of lessons) {
        l.data.steps.forEach((s, i) => {
          if (s.kind !== 'do' || !webAddresses(s.text.toLowerCase().replace(/\]\([^)]*\)/g, ']')).length) return;
          if (s.open === undefined) missed.push(`${l.id} step ${i + 1}`);
        });
      }
      expect(missed).toEqual([]);
    });

    it(`${lang}: one lesson teaches the way back, one step on each device, and it shows no card`, () => {
      // Drafts count too: a new language starts with every lesson a draft (npm run new-locale).
      const homes = written.filter((l) => l.data.steps.some((s) => s.comeBack));
      expect(
        homes.map((l) => l.id),
        'a lesson with comeBack: true (lesson 0 has it)',
      ).toHaveLength(1);
      const home = homes[0]!.data;
      // The tabs sit in another place on each device: each device follows one step that shows them.
      const lists = Object.values(variantsOf({ ...home, draft: false }) ?? { all: home.steps.map((_, i) => i + 1) });
      for (const list of lists) expect(list.filter((n) => home.steps[n - 1]?.comeBack)).toHaveLength(1);
      expect(home.steps.filter((s) => s.comeBack).every((s) => s.kind === 'do')).toBe(true);
      expect(comeBackStep(home.steps, true)).toBeUndefined();
    });

    it(`${lang}: the lessons from the review open the website with the key on their first step that goes out, and show no card`, () => {
      // Real-user feedback (2026-12-17): learners typed the address into the lesson's own address bar.
      for (const id of ['01-email', '05-first-ai-question', '07-family-message', '22-find-a-recipe']) {
        const l = lessons.find((x) => x.id === id);
        if (!l) continue; // a fork without this lesson
        const out = l.data.steps.find(goesAway);
        expect(out?.open, id).toBeDefined();
        expect(comeBackStep(l.data.steps), id).toBeUndefined();
      }
    });
  }
});
