/** The lesson checks (src/lib/lesson-check.ts): what blocks publishing, what is only a hint. */
import { describe, expect, it } from 'vitest';
import {
  checkAcrossLanguages,
  checkLesson,
  externalHosts,
  forStatus,
  linkTargets,
  rawHtml,
  reviewProblem,
  sentences,
  stepShape,
  wordCount,
  type CheckContext,
} from '../../src/lib/lesson-check';
import { lessonSchema, type Lesson } from '../../src/lib/schema';

const files: Record<string, string> = {
  'media/en/01-x/1.webp': '',
  'media/en/01-x/clip.mp4': '',
  'media/en/01-x/clip.vtt': 'WEBVTT\n\n00:00.000 --> 00:01.000\nHi',
  'media/en/01-x/poster.webp': '',
  'media/en/01-x/bad.vtt': 'hello',
  'media/en/other/1.webp': '',
  'media/shared/a.svg': '',
  'third-party/en/01-x/g.webp': '',
  'media/en/01-x/soon.webp': '',
  'media/en/01-x/soon.webp.placeholder': '',
};
const ctx: CheckContext = {
  exists: (p) => p in files,
  read: (p) => files[p],
  lessonExists: (_, id) => id === '02-y',
  pageExists: (_, slug) => slug === 'privacy',
};

function lesson(patch: Record<string, unknown> = {}, step: Record<string, unknown> = {}): Lesson {
  return lessonSchema.parse({
    id: '01-x',
    order: 1,
    group: 'start',
    title: 'Send a photo',
    summary: 'You send a photo.',
    minutes: 5,
    level: 'beginner',
    short: ['Open **Photos**.', 'Pick the photo.', 'Press **Send**.'],
    steps: [{ title: 'Open the app', text: 'Press **Photos**.', image: { src: 'media/en/01-x/1.webp', alt: 'The Photos app' }, ...step }],
    ...patch,
  });
}
const run = (l: Lesson, folder = '01-x', body = '') => checkLesson({ lang: 'en', folder, lesson: l, body }, ctx);
const rules = (l: Lesson, level: 'error' | 'warning' = 'error', folder?: string, body?: string) =>
  run(l, folder, body)
    .filter((i) => i.level === level)
    .map((i) => i.rule);

describe('lesson checks', () => {
  it('a good lesson has no errors and no warnings', () => {
    expect(run(lesson())).toEqual([]);
  });

  it('status defaults to published; draft and review are allowed', () => {
    expect(lesson().status).toBe('published');
    expect(lesson({ status: 'review' }).status).toBe('review');
    expect(() => lesson({ status: 'live' })).toThrow();
  });

  it.each<[string, Lesson, string, string?]>([
    ['id differs from the folder', lesson(), 'id', '01-other'],
    ['missing picture', lesson({}, { image: { src: 'media/en/01-x/nope.webp', alt: 'x' } }), 'media-missing'],
    ['picture of another language', lesson({}, { image: { src: 'media/lt/01-x/1.webp', alt: 'x' } }), 'media-folder'],
    ['TODO left in', lesson({ summary: 'TODO write this' }), 'todo'],
    ['link to a lesson that does not exist', lesson({}, { text: 'See [this](lesson:09-nope).' }), 'link'],
    ['link to a page that does not exist', lesson({}, { text: 'See [this](page:nope).' }), 'link'],
    ['site-relative link (breaks in forks)', lesson({}, { text: 'See [this](/en/lessons/02-y/).' }), 'link'],
    ['relative link', lesson({}, { text: 'See [this](../02-y/).' }), 'link'],
    [
      'video without poster',
      lesson({}, { image: undefined, video: { mp4: 'media/en/01-x/clip.mp4', captions: 'media/en/01-x/clip.vtt' } }),
      'poster',
    ],
    [
      'captions that are not WebVTT',
      lesson(
        {},
        {
          image: undefined,
          video: { mp4: 'media/en/01-x/clip.mp4', captions: 'media/en/01-x/bad.vtt', poster: 'media/en/01-x/poster.webp' },
        },
      ),
      'captions',
    ],
    [
      'missing captions file',
      lesson(
        {},
        {
          image: undefined,
          video: { mp4: 'media/en/01-x/clip.mp4', captions: 'media/en/01-x/no.vtt', poster: 'media/en/01-x/poster.webp' },
        },
      ),
      'media-missing',
    ],
    ['third-party screenshot without credit', lesson({}, { image: { src: 'third-party/en/01-x/g.webp', alt: 'Gmail' } }), 'credit'],
    ['a "picture coming" card instead of a picture', lesson({}, { image: { src: 'media/en/01-x/soon.webp', alt: 'Soon' } }), 'placeholder'],
  ])('error: %s', (_, l, rule, folder) => {
    expect(rules(l, 'error', folder)).toContain(rule);
  });

  it.each([
    ['a step without picture or video', lesson({}, { image: undefined }), 'step-media'],
    ['a long sentence', lesson({}, { text: `${'word '.repeat(25)}end.` }), 'readability'],
    ['a long step', lesson({}, { text: 'Short one. '.repeat(45) }), 'readability'],
    ['a picture from another lesson folder', lesson({}, { image: { src: 'media/en/other/1.webp', alt: 'x' } }), 'media-folder'],
  ])('hint only: %s', (_, l, rule) => {
    expect(rules(l, 'warning')).toContain(rule);
    expect(rules(l, 'error')).toEqual([]);
  });

  it('accepts web, mail, phone, lesson:, lesson:<id>/<step>, page: and placeholder links', () => {
    const text =
      '[a](https://x.org) [b](mailto:a@b.c) [c](tel:+1) [d](lesson:02-y) [e](lesson:02-y/3) [f](page:privacy) [g]({{site.url}}/x) [h](#top)';
    expect(rules(lesson({}, { text }))).toEqual([]);
  });

  it('a video with captions, poster and files is fine', () => {
    const video = { mp4: 'media/en/01-x/clip.mp4', captions: 'media/en/01-x/clip.vtt', poster: 'media/en/01-x/poster.webp' };
    expect(run(lesson({}, { image: undefined, video }))).toEqual([]);
  });

  it('reviewed: an optional day; over 6 months old is a hint, never an error', () => {
    const on = (today: string, reviewed?: unknown, status = 'published') =>
      checkLesson({ lang: 'en', folder: '01-x', lesson: lesson({ reviewed, status }), body: '' }, { ...ctx, today: new Date(today) });
    // Most lessons have no such line: nothing to say.
    expect(on('2030-01-01')).toEqual([]);
    // Text (the command-line tools' YAML reader) and a date (Astro's) mean the same day.
    expect(lesson({ reviewed: '2026-12-14' }).reviewed).toEqual(new Date('2026-12-14'));
    expect(lesson({ reviewed: new Date('2026-12-14') }).reviewed).toEqual(new Date('2026-12-14'));
    for (const bad of ['14.12.2026', '2026-12', 'last spring', '2026-13-40', 2026, true, null]) {
      expect(() => lesson({ reviewed: bad }), String(bad)).toThrow();
    }
    // Six months to the day is still fine; the day after is a hint that names the day.
    expect(on('2026-12-14', '2026-12-14')).toEqual([]);
    expect(on('2027-06-14', '2026-12-14')).toEqual([]);
    const late = on('2027-06-15', '2026-12-14');
    expect(late.map((i) => [i.rule, i.level, i.where])).toEqual([['reviewed', 'warning', 'lesson']]);
    expect(late[0]?.message).toContain('2026-12-14');
    // A published lesson stays buildable: the gate that was green yesterday is green today.
    expect(forStatus(late, 'published').some((i) => i.level === 'error')).toBe(false);
    expect(on('2028-01-01', '2026-12-14', 'draft').map((i) => i.rule)).toEqual(['reviewed']);
    // A day that has not come yet is a typo.
    expect(on('2026-12-14', '2027-12-14').map((i) => i.rule)).toEqual(['reviewed']);
    expect(reviewProblem(new Date('2027-12-14'), new Date('2026-12-14'))).toContain('not come yet');
    // The end of a month: 31 August + 6 months never lands before the end of February.
    expect(reviewProblem(new Date('2026-08-31'), new Date('2027-02-28'))).toBeUndefined();
    expect(reviewProblem(new Date('2026-08-31'), new Date('2027-03-04'))).toContain('2026-08-31');
  });

  it('draft and review: errors become reminders', () => {
    const issues = run(lesson({ summary: 'TODO' }));
    expect(forStatus(issues, 'draft').every((i) => i.level === 'warning')).toBe(true);
    expect(forStatus(issues, 'published').some((i) => i.level === 'error')).toBe(true);
  });

  it('across languages: the translation source must exist; order should match', () => {
    const en = lesson();
    const es = lesson({ order: 2, translatedFrom: { lang: 'fr', rev: 'abc1234' } });
    const found = checkAcrossLanguages([
      { lang: 'en', lesson: en },
      { lang: 'es', lesson: es },
    ]);
    expect(found.find((i) => i.rule === 'translation')?.level).toBe('error');
    expect(found.find((i) => i.rule === 'order')?.level).toBe('warning');
    expect(() => lesson({ translatedFrom: { lang: 'en', rev: 'not-a-hash' } })).toThrow();
  });

  it('across languages: the same steps, media file names and ticks as the reference language', () => {
    const step = (n: number, more: Record<string, unknown> = {}) => ({
      title: `Step ${n}`,
      text: 'Press **Next**.',
      image: { src: `media/en/01-x/${n}.webp`, alt: 'x' },
      ...more,
    });
    const es = (steps: Record<string, unknown>[], patch: Record<string, unknown> = {}) =>
      lesson({ steps: JSON.parse(JSON.stringify(steps).replaceAll('/en/', '/es/')), ...patch });
    const en = lesson({ steps: [step(1), step(2, { tip: 'A tip.' }), step(3, { confirm: false })] });
    const found = (other: Lesson, reference = 'en') =>
      checkAcrossLanguages(
        [
          { lang: 'en', lesson: en },
          { lang: 'es', lesson: other },
        ],
        reference,
      ).filter((i) => i.rule === 'structure');

    // Only the language folder differs: fine.
    expect(found(es([step(1), step(2, { tip: 'Un consejo.' }), step(3, { confirm: false })]))).toEqual([]);
    // A step less, another file name, a lost "confirm: false": errors, reported on the translation.
    expect(found(es([step(1), step(2, { tip: 'x' })]))).toMatchObject([{ level: 'error', where: 'es' }]);
    expect(found(es([step(1), step(2, { tip: 'x' }), step(4, { confirm: false })]))[0]?.message).toContain('step 3 has picture 4.webp');
    expect(found(es([step(1), step(2, { tip: 'x' }), step(3)]))[0]?.message).toContain('confirm');
    // A real screenshot in one language and a placeholder in the other keep the same file name.
    const shot = { src: 'third-party/es/01-x/1.webp', alt: 'x', credit: 'X is a trademark of Y.' };
    expect(found(es([step(1, { image: shot }), step(2, { tip: 'x' }), step(3, { confirm: false })]))).toEqual([]);
    // A dropped tip is a hint; a version whose steps are not written yet is not compared.
    expect(found(es([step(1), step(2), step(3, { confirm: false })]))).toMatchObject([{ level: 'warning' }]);
    expect(found(es([step(1)], { draft: true }))).toEqual([]);
    // The reference is the default language when it has the lesson.
    expect(found(es([step(1)]), 'es')[0]?.where).toBe('en');
    expect(stepShape(lessonSchema.parse(en).steps[0]!)).toEqual({ media: 'picture 1.webp', confirm: true, notes: 'no tip or warning' });
  });

  it('raw HTML in a lesson is an error (the site would show it as text)', () => {
    expect(rules(lesson({}, { text: 'Press <a href="https://scam.example">Bank</a>.' }))).toContain('html');
    expect(rules(lesson({}, { tip: '<meta http-equiv="refresh" content="0;url=/x">' }))).toContain('html');
    expect(rules(lesson(), 'error', '01-x', 'Hello <!-- hidden -->')).toContain('html');
    expect(rules(lesson({}, { text: 'Type `<b>` and 3 < 4 > 2.' }))).not.toContain('html');
    expect(rawHtml('a <br> b')).toBe('<br>');
  });

  it('outside links: https, mailto and tel only; hosts are listed for reviewers', () => {
    expect(rules(lesson({}, { text: 'Go to [the bank](http://bank.example).' }))).toContain('link');
    expect(rules(lesson({}, { text: 'Go to www.bank.example now.' }))).toContain('link');
    expect(rules(lesson({}, { text: 'Go to http://bank.example now.' }))).toContain('link');
    expect(rules(lesson({}, { text: '[x](javascript:alert(1))' }))).toContain('link');
    expect(rules(lesson({}, { text: '[a](https://a.example/x) [m](mailto:a@b.example) [t](tel:+3706)' }))).toEqual([]);
    expect(externalHosts('[a](https://A.example/x) https://b.example/y [m](mailto:x@c.example)')).toEqual(['a.example', 'b.example']);
  });

  it('text helpers', () => {
    expect(linkTargets('a [x](lesson:01-a) b [y](<https://x.org> "t")')).toEqual(['lesson:01-a', 'https://x.org']);
    expect(sentences('One two. Three four!\n\nFive')).toEqual(['One two.', 'Three four!', 'Five']);
    expect(sentences('{{#if features.x}}It is on.{{else}}It is off on {{site.name}}.{{/if}}')).toEqual(['It is on.', 'It is off on X.']);
    expect(wordCount('Press **Next** – then wait.')).toBe(4);
  });
});
