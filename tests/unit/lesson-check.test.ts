/** The lesson checks (src/lib/lesson-check.ts): what blocks publishing, what is only a hint. */
import { lessonLinks } from '../../scripts/lessons-check';
import { describe, expect, it } from 'vitest';
import {
  bareForeignNames,
  caseQuestions,
  checkAcrossLanguages,
  checkLesson as checkLessonOf,
  DO_TEXT,
  shownLength,
  THERE_MAX,
  externalHosts,
  foreignFirst,
  forStatus,
  hardWordsIn,
  hasMark,
  hintWordsOf,
  isNationalHost,
  linkTargets,
  linkProblems,
  allowUnverifiedProblem,
  localeMetaProblems,
  META_WORDS,
  openWordsOf,
  PATTERN,
  patternStrictOf,
  placedControls,
  positionWordsOf,
  quoteProblem,
  rawHtml,
  reviewProblem,
  secretWordsIn,
  sentences,
  stepShape,
  textBudgetOf,
  sameKey,
  unlabeledControls,
  unverifiedAllowed,
  wordCount,
  type CheckContext,
  type LessonInput,
} from '../../src/lib/lesson-check';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse as parseYaml } from 'yaml';
import { parseConfig } from '../../src/lib/config';
import { localeFiles } from '../../src/lib/i18n';
import { practiceSchema } from '../../src/lib/practice';
import { lessonSchema, type Lesson } from '../../src/lib/schema';
import { splitFrontMatter } from '../../scripts/lib/lessons';

const files: Record<string, string> = {
  'media/en/01-x/1.webp': '',
  'media/en/01-x/clip.mp4': '',
  'media/en/01-x/clip.vtt': 'WEBVTT\n\n00:00.000 --> 00:01.000\nHi',
  'media/en/01-x/poster.webp': '',
  'media/en/01-x/bad.vtt': 'hello',
  'media/en/other/1.webp': '',
  'media/shared/a.svg': '',
  'media/shared/marked.svg': '<svg xmlns="http://www.w3.org/2000/svg"><circle r="9" stroke="#FFC53D"/></svg>',
  'media/shared/plain.svg': '<svg xmlns="http://www.w3.org/2000/svg"><circle r="9" stroke="#21201c"/></svg>',
  'media/shared/idea.svg': '<svg xmlns="http://www.w3.org/2000/svg" data-mark="none"><circle r="9"/></svg>',
  'media/shared/paper.svg': '<svg xmlns="http://www.w3.org/2000/svg" data-screen="none"><circle r="9" stroke="#FFC53D"/></svg>',
  'media/shared/numbered.svg':
    '<svg xmlns="http://www.w3.org/2000/svg"><circle r="9" stroke="#ffc53d"/><text x="1">1</text><text x="2">2</text></svg>',
  'media/shared/badges.svg':
    '<svg xmlns="http://www.w3.org/2000/svg"><circle r="9" fill="#ffc53d"/><text x="1">1</text><circle r="9" fill="#ffc53d"/><text x="2">2</text></svg>',
  'media/shared/gap.svg':
    '<svg xmlns="http://www.w3.org/2000/svg"><circle r="9" fill="#ffc53d"/><text x="1">1</text><circle r="9" fill="#ffc53d"/><text x="2">3</text></svg>',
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
    teaches: ['send-photo'],
    short: ['Open **Photos**.', 'Pick the photo.', 'Press **Send**.'],
    recipe: 'how-to',
    // The step under test, then three more of the task (so a how-to keeps its shape whatever the first one is).
    steps: [
      {
        title: 'Open the app',
        kind: 'do',
        text: 'Press **Photos**.',
        image: { src: 'media/en/01-x/1.webp', alt: 'The Photos app', marked: ['Photos'] },
        ...step,
      },
      ...['Pick the photo', 'Press Share', 'Press Send'].map((title) => ({
        title,
        kind: 'do',
        text: 'Press it.',
        image: { src: 'media/shared/marked.svg', alt: title },
      })),
    ],
    ...patch,
  });
}
/**
 * Every lesson ends with Check yourself questions (decision 010), so the test lesson has two: a test
 * without a practice.yaml of its own gets them, one with only a Try it gets them beside it.
 * tests/unit/practice.test.ts checks the questions and a lesson without them.
 */
const quiz = practiceSchema.parse({
  check: [
    {
      question: 'You picked the photo. What do you press?',
      image: { src: 'media/shared/plain.svg', alt: 'The photo, picked' },
      answers: [
        { text: 'Send.', right: true, why: 'It sends the photo.' },
        { text: 'Back.', why: 'It goes back. The photo stays here.' },
      ],
    },
    {
      question: 'The photo did not go. What do you do?',
      answers: [
        { text: 'Press Send again.', right: true, why: 'Then it goes.' },
        { text: 'Close the app.', why: 'Then the photo stays here.' },
      ],
    },
  ],
});
const checkLesson = (input: LessonInput, c: CheckContext) => checkLessonOf({ ...input, practice: { ...quiz, ...input.practice } }, c);
const run = (l: Lesson, folder = '01-x', body = '') => checkLesson({ lang: 'en', folder, lesson: l, body }, ctx);
const rules = (l: Lesson, level: 'error' | 'warning' = 'error', folder?: string, body?: string) =>
  run(l, folder, body)
    .filter((i) => i.level === level)
    .map((i) => i.rule);

describe('lesson checks', () => {
  it('a good lesson has no errors and no warnings', () => {
    expect(run(lesson())).toEqual([]);
  });

  it('a lesson names what it teaches: its end page says "You can now: …" from those skills', () => {
    expect(rules(lesson({ teaches: [] }))).toEqual(['teaches']);
    // A draft lists it as a reminder (forStatus), like every other error.
    expect(forStatus(run(lesson({ teaches: [], status: 'draft' })), 'draft').map((i) => `${i.level} ${i.rule}`)).toEqual([
      'warning teaches',
    ]);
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
    ['tab: link to a screen the site does not have', lesson({}, { text: 'Open [this](tab:nope).' }), 'link'],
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
    ['a step to read without picture or video', lesson({}, { kind: 'read', image: undefined }), 'step-media'],
    ['a long sentence', lesson({}, { text: `${'word '.repeat(25)}end.` }), 'readability'],
    ['a long step', lesson({}, { text: 'Short one. '.repeat(45) }), 'readability'],
    [
      'a picture from another lesson folder',
      lesson({}, { image: { src: 'media/en/other/1.webp', alt: 'x', marked: ['Photos'] } }),
      'media-folder',
    ],
    [
      'a drawing on a step to read that marks nothing',
      lesson({}, { kind: 'read', image: { src: 'media/shared/plain.svg', alt: 'x' } }),
      'mark',
    ],
    [
      'a long step to read',
      lesson({}, { kind: 'read', text: 'Short one. '.repeat(40), tip: 'A tip of five words.', warning: 'Short one. '.repeat(8) }),
      'kind',
    ],
  ])('hint only: %s', (_, l, rule) => {
    expect(rules(l, 'warning')).toContain(rule);
    expect(rules(l, 'error')).toEqual([]);
  });

  it('a step drawing shows where to look: a ring, arrow or number, a tick or a cross', () => {
    const drawn = (src: string) => rules(lesson({}, { kind: 'read', image: { src, alt: 'x' } }), 'warning');
    expect(drawn('media/shared/marked.svg')).toEqual([]);
    // Nothing to press (an idea, a thing done away from the screen): the drawing says so itself.
    expect(drawn('media/shared/idea.svg')).toEqual([]);
    expect(hasMark('<svg><path fill="#218358"/></svg>')).toBe(true);
    expect(hasMark('<svg><path fill="#ce2c31"/></svg>')).toBe(true);
    expect(hasMark('<svg><g data-mark="none"/></svg>'), 'only the drawing as a whole can say it').toBe(false);
    // Screenshots are not read here: the capture tool refuses one without a mark.
    expect(drawn('media/en/01-x/1.webp')).toEqual([]);
  });

  it('step kinds: a do step shows where to act, a spot step marks its signs, a step to read stays short', () => {
    const found = (step: Record<string, unknown>) => run(lesson({}, step)).map((i) => `${i.level} ${i.rule} ${i.where}`);
    const picture = (src: string) => ({ image: { src, alt: 'x', marked: ['Photos'] } });
    // do: a picture or clip whose drawing marks the spot; a screenshot is marked by the capture tool.
    expect(found({ kind: 'do', ...picture('media/shared/marked.svg') })).toEqual([]);
    expect(found({ kind: 'do', ...picture('media/en/01-x/1.webp') })).toEqual([]);
    expect(found({ kind: 'do', image: undefined })).toEqual(['error kind step 1']);
    // A screenshot of the step's own example, taken on this page: the example is where to act.
    const got = { example: { got: { from: 'A shop', text: 'Buy' } } };
    expect(found({ kind: 'do', image: undefined, away: 'none', ...got })).toEqual([]);
    expect(found({ kind: 'do', image: undefined, ...got })).toEqual(['error kind step 1']);
    expect(found({ kind: 'do', ...picture('media/shared/plain.svg') })).toEqual(['error kind step 1 › image']);
    // "Nothing to press" is a drawing for a step to read, not for one that asks to act.
    expect(found({ kind: 'do', ...picture('media/shared/idea.svg') })).toEqual(['error kind step 1 › image']);
    expect(run(lesson({}, { kind: 'do', ...picture('media/shared/idea.svg') }))[0]?.message).toContain(
      'data-mark="none" is for steps to read',
    );
    // spot: the example's signs are marked.
    expect(found({ kind: 'spot', ...picture('media/shared/marked.svg') })).toEqual([]);
    expect(found({ kind: 'spot', image: undefined })).toEqual(['error kind step 1']);
    expect(found({ kind: 'spot', ...picture('media/shared/idea.svg') })).toEqual(['error kind step 1 › image']);
    // read: an idea needs no mark; without any picture it is a hint, as before.
    expect(found({ kind: 'read', ...picture('media/shared/idea.svg') })).toEqual([]);
    expect(found({ kind: 'read', image: undefined })).toEqual(['warning step-media step 1']);
    // Text, tip and warning count together on a step to read. (102 words are over the pattern's 40 too.)
    expect(found({ kind: 'read', text: 'Short one. '.repeat(51) })).toEqual([
      'warning readability step 1',
      'warning kind step 1',
      'warning pattern step 1',
    ]);
    expect(found({ kind: 'do', text: 'Short one. '.repeat(51) })).toEqual(['warning readability step 1', 'warning pattern step 1']);
  });

  it('text budget: the letters a step shows in sight (text and warning, not the folded tip), a hint until meta.textBudgetStrict', () => {
    const budget = (meta: Record<string, string>) => ({ ...ctx, textBudget: () => textBudgetOf(meta) });
    const found = (step: Record<string, unknown>, meta: Record<string, string>) =>
      checkLesson({ lang: 'en', folder: '01-x', lesson: lesson({}, step), body: '' }, budget(meta))
        .filter((i) => i.rule === 'text-budget')
        .map((i) => `${i.level} ${i.where}`);
    const forty = 'Abcde fghij klmno pqrst uvwxy zabcd efghi jklmn.'; // 40 letters
    expect(found({ text: forty }, { textBudget: '40' })).toEqual([]);
    expect(found({ text: `${forty} A` }, { textBudget: '40' })).toEqual(['warning step 1']);
    // The warning stays in sight, so it counts; the tip waits folded under "Help", so it does not.
    expect(found({ text: forty, warning: 'Careful.' }, { textBudget: '40' })).toEqual(['warning step 1']);
    expect(found({ text: forty, tip: 'A long tip that does not count at all.' }, { textBudget: '40' })).toEqual([]);
    expect(found({ text: `${forty} A` }, { textBudget: '40', textBudgetStrict: 'true' })).toEqual(['error step 1']);
    expect(found({ text: `${forty} A` }, { textBudget: '40', textBudgetStrict: 'false' })).toEqual(['warning step 1']);
    // Every device version of a step is a step of its own, with its own budget (review 2026-12-20, finding 11).
    const versions = lesson({ platforms: ['android', 'iphone'] }, { text: forty, only: ['android'] });
    versions.steps.splice(1, 0, { ...versions.steps[0]!, text: `${forty} A`, only: ['iphone'] });
    const strict = budget({ textBudget: '40', textBudgetStrict: 'true' });
    expect(
      checkLesson({ lang: 'en', folder: '01-x', lesson: versions, body: '' }, strict)
        .filter((i) => i.rule === 'text-budget')
        .map((i) => `${i.level} ${i.where}`),
    ).toEqual(['error step 2']);
    // No budget (or not a whole number): not checked.
    expect(found({ text: forty.repeat(20) }, {})).toEqual([]);
    expect(found({ text: forty.repeat(20) }, { textBudget: 'many' })).toEqual([]);
    expect(textBudgetOf({ textBudget: '240' })).toEqual({ letters: 240, strict: false });
    expect(textBudgetOf({ textBudget: '0' })).toBeUndefined();
    const words = Object.fromEntries(Object.keys(META_WORDS).map((k) => [k, 'x, y']));
    const meta = { ...words, quotes: '“”', letters: 'abcdefghijklmnopqrstuvwxyz' };
    expect(localeMetaProblems({ ...meta, textBudget: '220', textBudgetStrict: 'false' })).toEqual([]);
    expect(localeMetaProblems({ ...meta, textBudget: '2.5', textBudgetStrict: 'yes' }).map((p) => p.split(' ')[0])).toEqual([
      'meta.textBudget',
      'meta.textBudgetStrict',
    ]);
    // Every language of the site sets one: the Clarity loop trims to it (docs/LESSONS.md#less-to-read).
    for (const [lang, strings] of Object.entries(localeFiles))
      expect(textBudgetOf(strings.meta as Record<string, unknown>), lang).toBeDefined();
  });

  it('recipes: the steps follow the shape of the lesson (hints only)', () => {
    const steps = (kinds: string) =>
      kinds
        .split(' ')
        .map((kind, i) => ({ title: `Step ${i + 1}`, kind, text: 'Press **Next**.', image: { src: 'media/shared/marked.svg', alt: 'x' } }));
    const explain = { image: 'media/shared/a.svg', alt: 'x', lines: ['One.', 'Two.'] };
    const hints = (recipe: string | undefined, kinds: string, patch: Record<string, unknown> = {}) =>
      run(lesson({ recipe, steps: steps(kinds), ...patch }))
        .filter((i) => i.rule === 'recipe' || (i.rule === 'kind' && i.where === 'lesson'))
        .map((i) => `${i.level} ${i.rule}: ${i.message}`);
    // Each recipe with a fitting lesson: nothing to say.
    expect(hints('how-to', 'read do do do')).toEqual([]);
    expect(hints('stay-safe', 'read spot spot do')).toEqual([]);
    expect(hints('understand', 'read read read do', { explain })).toEqual([]);
    expect(hints('understand', 'read read read', { explain })).toEqual([]);
    expect(hints('app-tour', 'do do do do')).toEqual([]);
    // The lesson pattern, See (read), Do and Your own (do): two do steps are enough for any recipe.
    expect(hints('how-to', 'read do do')).toEqual([]);
    expect(hints('how-to', 'read read do do')).toEqual([]);
    expect(hints('app-tour', 'read do do')).toEqual([]);
    // Off the shape: hints, never errors.
    expect(hints('how-to', 'read read read read do do do')).toEqual([
      'warning recipe: recipe: how-to: most steps of a how-to are do steps: 3 of 7 here (is it recipe understand or stay-safe?)',
    ]);
    expect(hints('how-to', 'do do do do do do do do do')[0]).toContain('9 do steps: a how-to of more than 8 is two tasks');
    // Steps per device (only:) count as a learner walks them: nine in the file, five on each device.
    const perDevice = steps('do do do do do do do do do').map((s, i) => (i < 8 ? { ...s, only: [i % 2 ? 'iphone' : 'android'] } : s));
    expect(hints('how-to', '', { steps: perDevice, platforms: ['android', 'iphone'] })).toEqual([]);
    // The device with the most steps decides: nine on an iPhone are too many, whatever Android has.
    const onePhone = steps('do do do do do do do do do do do do').map((s, i) => ({ ...s, only: [i < 9 ? 'iphone' : 'android'] }));
    expect(hints('how-to', '', { steps: onePhone, platforms: ['android', 'iphone'] })[0]).toContain('9 do steps: a how-to of more than 8');
    expect(hints('stay-safe', 'do spot spot')[0]).toContain('first shows the danger');
    expect(hints('understand', 'read do do', { explain })[0]).toContain('most steps of an understand lesson are read steps: 1 of 3');
    expect(hints('understand', 'read read read')[0]).toContain('add explain:');
    // No do step at all: a hint, except for an idea-only lesson.
    expect(hints('stay-safe', 'read spot spot')).toEqual([
      'warning kind: no do step: nothing for the learner to try on their phone, computer or paper. Add one (they act on the advice once), or, for an idea only, set recipe: understand',
    ]);
    // No recipe: a hint asking for one.
    expect(hints(undefined, 'do do do')).toEqual([
      'warning recipe: no recipe: set recipe: how-to, stay-safe, understand or app-tour, the shape it follows (docs/LESSONS.md#recipes)',
    ]);
    expect(() => lesson({ recipe: 'tutorial' })).toThrow(/recipe: one of how-to, stay-safe, understand, app-tour/);
  });

  it('a step in another app with no Try it before it: no hint, the lesson pattern does it for real after See', () => {
    const away = { title: 'Step 1', kind: 'do', text: 'Press **Copy**.', away: true };
    for (const recipe of ['how-to', 'stay-safe', 'app-tour']) {
      const l = lesson({ recipe, steps: [away, ...lesson().steps.slice(1)] });
      const said = checkLesson({ lang: 'en', folder: '01-x', lesson: l, body: '' }, ctx).filter((i) => /look-alike/.test(i.message));
      expect(said, recipe).toEqual([]);
    }
  });

  it('rejects whitespace-only lesson and step words, including a supplied field label', () => {
    expect(() => lesson({ title: '   ' })).toThrow();
    for (const key of ['title', 'text', 'field', 'fieldText']) expect(() => lesson({}, { [key]: ' \t ' })).toThrow();
  });

  it('checks titled and reference links with the same normalized step number as the renderer', () => {
    const body = '[a](lesson:02-y/01 "Practice") [b][ref]\n\n[ref]: lesson:02-y/02 "More"';
    const issues = checkLesson({ lang: 'en', folder: '01-x', lesson: lesson(), body }, { ...ctx, lessonSteps: () => 1 });
    expect(issues.filter((i) => i.rule === 'link').map((i) => i.message)).toEqual([
      'lesson:02-y/02: lesson "02-y" has steps 1 to 1, so there is no step 2',
    ]);
  });

  it('accepts web, mail, phone, lesson:, lesson:<id>/<step>, page:, tab: and placeholder links', () => {
    const text =
      '[a](https://x.org) [b](mailto:a@b.c) [c](tel:+1) [d](lesson:02-y) [e](lesson:02-y/3) [f](page:privacy) [g]({{site.url}}/x) [h](#top) [i](tab:progress)';
    // The web address and the tab: link send the learner out on this very step: its lesson: links are
    // rule link-mid-task's business (tested on its own), not the link syntax's.
    expect(rules(lesson({}, { text })).filter((r) => r !== 'link-mid-task')).toEqual([]);
  });

  it("lesson:<id>/<n>: an error past the lesson's last step, as the player numbers them (every step of the file)", () => {
    const counted = { ...ctx, lessonSteps: (_: string, id: string) => (id === '02-y' ? 4 : undefined) };
    const linked = (n: number) =>
      checkLesson({ lang: 'en', folder: '01-x', lesson: lesson({}, { tip: `See [it](lesson:02-y/${n}).` }), body: '' }, counted).filter(
        (i) => i.rule === 'link',
      );
    expect(linked(1)).toEqual([]);
    expect(linked(4)).toEqual([]);
    expect(linked(5).map((i) => i.message)).toEqual(['lesson:02-y/5: lesson "02-y" has steps 1 to 4, so there is no step 5']);
    expect(linked(0)).toHaveLength(1);
    // Steps not known (a context without lessonSteps): only the lesson's id is checked.
    expect(
      checkLesson({ lang: 'en', folder: '01-x', lesson: lesson({}, { tip: 'See [it](lesson:02-y/9).' }), body: '' }, ctx).filter(
        (i) => i.rule === 'link',
      ),
    ).toEqual([]);
  });

  it('checks steps against the published fallback, including feature switches and cover-only lessons', () => {
    const target = { lang: 'en', id: '02-y', lesson: lesson({ needs: 'emailCodeLogin' }) };
    const links = (enabled: boolean, local: Lesson) => {
      const versions = [target, { lang: 'es', id: target.id, lesson: local }];
      const routes = lessonLinks(versions, { defaultLocale: 'en', features: { emailCodeLogin: enabled, progressSync: true } });
      return linkProblems('[Cover](lesson:02-y) [Step](lesson:02-y/1)', 'es', { ...ctx, ...routes });
    };
    expect(links(false, lesson({ status: 'review' }))).toEqual([expect.stringContaining('only its cover')]);
    expect(links(true, lesson({ status: 'review' }))).toEqual([]);
    expect(links(true, lesson({ draft: true }))).toEqual([expect.stringContaining('only its cover')]);
  });

  it.each(['paste', 'type'])('requires a field for a %s exercise and its other device version', (interaction) => {
    const errors = (l: Lesson) => run(l).filter((i) => i.rule === 'field' && i.level === 'error');
    expect(errors(lesson({}, { interaction }))).toHaveLength(1);
    expect(errors(lesson({}, { interaction, field: 'Here' }))).toEqual([]);
    const task = lesson().steps[0];
    const split = lesson({
      platforms: ['iphone', 'windows'],
      steps: [
        { ...task, only: ['iphone'] },
        { ...task, only: ['windows'], field: 'Here' },
      ],
    });
    expect(errors(split).map((i) => i.where)).toEqual(['step 1']);
  });

  it('fieldText: without field: is an error; with it, fine', () => {
    const field = (step: Record<string, unknown>) =>
      checkLesson({ lang: 'en', folder: '01-x', lesson: lesson({}, step), body: '' }, ctx).filter((i) => i.rule === 'field');
    expect(field({ field: 'Fix the word here', fieldText: 'I sent you teh photo.' })).toEqual([]);
    const without = field({ fieldText: 'I sent you teh photo.' });
    expect(without).toHaveLength(1);
    expect(without[0]!.level).toBe('error');
  });

  it('phone: names another lesson, on a lesson for computers only', () => {
    const phone = (patch: Record<string, unknown>) =>
      checkLesson({ lang: 'en', folder: '01-x', lesson: lesson(patch), body: '' }, ctx)
        .filter((i) => i.rule === 'phone' || (i.rule === 'link' && i.where === 'lesson › phone'))
        .map((i) => i.rule);
    expect(phone({ platforms: ['windows', 'mac'], phone: '02-y' })).toEqual([]);
    expect(phone({ platforms: ['windows', 'mac'], phone: '09-none' })).toEqual(['link']);
    expect(phone({ platforms: ['windows', 'android'], phone: '02-y' })).toEqual(['phone']);
    expect(phone({ phone: '02-y' })).toEqual(['phone']);
  });

  it('a video with captions, poster and files is fine', () => {
    const video = {
      mp4: 'media/en/01-x/clip.mp4',
      captions: 'media/en/01-x/clip.vtt',
      poster: 'media/en/01-x/poster.webp',
      marked: ['Photos'],
    };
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
    // A fork that deleted the source language whole (no content/fr/): nothing left to compare, no error.
    const versions = [
      { lang: 'en', lesson: en },
      { lang: 'es', lesson: es },
    ];
    const translation = (languages: string[]) =>
      checkAcrossLanguages(versions, 'en', () => '', languages).filter((i) => i.rule === 'translation');
    expect(translation(['en', 'es'])).toEqual([]);
    expect(translation(['en', 'es', 'fr']).map((i) => i.level)).toEqual(['error']);
  });

  it('across languages: the same steps, kinds and media file names as the reference language', () => {
    const step = (n: number, more: Record<string, unknown> = {}) => ({
      title: `Step ${n}`,
      kind: 'do',
      text: 'Press **Next**.',
      image: { src: `media/en/01-x/${n}.webp`, alt: 'x' },
      ...more,
    });
    const es = (steps: Record<string, unknown>[], patch: Record<string, unknown> = {}) =>
      lesson({ steps: JSON.parse(JSON.stringify(steps).replaceAll('/en/', '/es/')), ...patch });
    const en = lesson({ steps: [step(1), step(2, { tip: 'A tip.' }), step(3, { kind: 'read' })] });
    const found = (other: Lesson, reference = 'en') =>
      checkAcrossLanguages(
        [
          { lang: 'en', lesson: en },
          { lang: 'es', lesson: other },
        ],
        reference,
      ).filter((i) => i.rule === 'structure');

    // Only the language folder differs: fine.
    expect(found(es([step(1), step(2, { tip: 'Un consejo.' }), step(3, { kind: 'read' })]))).toEqual([]);
    // A step less, another file name, another kind: errors, reported on the translation.
    expect(found(es([step(1), step(2, { tip: 'x' })]))).toMatchObject([{ level: 'error', where: 'es' }]);
    expect(found(es([step(1), step(2, { tip: 'x' }), step(4, { kind: 'read' })]))[0]?.message).toContain('step 3 has picture 4.webp');
    expect(found(es([step(1), step(2, { tip: 'x' }), step(3)]))[0]?.message).toContain('step 3 has kind: do, but en has kind: read');
    // A real screenshot in one language and a placeholder in the other keep the same file name.
    const shot = { src: 'third-party/es/01-x/1.webp', alt: 'x', credit: 'X is a trademark of Y.' };
    expect(found(es([step(1, { image: shot }), step(2, { tip: 'x' }), step(3, { kind: 'read' })]))).toEqual([]);
    // A dropped tip is a hint, a warning in one language only an error; a version whose steps are not written yet is not compared.
    expect(found(es([step(1), step(2), step(3, { kind: 'read' })]))).toMatchObject([{ level: 'warning' }]);
    expect(found(es([step(1, { warning: 'x' }), step(2, { tip: 'x' }), step(3, { kind: 'read' })]))).toMatchObject([{ level: 'error' }]);
    expect(found(es([step(1)], { draft: true }))).toEqual([]);
    // The reference is the default language when it has the lesson.
    expect(found(es([step(1)]), 'es')[0]?.where).toBe('en');
    expect(stepShape(lessonSchema.parse(en).steps[0]!)).toEqual({
      kind: 'do',
      media: 'picture 1.webp',
      notes: 'no tip or warning',
      explain: 'no explanation',
      devices: 'no only:',
      marks: 'no away:, open:, comeBack: or control:',
    });
  });

  it('across languages: the same level, AI stage, skills and devices; the same only: on each step', () => {
    const tags = { level: 'advanced', 'ai-stage': 'ask', teaches: ['ai-photo'], uses: ['ask-ai'], platforms: ['android', 'iphone'] };
    const step = (n: number, more: Record<string, unknown> = {}) => ({
      title: `Step ${n}`,
      kind: 'do',
      text: 'Press **Next**.',
      image: { src: `media/en/01-x/${n}.webp`, alt: 'x' },
      ...more,
    });
    const steps = [step(1), step(2, { only: ['android'] }), step(3, { only: ['iphone'] })];
    const en = lesson({ ...tags, steps });
    const found = (patch: Record<string, unknown>) =>
      checkAcrossLanguages(
        [
          { lang: 'en', lesson: en },
          { lang: 'es', lesson: lesson({ ...tags, steps, ...patch }) },
        ],
        'en',
      )
        .filter((i) => i.rule === 'structure')
        .map((i) => `${i.level} ${i.where}: ${i.message}`);
    expect(found({})).toEqual([]);
    expect(found({ level: 'confident' })[0]).toContain('error es: level: confident, but en has advanced');
    expect(found({ 'ai-stage': undefined })[0]).toContain('ai-stage: none, but en has ask');
    expect(found({ teaches: ['ai-photo', 'ai-explain'] })[0]).toContain('teaches: [ai-photo, ai-explain], but en has [ai-photo]');
    expect(found({ uses: [] })[0]).toContain('uses: [], but en has [ask-ai]');
    expect(found({ platforms: ['android', 'iphone', 'mac'] })[0]).toContain('platforms: [android, iphone, mac]');
    // A draft has no final steps yet, but its place in the curriculum is compared all the same.
    expect(found({ draft: true, steps: [], uses: [] })).toHaveLength(1);
    expect(found({ steps: [step(1), step(2, { only: ['iphone'] }), step(3, { only: ['iphone'] })] })[0]).toContain(
      'step 2 has only: [iphone], but en has only: [android]',
    );
  });

  it('a step for some devices only shows its own picture; look-alike steps of one device are fine', () => {
    const picture = (src: string) => ({ image: { src, alt: 'x' } });
    const devices = (...steps: Record<string, unknown>[]) =>
      lesson({
        platforms: ['android', 'iphone'],
        steps: steps.map((s, i) => ({
          title: `Step ${i + 1}`,
          kind: 'do',
          text: 'Press **Next**.',
          ...picture('media/en/01-x/1.webp'),
          ...s,
        })),
      });
    const found = (l: Lesson) => run(l).filter((i) => i.rule === 'devices' || i.rule === 'step-media');
    const own = (n: number) => picture(`media/shared/${['a', 'marked', 'idea'][n]}.svg`);
    // Fine: each device's step has its own picture, and iPhone has two steps of its own that look alike.
    expect(found(devices({}, { only: ['android'], ...own(0) }, { only: ['iphone'], ...own(1) }, { only: ['iphone'], ...own(1) }))).toEqual(
      [],
    );
    // No picture: an error (the step is there because the screen differs), not the general hint.
    const bare = found(devices({}, { only: ['android'], image: undefined }, { only: ['iphone'], ...own(1) }));
    expect(bare.map((i) => `${i.level} ${i.where}`)).toEqual(['error step 2']);
    expect(bare[0]?.message).toContain('a step for android only needs a picture or clip of its own');
    // The same picture for two devices: a hint.
    const twins = found(devices({}, { only: ['android'], ...own(0) }, { only: ['iphone'], ...own(0) }));
    expect(twins.map((i) => `${i.level} ${i.where}`)).toEqual(['warning step 3']);
    expect(twins[0]?.message).toContain('same picture as step 2');
    // only: with every device of the lesson says nothing: a hint to leave it out.
    const all = found(
      devices({ only: ['android', 'iphone'], ...own(2) }, { only: ['android'], ...own(0) }, { only: ['iphone'], ...own(1) }),
    );
    expect(all.map((i) => `${i.level} ${i.where}`)).toEqual(['warning step 1']);
    expect(all[0]?.message).toContain('leave the line out');
    // A draft or review lesson gets reminders only.
    expect(forStatus(bare, 'draft').every((i) => i.level === 'warning')).toBe(true);
  });

  it('example:, compare: and a picture: one per step, but a step with only: keeps its example next to its own picture (lesson 25)', () => {
    const chat = { example: { got: { from: 'Anna', text: 'The new address is 12 Lime Street.' } } };
    const screen = (src: string) => ({ image: { src, alt: 'x' } });
    const two = (a: Record<string, unknown>, b: Record<string, unknown>) =>
      lesson({
        platforms: ['android', 'windows'],
        steps: [a, b].map((s, i) => ({ title: `Copy ${i + 1}`, kind: 'read', text: 'Copy the message.', ...s })),
      });
    const found = (l: Lesson) => run(l).filter((i) => i.rule === 'example');
    // Each device's way to copy, its screen drawn, the message to copy on the page.
    const split = two(
      { only: ['android'], ...chat, ...screen('media/shared/a.svg') },
      { only: ['windows'], ...chat, ...screen('media/shared/marked.svg') },
    );
    expect(found(split)).toEqual([]);
    // For every device: one of them.
    const both = found(lesson({}, { ...chat, ...screen('media/shared/a.svg') }));
    expect(both.map((i) => `${i.level} ${i.where}`)).toEqual(['error step 1']);
    // compare: stays alone, with only: too.
    const compare = {
      compare: [
        { text: 'A', why: 'B', good: true },
        { text: 'C', why: 'D', good: false },
      ],
    };
    const crowded = two(
      { only: ['android'], ...compare, ...screen('media/shared/a.svg') },
      { only: ['windows'], ...chat, ...screen('media/shared/marked.svg') },
    );
    expect(found(crowded).map((i) => `${i.level} ${i.where}`)).toEqual(['error step 1']);
  });

  it('a step that teaches the tabs, Back or the address bar comes once per device, covering every device', () => {
    const own = (n: number) => ({ image: { src: `media/shared/${['a', 'marked', 'idea'][n]}.svg`, alt: 'x' } });
    const step = (s: Record<string, unknown>) => ({ title: 'Step', kind: 'do', text: 'Press **Next**.', ...own(1), ...s });
    const lessonWith = (platforms: string[] | undefined, ...steps: Record<string, unknown>[]) =>
      lesson({ ...(platforms ? { platforms } : {}), steps: [step({}), ...steps.map(step)] });
    const found = (l: Lesson) =>
      run(l)
        .filter((i) => i.rule === 'devices')
        .map((i) => `${i.level} ${i.where}: ${i.message}`);
    // One step for every device: an error, with or without platforms:.
    expect(found(lessonWith(undefined, { control: 'back' }))[0]).toMatch(
      /^error step 2: teaches the way back \(control: back\).*list the devices in platforms:/,
    );
    expect(found(lessonWith(['android', 'iphone'], { comeBack: true }))[0]).toMatch(/^error step 2: teaches the tabs \(control: tabs\)/);
    // Once per device, side by side, every device: fine.
    expect(
      found(
        lessonWith(
          ['android', 'iphone', 'windows'],
          { comeBack: true, only: ['android'], ...own(0) },
          { comeBack: true, only: ['iphone'], ...own(1) },
          { comeBack: true, only: ['windows'], ...own(2) },
        ),
      ),
    ).toEqual([]);
    // A device left out: an error that names it.
    const short = found(
      lessonWith(
        ['android', 'iphone', 'windows'],
        { control: 'address-bar', only: ['android'], ...own(0) },
        { control: 'address-bar', only: ['iphone'] },
      ),
    );
    expect(short).toEqual([expect.stringMatching(/^error step 2: teaches the address bar .* on android, iphone, but not on windows/)]);
    // The schema knows the controls.
    expect(() => lessonWith(undefined, { control: 'menu' })).toThrow(/control/);
  });

  it('numbers on a picture run 1, 2, 3 with none left out', () => {
    const found = (src: string, text: string) =>
      run(lesson({}, { text, image: { src, alt: 'x' } }))
        .filter((i) => i.rule === 'numbers')
        .map((i) => `${i.level}: ${i.message}`);
    expect(found('media/shared/badges.svg', 'Press **A** (1), then **B** (2).')).toEqual([]);
    expect(found('media/shared/gap.svg', 'Press **A** (1), then **B** (3).')).toEqual([
      expect.stringMatching(/^error: public\/media\/shared\/gap.svg numbers its marks 1, 3: no \(2\)/),
    ]);
  });

  it("browsers: a step's version for Chrome, Firefox and Edge on an iPhone is checked as that browser reads it (review 2026-12-20)", () => {
    const badges = { src: 'media/shared/badges.svg', alt: 'x' };
    const version = { text: 'Press the square (1), then the tab (2).', image: badges };
    const found = (s: Record<string, unknown>) =>
      run(lesson({ platforms: ['android', 'iphone'] }, { only: ['iphone'], text: 'Press **A** (1), then **B** (2).', image: badges, ...s }))
        .filter((i) => i.rule === 'numbers' || (i.rule === 'devices' && i.message.includes('browsers:')))
        .map((i) => `${i.level} ${i.where}`);
    expect(found({ browsers: { iphoneOther: version } })).toEqual([]);
    // Its own words point at numbers of its own picture.
    expect(found({ browsers: { iphoneOther: { ...version, text: 'Press the square (1), then the tab (3).' } } })).toEqual([
      'error step 1 › browsers › iphoneOther › image',
      'error step 1 › browsers › iphoneOther',
    ]);
    // Only on a step for that browser's device.
    expect(found({ only: undefined, browsers: { iphoneOther: version } })).toEqual(['error step 1']);
    expect(found({ browsers: { androidSamsung: version } })).toEqual(['error step 1']);
    // Only the browsers the site tells apart (src/lib/open-link.ts › BROWSER_WAYS), with text, image and tip only.
    expect(() => lesson({}, { browsers: { firefox: version } })).toThrow();
    expect(() => lesson({}, { browsers: { iphoneOther: { ...version, warning: 'x' } } })).toThrow();
    expect(
      stepShape(lesson({ platforms: ['android', 'iphone'] }, { only: ['iphone'], browsers: { iphoneOther: version } }).steps[0]!).marks,
    ).toBe('browsers: iphoneOther');
  });

  it('open: the Try it step and a step to read never tell the learner to type into the address bar (review clear-r2, lessons 5 and 22)', () => {
    const words = () =>
      openWordsOf({ meta: { addressWords: 'address bar', typeWords: 'type, press' }, open: { button: 'Open {address}' } });
    const practice = practiceSchema.parse({
      try: {
        step: 1,
        screen: 'browser',
        words: { pages: [{ id: 'home', title: 'Home' }] },
        tasks: [{ do: 'tap', target: 'address', ask: 'Press the address bar.', feedback: { right: 'Yes.', again: 'No.', hint: 'There.' } }],
        done: { text: 'Now do it for real.' },
      },
    });
    const found = (
      first: Record<string, unknown>,
      second: Record<string, unknown> = { kind: 'read', text: 'The bar shows the address.' },
    ) =>
      checkLesson(
        {
          lang: 'en',
          folder: '01-x',
          lesson: lesson({
            steps: [
              { title: 'A', kind: 'do', text: 'x', ...first },
              { title: 'B', image: { src: 'media/shared/marked.svg', alt: 'x' }, ...second },
            ],
          }),
          body: '',
          practice,
        },
        { ...ctx, openWords: words },
      )
        .filter((i) => i.rule === 'open')
        .map((i) => `${i.level} ${i.where}`);
    const key = { open: 'https://chatgpt.com', text: 'First type **chatgpt.com** in the address bar. Then press **Open chatgpt.com**.' };
    expect(found(key)).toEqual(['error step 1']);
    expect(found({ ...key, text: 'First finish the practice. Then press **Open chatgpt.com**.' })).toEqual([]);
    expect(found({ text: 'Try it: press the address bar, type, open a recipe.' })).toEqual(['error step 1']);
    expect(found({ text: 'Try it right away.' }, { kind: 'read', text: 'In the address bar you type what you look for.' })).toEqual([
      'error step 2',
    ]);
    expect(found({ text: 'Try it right away.' }, { kind: 'read', text: 'What you look for goes in the address bar.' })).toEqual([]);
  });

  it('a lesson with a Try it screen: look first, practise, then do it for real', () => {
    const steps = (kinds: string) =>
      kinds
        .split(' ')
        .map((kind, i) => ({ title: `Step ${i + 1}`, kind, text: 'Press **Next**.', image: { src: 'media/shared/marked.svg', alt: 'x' } }));
    const practice = (step: number) =>
      practiceSchema.parse({
        try: {
          step,
          screen: 'browser',
          words: { pages: [{ id: 'home', title: 'Home' }] },
          tasks: [
            { do: 'tap', target: 'address', ask: 'Press the address bar.', feedback: { right: 'Yes.', again: 'No.', hint: 'There.' } },
          ],
          done: { text: 'Now do it for real.' },
        },
      });
    const found = (kinds: string, at: number, recipe = 'how-to') =>
      checkLesson({ lang: 'en', folder: '01-x', lesson: lesson({ steps: steps(kinds), recipe }), body: '', practice: practice(at) }, ctx)
        .filter((i) => i.rule === 'recipe')
        .map((i) => `${i.level} ${i.where}`);
    // Look (read, spot), practise, real: fine.
    expect(found('read spot read do do', 4)).toEqual([]);
    expect(found('do do do', 1)).toEqual([]);
    // The task done for real before the practice: an error on each such step.
    expect(found('do read do do', 3)).toEqual(['error step 1']);
    expect(found('do do read do do', 4)).toEqual(['error step 1', 'error step 2']);
    // No "do it for real" after the practice: a hint.
    expect(found('read read do', 3)).toEqual(['warning lesson']);
    // Decision 009: one task per lesson (how-to, understand, none named) keeps the rule; in an app
    // tour or a stay-safe lesson each step to do is a task of its own, and the Try it practises the
    // step it sits on: steps to do before it are other tasks.
    expect(found('do do do do do do', 6, 'app-tour')).toEqual([]);
    expect(found('read spot do do do', 4, 'stay-safe')).toEqual([]);
    expect(found('read do read do', 4, 'understand').filter((w) => w.startsWith('error'))).toEqual(['error step 2']);
    const unnamed = checkLesson(
      { lang: 'en', folder: '01-x', lesson: lesson({ steps: steps('do read do do'), recipe: undefined }), body: '', practice: practice(3) },
      ctx,
    ).filter((i) => i.level === 'error' && i.rule === 'recipe');
    expect(unnamed.map((i) => i.where)).toEqual(['step 1']);
    expect(unnamed[0]!.message).toMatch(
      /in a how-to the learner would do the task for real before practising it.*recipe: app-tour or stay-safe/,
    );
    // Steps for some devices only (only:): counted along each device's own steps, as the learner walks them.
    const devices = (kinds: [string, string[] | undefined][], at: number) =>
      checkLesson(
        {
          lang: 'en',
          folder: '01-x',
          lesson: lesson({
            platforms: ['android', 'iphone'],
            steps: kinds.map(([kind, only], i) => ({
              ...steps(kind)[0]!,
              title: `Step ${i + 1}`,
              only,
              image: { src: `media/shared/marked-${i}.svg`, alt: 'x' },
            })),
          }),
          body: '',
          practice: practice(at),
        },
        ctx,
      )
        .filter((i) => i.rule === 'recipe' && i.level === 'error')
        .map((i) => i.where);
    // The Try it on the iPhone's version of step 2: Android's own step to do is not on the iPhone's walk.
    expect(
      devices(
        [
          ['read', undefined],
          ['do', ['android']],
          ['do', ['iphone']],
          ['do', undefined],
        ],
        3,
      ),
    ).toEqual([]);
    // A step to do for every device before it still counts.
    expect(
      devices(
        [
          ['do', undefined],
          ['do', ['android']],
          ['do', ['iphone']],
          ['do', undefined],
        ],
        3,
      ),
    ).toEqual(['step 1']);
    // Try it first (decision 008): the practice is step 1, the steps to read come after it, then the real task.
    const first = (kinds: string, at: number | undefined, practiceFirst = true) =>
      checkLesson(
        {
          lang: 'en',
          folder: '01-x',
          lesson: lesson({ steps: steps(kinds), practiceFirst }),
          body: '',
          practice: at ? practice(at) : undefined,
        },
        ctx,
      )
        .filter((i) => i.rule === 'recipe' || i.rule === 'practice')
        .map((i) => `${i.level} ${i.rule} ${i.where}`);
    expect(first('do read spot read do', 1)).toEqual([]);
    expect(first('read spot read do do', 4)).toEqual(['error practice lesson']);
    expect(first('read do do do', undefined)).toEqual(['error practice lesson']);
  });

  it('position words: where a control of the browser is, in a step for every device, is a hint', () => {
    const words = positionWordsOf({ positionWords: 'at the top, top left', controlWords: 'address bar, tab*, **back**' })!;
    expect(words).toEqual({ where: ['at the top', 'top left'], controls: ['address bar', 'tab*', '**back**'] });
    expect(positionWordsOf({ positionWords: 'at the top' })).toBeUndefined();
    expect(placedControls('Press the address bar at the top. Then type.', words)).toEqual(['Press the address bar at the top.']);
    expect(placedControls('Press **Back**, the arrow at the top left.', words)).toHaveLength(1);
    expect(placedControls('Open the tabs at the top.', words)).toHaveLength(1);
    // "back" only as the screen word; a place without a control; a control without a place.
    expect(placedControls('At the top: the keys to go on or back.', words)).toEqual([]);
    expect(placedControls('The menu is at the top left.', words)).toEqual([]);
    expect(placedControls('Press the address bar in the picture.', words)).toEqual([]);
    const withWords: CheckContext = { ...ctx, positionWords: () => words };
    const hints = (l: Lesson) =>
      checkLesson({ lang: 'en', folder: '01-x', lesson: l, body: '' }, withWords)
        .filter((i) => i.rule === 'position')
        .map((i) => `${i.level} ${i.where}`);
    expect(hints(lesson({}, { text: 'Press the address bar at the top.' }))).toEqual(['warning step 1 › text']);
    expect(hints(lesson({ short: ['Press the address bar at the top.', 'Type.', 'Go.'] }))).toEqual(['warning short version, line 1']);
    // A step for one device may say where; so may a lesson for computers only.
    expect(
      hints(
        lesson({
          platforms: ['android', 'iphone'],
          steps: [
            {
              title: 'A',
              kind: 'do',
              text: 'Press the address bar at the top.',
              only: ['android'],
              image: { src: 'media/shared/a.svg', alt: 'x' },
            },
            { title: 'B', kind: 'do', text: 'Press it.', only: ['iphone'], image: { src: 'media/shared/marked.svg', alt: 'x' } },
          ],
        }),
      ),
    ).toEqual([]);
    expect(hints(lesson({ platforms: ['windows', 'mac'] }, { text: 'Press the address bar at the top.' }))).toEqual([]);
  });

  it('link-mid-task: once the learner was sent out, another lesson is named in words, not linked (outside review of round 5: lessons 2, 12)', () => {
    const found = (l: Lesson) =>
      run(l)
        .filter((i) => i.rule === 'link-mid-task')
        .map((i) => i.where);
    const tip = { tip: 'No email address yet? [Make one first](lesson:02-y).' };
    // Before anything sends the learner out, a link is fine; after it, an error, up to the last step.
    expect(found(lesson({}, tip))).toEqual([]);
    const out = lesson({}, { away: true });
    out.steps[1] = { ...out.steps[1]!, ...tip };
    expect(found(out)).toEqual(['step 2 › tip']);
    out.steps[1] = { ...out.steps[1]!, tip: 'The lesson “Create an email address” makes one.' };
    expect(found(out)).toEqual([]);
    out.steps.at(-1)!.tip = 'Next: [the scams lesson](lesson:04-scams).';
    expect(found(out), 'the last step: nothing to come back to').toEqual([]);
    // Its own steps are this lesson's tab anyway.
    out.steps[1] = { ...out.steps[1]!, tip: 'Again: [step 1](lesson:01-x/1).' };
    expect(found(out)).toEqual([]);
  });

  it('one-warning: outside the Stay-safe lessons a learner meets at most one warning (owner 2026-12-21: simple first)', () => {
    const found = (l: Lesson) =>
      run(l)
        .filter((i) => i.rule === 'one-warning')
        .map((i) => `${i.level} ${i.where}`);
    const warned = (patch: Record<string, unknown> = {}, ...on: number[]) => {
      const base = lesson(patch);
      return lessonSchema.parse({
        ...base,
        steps: base.steps.map((s, i) => (on.includes(i + 1) ? { ...s, warning: 'Never tell anyone the code.' } : s)),
      });
    };
    expect(found(warned({}, 2))).toEqual([]);
    // Two warnings: the second one is named.
    expect(found(warned({}, 2, 4))).toEqual(['error step 4']);
    // The Stay-safe lessons teach dangers: their track or their recipe lets them warn more.
    expect(found(warned({ group: 'safe' }, 2, 3, 4))).toEqual([]);
    expect(found(warned({ recipe: 'stay-safe' }, 2, 3))).toEqual([]);
    // Counted per device: one warning on the Android step and one on the iPhone step is one each.
    const devices = lessonSchema.parse({
      ...lesson({ platforms: ['android', 'iphone'] }),
      steps: [
        ...lesson().steps.slice(0, 2),
        { ...lesson().steps[2]!, only: ['android'], warning: 'Careful.' },
        { ...lesson().steps[2]!, only: ['iphone'], warning: 'Careful.', image: { src: 'media/shared/a.svg', alt: 'x' } },
        lesson().steps[3]!,
      ],
    });
    expect(found(devices)).toEqual([]);
    expect(
      found(lessonSchema.parse({ ...devices, steps: devices.steps.map((s, i) => (i === 0 ? { ...s, warning: 'Also.' } : s)) })),
    ).toEqual(['error step 3']);
  });

  it("first-visit: a window's other keys follow after + (Google's phone window hides Reject all behind Read more)", () => {
    const words = hintWordsOf({ cookieWindows: 'gemini.google.com = Reject all + Read more' });
    expect(words.cookies).toEqual([{ host: 'gemini.google.com', key: 'Reject all', more: ['Read more'] }]);
    const step = {
      open: 'https://gemini.google.com',
      text: 'Press **Open gemini.google.com**. A window about cookies? Press **Reject all**. Not there? First press **Read more**.',
    };
    const issues = checkLesson({ lang: 'en', folder: '01-x', lesson: lesson({}, step), body: '' }, { ...ctx, hintWords: () => words });
    // The key it asks for is still the first; the others are no control of the picture (rule mark-on).
    expect(issues.filter((i) => i.rule === 'first-visit' || i.rule === 'mark-on')).toEqual([]);
  });

  it('plain: a phrase beginners misread (meta.hardWords) is a hint with its plainer words', () => {
    const words = hintWordsOf({ hardWords: 'by default = unless you change it, above all' });
    expect(words.hard).toEqual([{ word: 'by default', plain: 'unless you change it' }, { word: 'above all' }]);
    expect(hardWordsIn('By default, it keeps your chats.', words.hard)).toEqual([words.hard[0]]);
    // A screen's own words in bold are not ours to change.
    expect(hardWordsIn('Switch off **Share current tab by default**.', words.hard)).toEqual([]);
    expect(hardWordsIn('A defaulting payment.', words.hard)).toEqual([]);
    const hints = checkLesson(
      { lang: 'en', folder: '01-x', lesson: lesson({}, { tip: 'By default, the app keeps it.' }), body: '' },
      { ...ctx, hintWords: () => words },
    ).filter((i) => i.rule === 'plain');
    expect(hints).toMatchObject([{ level: 'warning', where: 'step 1 › tip' }]);
    expect(hints[0]?.message).toMatch(/write "unless you change it"/);
  });

  it('glossary: a word the style guide replaced (meta.avoidWords) is an error with the word to write', () => {
    const words = hintWordsOf({ avoidWords: 'atverk* = atidarykite, tap = press' });
    expect(words.avoid).toEqual([
      { word: 'atverk*', plain: 'atidarykite' },
      { word: 'tap', plain: 'press' },
    ]);
    // A stem catches every ending; another verb that only starts alike does not match ("atversti").
    expect(hardWordsIn('Atverkite programėlę.', words.avoid ?? [])).toEqual([words.avoid?.[0]]);
    expect(hardWordsIn('Atverskite knygą.', words.avoid ?? [])).toEqual([]);
    // A negative form starts with "ne", so the language lists it as its own stem.
    const negative = hintWordsOf({ avoidWords: 'atverk* = atidarykite, neatverk* = neatidarykite' }).avoid ?? [];
    expect(hardWordsIn('Nežinomo failo neatverkite.', negative)).toEqual([negative[1]]);
    // A screen's own label in bold stays as the screen shows it.
    expect(hardWordsIn('Press **Tap to pay**.', words.avoid ?? [])).toEqual([]);
    const errors = checkLesson(
      { lang: 'en', folder: '01-x', lesson: lesson({}, { tip: 'Tap the box once.' }), body: '' },
      { ...ctx, hintWords: () => words },
    ).filter((i) => i.rule === 'glossary');
    expect(errors).toMatchObject([{ level: 'error', where: 'step 1 › tip' }]);
    expect(errors[0]?.message).toMatch(/write "press"/);
  });

  it('away: none, a step done on paper or by hand; a drawing that shows no screen asks for it', () => {
    const paper = { image: { src: 'media/shared/paper.svg', alt: 'A sheet of paper' } };
    const comeBack = (l: Lesson) =>
      run(l)
        .filter((i) => i.rule === 'come-back')
        .map((i) => `${i.level} ${i.where}`);
    expect(comeBack(lesson({}, paper))).toEqual(['error step 1 › image']);
    expect(comeBack(lesson({}, { ...paper, away: 'none' }))).toEqual([]);
    // It goes nowhere: not on a step to read, not with an Open key or a web address.
    expect(comeBack(lesson({}, { ...paper, kind: 'read', away: 'none' }))).toEqual(['error step 1']);
    expect(comeBack(lesson({}, { ...paper, away: 'none', text: 'Write down **gmail.com**.' }))).toContain('error step 1');
    expect(() => lesson({}, { away: 'paper' })).toThrow();
  });

  it('away: none after an Open key that leaves the learner in the site (there:) is an error', () => {
    const shot = { src: 'media/shared/marked.svg', alt: 'The site' };
    const open = {
      title: 'Open the site',
      kind: 'do',
      text: 'Open it.',
      open: { url: 'https://mail.google.com', name: 'Gmail' },
      there: 'There, press **Compose**.',
      image: shot,
    };
    const after = { title: 'Send it', kind: 'do', text: 'Press **Send**.', image: shot, away: 'none' };
    const read = { title: 'Why', kind: 'read', text: 'A photo.' };
    const steps = (...s: Record<string, unknown>[]) => [read, ...s, { ...after, away: undefined }, { ...after, away: undefined }];
    const comeBack = (s: Record<string, unknown>[]) =>
      run(lesson({ steps: s, platforms: ['android', 'windows', 'mac'] }))
        .filter((i) => i.rule === 'come-back')
        .map((i) => `${i.level} ${i.where}`);
    expect(comeBack(steps(open, after))).toEqual(['error step 3']);
    // Not without there: (lesson 103 closes the site and comes back), nor on other devices.
    expect(comeBack(steps({ ...open, there: undefined }, after))).toEqual([]);
    // The nearest Open key decides: a later one without there: may bring the learner back here.
    expect(comeBack(steps(open, { ...open, there: undefined }, after))).toEqual([]);
    expect(comeBack(steps({ ...open, only: ['windows'] }, { ...after, only: ['android'] }))).toEqual([]);
    expect(comeBack(steps({ ...open, only: ['windows'] }, { ...after, only: ['windows', 'mac'] }))).toEqual(['error step 3']);
    // Nor on paper.
    expect(comeBack(steps(open, { ...after, image: { src: 'media/shared/paper.svg', alt: 'A sheet of paper' } }))).toEqual([]);
  });

  it('raw HTML in a lesson is an error (the site would show it as text)', () => {
    expect(rules(lesson({}, { text: 'Press <a href="https://scam.example">Bank</a>.' }))).toContain('html');
    expect(rules(lesson({}, { tip: '<meta http-equiv="refresh" content="0;url=/x">' }))).toContain('html');
    expect(rules(lesson(), 'error', '01-x', 'Hello <!-- hidden -->')).toContain('html');
    expect(rules(lesson({}, { text: 'Type `<b>` and 3 < 4 > 2.' }))).not.toContain('html');
    expect(rawHtml('a <br> b')).toBe('<br>');
    // Shapes a browser takes for a tag and a pattern for text: after a code span that is none, no space, left open.
    for (const typed of [
      "\\`<kbd>\\` <a/class='button'/href='//evil.example'>Press here</a/x>",
      "a <meta/http-equiv='refresh'/content='6;url=//evil.example'>",
      'one ` tick\n\n<b>x</b> and ` another',
      'a <i b',
      '    <b>x</b>',
      '[a <b>x</b>](https://a.example)',
    ])
      expect(rawHtml(typed), typed).toBeTruthy();
    for (const typed of ['1 < 2', 'a <3', '`<a href=x>` here', 'a > b', '\\<b>']) expect(rawHtml(typed), typed).toBeUndefined();
  });

  it('outside links: https, mailto and tel only; hosts are listed for reviewers', () => {
    expect(rules(lesson({}, { text: 'Go to [the bank](http://bank.example).' }))).toContain('link');
    expect(rules(lesson({}, { text: 'Go to www.bank.example now.' }))).toContain('link');
    expect(rules(lesson({}, { text: 'Go to http://bank.example now.' }))).toContain('link');
    expect(rules(lesson({}, { text: '[x](javascript:alert(1))' }))).toContain('link');
    expect(rules(lesson({}, { text: '[a](https://a.example/x) [m](mailto:a@b.example) [t](tel:+3706)' }))).toEqual([]);
    expect(externalHosts('[a](https://A.example/x) https://b.example/y [m](mailto:x@c.example)')).toEqual(['a.example', 'b.example']);
  });

  it('a link is found in every shape the page makes one of', () => {
    for (const typed of [
      '**https://evil.example/a**',
      '_https://evil.example/a_',
      '<https://evil.example/a>',
      '[more [here] now](https://evil.example/a)',
      '[this one](<https://evil.example/a b>)',
      '[this one][r]\n\n[r]: https://evil.example/a',
      '    https://evil.example/a',
      '![x](https://evil.example/a.png)',
      '[x](//evil.example/a "site:new-tab")',
      '[x]( https://evil.example/a )',
      '(https://evil.example/a)',
    ])
      expect(externalHosts(typed), typed).toEqual(['evil.example']);
    // Not one: code, an address in the learner's own words, an email address (text with a Copy key).
    for (const typed of ['`https://evil.example/a`', 'evil.example', 'x@evil.example']) expect(linkTargets(typed), typed).toEqual([]);
    expect(rules(lesson({}, { text: '[x](//evil.example "site:new-tab")' }))).toContain('link');
    expect(rules(lesson({}, { text: '[x](</\t/evil.example>)' }))).toContain('link');
    expect(rules(lesson({}, { text: '[x](https://bank.example@evil.example)' }))).toContain('link');
    expect(rules(lesson({}, { text: '[x](https://a.example:8080)' }))).toContain('link');
  });

  it('a link never names one site and opens another', () => {
    const link = (words: string, url: string) => rules(lesson({}, { text: `Go to [${words}](${url}) now.` }));
    expect(link('chatgpt.com', 'https://evil.example')).toContain('link');
    expect(link('**Open Gmail.com**', 'https://gmail.com.evil.example')).toContain('link');
    expect(link('https://chatgpt.com/new', 'https://evil.example')).toContain('link');
    expect(link('wikipedia.org', 'https://en.wikipedia.org/wiki/Soup')).not.toContain('link');
    expect(link('chatgpt.com', 'https://www.chatgpt.com/')).not.toContain('link');
    expect(link('the police', 'https://evil.example')).not.toContain('link'); // a name is for the reviewer: the list of outside sites
  });

  it('"Explain it simply": a shared wordless drawing, its description and 2 to 4 lines', () => {
    const explain = {
      image: 'media/shared/a.svg',
      alt: 'A helper at a counter.',
      lines: ['It is like a helper.', 'The helper can be wrong.'],
    };
    // Fine on the lesson and on a step.
    expect(run(lesson({ explain }, { explain }))).toEqual([]);
    // The schema refuses what cannot be shown: no description, too few or too many lines, a picture of one language.
    for (const bad of [
      { ...explain, alt: '' },
      { ...explain, alt: undefined },
      { ...explain, lines: ['One line.'] },
      { ...explain, lines: ['1.', '2.', '3.', '4.', '5.'] },
      { ...explain, lines: undefined },
      { ...explain, image: 'media/en/01-x/1.webp' },
      { ...explain, image: 'media/shared/a.png' },
      { ...explain, image: '/media/shared/a.svg' },
    ]) {
      expect(() => lesson({ explain: bad }), JSON.stringify(bad)).toThrow();
      expect(() => lesson({}, { explain: bad }), JSON.stringify(bad)).toThrow();
    }
    // The checks: the file exists, no TODO, links resolve, long sentences and long alt texts get a hint.
    const missing = { ...explain, image: 'media/shared/nope.svg' };
    expect(rules(lesson({ explain: missing }))).toEqual(['media-missing']);
    expect(rules(lesson({}, { explain: missing }))).toEqual(['media-missing']);
    expect(run(lesson({}, { explain: missing }))[0]?.where).toBe('step 1 › explanation › drawing');
    expect(rules(lesson({ explain: { ...explain, lines: ['TODO write this.', 'Two.'] } }))).toEqual(['todo']);
    expect(rules(lesson({ explain: { ...explain, alt: 'TODO' } }))).toEqual(['todo']);
    expect(rules(lesson({ explain: { ...explain, lines: ['See [this](lesson:09-nope).', 'Two.'] } }))).toEqual(['link']);
    expect(rules(lesson({ explain: { ...explain, lines: [`${'word '.repeat(25)}end.`, 'Two.'] } }), 'warning')).toEqual(['readability']);
    expect(rules(lesson({ explain: { ...explain, alt: 'x'.repeat(201) } }), 'warning')).toEqual(['alt']);
  });

  it('across languages: "Explain it simply" is kept, with the same drawing', () => {
    const explain = { image: 'media/shared/a.svg', alt: 'A helper.', lines: ['One.', 'Two.'] };
    const other = { image: 'media/shared/b.svg', alt: 'Un ayudante.', lines: ['Uno.', 'Dos.', 'Tres.'] };
    const found = (en: Lesson, es: Lesson) =>
      checkAcrossLanguages(
        [
          { lang: 'en', lesson: en },
          { lang: 'es', lesson: es },
        ],
        'en',
      )
        .filter((i) => i.rule === 'structure')
        .map((i) => `${i.level} ${i.where}: ${i.message}`);
    // Translated words and another number of lines are fine; the drawing is the same file.
    expect(found(lesson({ explain }), lesson({ explain: { ...other, image: explain.image } }))).toEqual([]);
    expect(found(lesson({}, { explain }), lesson({}, { explain: { ...other, image: explain.image } }))).toEqual([]);
    // Dropped, added or another drawing: an error on the translation, for the lesson and for a step.
    expect(found(lesson({ explain }), lesson())[0]).toContain('error es: the lesson has no explanation');
    expect(found(lesson(), lesson({ explain }))[0]).toContain('but en has no explanation');
    expect(found(lesson({ explain }), lesson({ explain: other }))[0]).toContain('media/shared/b.svg');
    expect(found(lesson({}, { explain }), lesson())[0]).toContain('error es: step 1 has no explanation');
    expect(found(lesson({}, { explain }), lesson({}, { explain: other }))[0]).toContain(
      'step 1 has the explanation drawing media/shared/b.svg',
    );
    // A lesson with only its short version still has its first page: compared too.
    expect(found(lesson({ explain }), lesson({ draft: true, steps: [] }))[0]).toContain('the lesson has no explanation');
    // A diagram of the kit is the same in every language too: its layout and its parts.
    const flow = { diagram: 'flow', parts: ['you', 'key', 'door-open'], alt: 'A key opens a door.', lines: ['One.', 'Two.'] };
    const translated = { ...flow, alt: 'Una llave abre una puerta.', lines: ['Uno.', 'Dos.'] };
    expect(found(lesson({ explain: flow }), lesson({ explain: translated }))).toEqual([]);
    expect(found(lesson({ explain: flow }), lesson({ explain: { ...translated, parts: ['you', 'key', 'lock'] } }))[0]).toContain(
      'the explanation diagram',
    );
    expect(found(lesson({}, { explain: flow }), lesson({}, { explain }))[0]).toContain(
      'step 1 has the explanation drawing media/shared/a.svg',
    );
  });

  it('"Explain it simply" with a diagram of the kit: the layout reads only its own parts', () => {
    const base = { alt: 'A key opens a door.', lines: ['One.', 'Two.'] };
    const good = [
      { diagram: 'flow', parts: ['you', { show: 'key', look: 'amber' }, { show: 'door-open', mark: 'tick' }] },
      { diagram: 'cycle', parts: ['you', 'message-square', 'helper'] },
      { diagram: 'compare', left: { parts: ['key', 'lock'], mark: 'cross' }, right: [{ show: 'key-round', look: 'amber' }] },
      { diagram: 'before-after', before: ['scroll-text'], after: { parts: ['sticky-note'], mark: 'tick' } },
      {
        diagram: 'what-goes-where',
        rows: [
          { thing: 'newspaper', place: 'helper', mark: 'tick' },
          { thing: 'credit-card', place: 'helper' },
        ],
      },
      { diagram: 'layers', layers: [['lock', 'smartphone'], ['door-closed']] },
    ];
    for (const d of good)
      expect(run(lesson({ explain: { ...base, ...d } }, { explain: { ...base, ...d } })), JSON.stringify(d)).toEqual([]);
    for (const bad of [
      { diagram: 'flow', parts: ['you', 'key'], image: 'media/shared/a.svg' }, // both pictures
      {}, // no picture
      { diagram: 'flow' }, // its parts missing
      { diagram: 'flow', parts: ['you', 'key'], rows: [] }, // a field of another layout
      { image: 'media/shared/a.svg', parts: ['you', 'key'] }, // parts without a diagram
      { diagram: 'cycle', parts: ['you', 'key'] }, // a cycle of two
      { diagram: 'flow', parts: ['you', 'key', 'lock', 'door-open', 'house'] }, // too many
      { diagram: 'flow', parts: ['you', 'dragon'] }, // not in the kit
      { diagram: 'flow', parts: ['you', { show: 'key', look: 'red' }] }, // not a look
      { diagram: 'flow', parts: ['you', { show: 'key', label: 'Key' }] }, // no words in a diagram
      { diagram: 'map', parts: ['you', 'key'] }, // not a layout
    ]) {
      expect(() => lesson({ explain: { ...base, ...bad } }), JSON.stringify(bad)).toThrow();
    }
  });

  it('country facts: no template note left; a site of one country only in a place listed under country:', () => {
    const withTip = (tip: string, country?: Record<string, string>) => lesson({ country }, { tip });
    // {{country}} marks a fact still to write, in any language; the English note of old templates too.
    expect(rules(withTip('{{country}}'))).toEqual(['country']);
    expect(rules(withTip('Denuncia la estafa: {{ country }}.'))).toEqual(['country']);
    expect(rules(withTip('Adapt for your country: say where to report a scam.'))).toEqual(['country']);
    expect(rules(lesson({ summary: 'Spot scams. (adapt this for your country)' }))).toEqual(['country']);
    // While a lesson is a draft it is a reminder, not an error.
    expect(forStatus(run(withTip('{{country}}')), 'draft').map((i) => `${i.level} ${i.rule}`)).toEqual(['warning country']);
    // A link to a national or government site stops a published lesson outside a country place, fine inside one.
    const police = 'Report it on [the police website](https://www.epolicija.lt).';
    expect(rules(withTip(police))).toEqual(['country']);
    expect(rules(withTip(police, { 'step 1 tip': 'where to report a scam' }))).toEqual([]);
    expect(rules(withTip(police, { 'step 1 tip': 'where to report a scam' }), 'warning')).toEqual([]);
    expect(rules(lesson({}, { text: 'Read [the advice](https://www.gov.uk/x).' }))).toEqual(['country']);
    // A place that does not exist is refused by the schema.
    expect(() => withTip('x', { 'step 9 tip': 'x' })).toThrow(/no text there/);
    expect(() => withTip('x', { 'step 1 text': 'x' })).toThrow(/a place/);
    expect(() => lesson({ country: { 'step 1 warning': 'x' } })).toThrow(/no text there/);
    for (const host of [
      'www.epolicija.lt',
      'vdai.lrv.lt',
      'www.ncsc.gov.uk',
      'www.gov.uk',
      'www.usa.gov',
      'service-public.fr',
      'europa.eu',
      'www.aepd.es',
    ])
      expect(isNationalHost(host), host).toBe(true);
    for (const host of ['claude.ai', 'chatgpt.com', 'support.google.com', 'example.org', 'copilot.microsoft.com', 'gemini.google.com'])
      expect(isNationalHost(host), host).toBe(false);
  });

  it('across languages: a translation rewrites the country facts of its source', () => {
    const country = { 'step 1 tip': 'where to report a scam', summary: 'the national office' };
    const countryChecked = ['step 1 tip', 'summary'];
    const en = lesson({ country, summary: 'Report it to the office.' }, { tip: 'Call the police.' });
    const copy = lesson(
      { country, countryChecked, summary: 'Report it to the office.', translatedFrom: { lang: 'en', rev: 'abc1234' } },
      { tip: 'Call the police.' },
    );
    const found = checkAcrossLanguages([
      { lang: 'en', lesson: en },
      { lang: 'es', lesson: copy },
    ]).filter((i) => i.rule === 'country');
    expect(found.map((i) => [i.level, i.where, i.message.split(' is ')[0]])).toEqual([
      ['error', 'es', 'step 1 tip'],
      ['error', 'es', 'summary'],
    ]);
    // Each country place of the source is checked by the translator, by name: a new copy has none.
    const unchecked = lesson(
      { country, summary: 'Denúncialo a la oficina.', translatedFrom: { lang: 'en', rev: 'abc1234' }, countryChecked: ['summary'] },
      { tip: 'Llama al 091.' },
    );
    expect(
      checkAcrossLanguages([
        { lang: 'en', lesson: en },
        { lang: 'es', lesson: unchecked },
      ])
        .filter((i) => i.rule === 'country')
        .map((i) => [i.level, i.where, i.message.split(' holds ')[0]]),
    ).toEqual([['error', 'es', 'step 1 tip']]);
    const adapted = lesson(
      { country, countryChecked, summary: 'Denúncialo a la oficina.', translatedFrom: { lang: 'en', rev: 'abc1234' } },
      { tip: 'Llama al 091.' },
    );
    expect(
      checkAcrossLanguages([
        { lang: 'en', lesson: en },
        { lang: 'es', lesson: adapted },
      ]).filter((i) => i.rule === 'country'),
    ).toEqual([]);
    // Without translatedFrom (written there first) nothing is compared.
    expect(
      checkAcrossLanguages([
        { lang: 'en', lesson: en },
        { lang: 'es', lesson: lesson({ country }, { tip: 'Call the police.' }) },
      ]).filter((i) => i.rule === 'country'),
    ).toEqual([]);
  });

  it('across languages: a hint when one step lost or gained a sentence in one language', () => {
    const say = (n: number, word: string) => Array.from({ length: n }, () => `${word} is here.`).join(' ');
    // Spanish runs about a third longer than English all through the lesson: that is the language, no hint.
    const steps = (lengths: number[], word: string) => ({
      steps: lengths.map((n, i) => ({ title: `Step ${i + 1}`, kind: 'read', text: say(n, word) })),
      recipe: 'understand',
    });
    const en = lesson(steps([12, 12, 12, 12], 'Word'));
    const drift = (es: Lesson) =>
      checkAcrossLanguages(
        [
          { lang: 'en', lesson: en },
          { lang: 'es', lesson: es },
        ],
        'en',
      ).filter((i) => i.rule === 'drift');
    expect(drift(lesson(steps([12, 12, 12, 12], 'Palabra')))).toEqual([]);
    // Step 3 lost half its sentences in Spanish.
    expect(drift(lesson(steps([12, 12, 6, 12], 'Palabra'))).map((i) => [i.level, i.where, i.message.split(' than')[0]])).toEqual([
      ['warning', 'es', 'step 3 is 50% shorter'],
    ]);
    // A country fact differs on purpose: its tip is left out.
    const es = steps([12, 12, 12, 12], 'Palabra');
    es.steps[1] = { ...es.steps[1], tip: say(8, 'Policía') } as (typeof es.steps)[number];
    expect(drift(lesson({ ...es, country: { 'step 2 tip': 'who to call' } }))).toEqual([]);
    expect(drift(lesson(es)).map((i) => i.message.split(' than')[0])).toEqual(['step 2 is 67% longer']);
  });

  it('a translation does not publish the pictures of its source language (new-locale copies them)', () => {
    const copies = new Set(['media/es/01-x/1.webp|media/en/01-x/1.webp']);
    const es: CheckContext = { ...ctx, exists: () => true, sameFile: (a, b) => copies.has(`${a}|${b}`) };
    const step = { image: { src: 'media/es/01-x/1.webp', alt: 'The Photos app' } };
    const found = (patch: Record<string, unknown>) =>
      checkLesson({ lang: 'es', folder: '01-x', lesson: lesson(patch, step), body: '' }, es).filter((i) => i.rule === 'media-copy');
    expect(found({ translatedFrom: { lang: 'en', rev: 'abc1234' } }).map((i) => [i.level, i.where, i.message.split(':')[0]])).toEqual([
      ['error', 'step 1 › image', 'public/media/es/01-x/1.webp is the en file byte for byte (public/media/en/01-x/1.webp)'],
    ]);
    // Captured again in Spanish, or written in Spanish first: nothing to compare.
    copies.clear();
    expect(found({ translatedFrom: { lang: 'en', rev: 'abc1234' } })).toEqual([]);
    expect(found({})).toEqual([]);
  });

  it('unverified: a hint either way; the steps go live only where the site allows it (allowUnverified)', () => {
    const marked = lesson({ unverified: 'the sign-up words come from a help page' });
    const found = (c: CheckContext) =>
      checkLesson({ lang: 'en', folder: '01-x', lesson: marked, body: '' }, c).filter((i) => i.rule === 'unverified');
    // Never an error: the build shows such a lesson short where it may not go live (shownAs), so a new site builds.
    expect(found(ctx).map((i) => [i.level, i.message.split('. ').at(-1)])).toEqual([
      [
        'warning',
        "Until then this site shows only its short version; set allowUnverified: in site.config.yaml to this site's url (or true) to publish its steps with a note",
      ],
    ]);
    expect(found({ ...ctx, allowUnverified: true }).map((i) => i.level)).toEqual(['warning']);
    expect(checkLesson({ lang: 'en', folder: '01-x', lesson: lesson(), body: '' }, ctx).filter((i) => i.rule === 'unverified')).toEqual([]);
  });

  it('allowUnverified as an address counts only on that site: a config copied to another address does not allow', () => {
    expect(unverifiedAllowed(true, 'https://pasos.example')).toBe(true);
    expect(unverifiedAllowed(false, 'https://pasos.example')).toBe(false);
    expect(unverifiedAllowed(undefined, 'https://pasos.example')).toBe(false);
    expect(unverifiedAllowed('https://pasos.example', 'https://pasos.example')).toBe(true);
    expect(unverifiedAllowed('https://Pasos.example/', 'https://pasos.example')).toBe(true);
    expect(allowUnverifiedProblem('https://pasos.example', 'https://pasos.example')).toBeUndefined();
    expect(allowUnverifiedProblem(true, 'https://pasos.example')).toBeUndefined();
    // The upstream config, its url changed by hand.
    expect(unverifiedAllowed('https://upstream.example', 'https://pasos.example')).toBe(false);
    expect(allowUnverifiedProblem('https://upstream.example', 'https://pasos.example')).toMatch(
      /^allowUnverified names https:\/\/upstream\.example, but this site's url is https:\/\/pasos\.example: a config copied/,
    );
    // Upstream ships its choice as its own address (a pinned copy: a fork's own config differs).
    const upstream = parseConfig(readFileSync('tests/fixtures/config/upstream.site.config.yaml', 'utf8'));
    expect(upstream.allowUnverified).toBe(upstream.url);
    // This repository's config (upstream's or a fork's): an address there is its own.
    const mine = parseConfig(readFileSync('site.config.yaml', 'utf8'));
    expect(allowUnverifiedProblem(mine.allowUnverified, mine.url)).toBeUndefined();
  });

  it('a drawing tells apart the controls a step names: by their word or a number the text points to', () => {
    const plain = '<svg><circle r="9" stroke="#FFC53D"/></svg>';
    const numbered = '<svg><circle r="9" stroke="#FFC53D"/><text x="1">1</text><text x="2">2</text></svg>';
    expect(unlabeledControls('Press **+**, then choose **Add photos**.', plain)).toEqual(['+', 'Add photos']);
    expect(unlabeledControls('Press **+** (1), then choose **Add photos** (2).', numbered)).toEqual([]);
    // The number may follow a name in brackets; a word the drawing shows is its own label.
    expect(unlabeledControls('Paspauskite **Nustatymai** (**Settings**) (1).', numbered)).toEqual([]);
    expect(unlabeledControls('Type **chatgpt.com**, press **Enter**.', '<svg><text>chatgpt.com</text></svg>')).toEqual([]);
    // Words to type are no control.
    expect(unlabeledControls('Write **What is this plant?** and press **Send**.', plain)).toEqual(['Send']);
    // A cookie window's key is no control of the drawing (meta.cookieWindows).
    expect(unlabeledControls('A cookie window? Press **Reject all**. Then press **Paste**.', plain, ['Reject all'])).toEqual(['Paste']);
    // Any capitals, as rule first-visit reads the same key (review clear-r2: one rule passed **Reject All**, the other failed it).
    expect(unlabeledControls('A cookie window? Press **Reject All**. Then press **Paste**.', plain, ['Reject all'])).toEqual(['Paste']);
    expect(sameKey('Reject All', 'reject all')).toBe(true);
    expect(sameKey('Reject all', 'Accept all')).toBe(false);
    const hint = (text: string, src: string) =>
      checkLesson({ lang: 'en', folder: '01-x', lesson: lesson({}, { text, image: { src, alt: 'A screen' } }), body: '' }, ctx).filter(
        (i) => i.rule === 'label',
      );
    expect(hint('Press **+**, then choose **Add photos**.', 'media/shared/marked.svg').map((i) => [i.level, i.where])).toEqual([
      ['error', 'step 1 › image'],
    ]);
    // One name: the ring shows it. A screenshot shows the real words.
    expect(hint('Press **Send**.', 'media/shared/marked.svg')).toEqual([]);
    expect(hint('Press **+**, then choose **Add photos**.', 'media/en/01-x/1.webp')).toEqual([]);
  });

  it('label: a published lesson whose drawing numbers none of the controls it names is an error, a draft gets a reminder', () => {
    const label = (text: string, src: string) =>
      run(lesson({}, { kind: 'do', text, image: { src, alt: 'A screen' } })).filter((i) => i.rule === 'label');
    const unnumbered = label('Press **Settings**, then **Data controls**.', 'media/shared/marked.svg');
    expect(unnumbered.map((i) => [i.level, i.where])).toEqual([['error', 'step 1 › image']]);
    expect(unnumbered[0]?.message).toContain('**Settings**, **Data controls**');
    expect(forStatus(unnumbered, 'published').map((i) => i.level)).toEqual(['error']);
    expect(forStatus(unnumbered, 'draft').map((i) => i.level)).toEqual(['warning']);
    // The drawing shows <text>1</text> and the text points to it: nothing to say.
    expect(label('Press **Settings** (1), then **Data controls** (2).', 'media/shared/numbered.svg')).toEqual([]);
    expect(label('Press **Settings** (1), then **Data controls**.', 'media/shared/numbered.svg')).toEqual([]);
    // Numbers in the text the drawing does not show are no label.
    const elsewhere = label('Press **Settings** (3), then **Data controls** (4).', 'media/shared/numbered.svg');
    expect(elsewhere.map((i) => i.level)).toEqual(['error']);
  });

  it('quotation marks: the ones of the language (meta.quotes), opened and closed', () => {
    expect(quoteProblem('Ask: “Is this a scam?”', '“”')).toBeUndefined();
    expect(quoteProblem('Paklauskite: „Ar tai sukčiai?“', '„“')).toBeUndefined();
    expect(quoteProblem('Ask: "Is this a scam?"', '“”')).toBe('a straight quote ": write “…”');
    expect(quoteProblem('Paklauskite: “Ar tai sukčiai?”', '„“')).toBe('the quotation mark ”: write „…“');
    expect(quoteProblem('Ask: “Is this a scam?', '“”')).toBe('a “ that is never closed: write “…”');
    expect(quoteProblem('Ask: Is this a scam?” “', '“”')).toBe('a ” that closes nothing: write “…”');
    expect(quoteProblem('«Bonjour»', '«»')).toBeUndefined();
    expect(quoteProblem('Säg ”hej”', '””')).toBeUndefined();
    // Code and link targets are not text: their straight quotes stay.
    expect(quoteProblem('Type `say "hi"`, see [the page](https://x.org "Title").', '“”')).toBeUndefined();
    const withQuotes: CheckContext = { ...ctx, quotes: (lang) => (lang === 'en' ? '“”' : undefined) };
    const found = (step: Record<string, unknown>) =>
      checkLesson({ lang: 'en', folder: '01-x', lesson: lesson({}, step), body: '' }, withQuotes).filter((i) => i.rule === 'quotes');
    expect(found({ tip: 'Say "shorter".' }).map((i) => [i.level, i.where])).toEqual([['error', 'step 1 › tip']]);
    expect(found({ tip: 'Say “shorter”.' })).toEqual([]);
    // A language without meta.quotes is not checked.
    expect(
      checkLesson({ lang: 'xx', folder: '01-x', lesson: lesson({}, { tip: 'Say "x".' }), body: '' }, withQuotes).filter(
        (i) => i.rule === 'quotes',
      ),
    ).toEqual([]);
  });

  it('meta.quotes and meta.letters: two marks, an alphabet of small letters; never empty', () => {
    const words = Object.fromEntries(Object.keys(META_WORDS).map((k) => [k, 'x, y']));
    expect(localeMetaProblems({ ...words, quotes: '“”', letters: 'abcdefghijklmnopqrstuvwxyz' })).toEqual([]);
    expect(localeMetaProblems({ ...words, quotes: '„“', letters: 'aąbcčdeęėfghiįyjklmnoprsštuųūvzž' })).toEqual([]);
    expect(localeMetaProblems({ ...words, quotes: '«»', letters: 'абвгд' })).toEqual([]);
    for (const meta of [{}, { quotes: '', letters: '' }, { quotes: '"', letters: 'ab c' }, { quotes: 'ab', letters: 'aA' }]) {
      expect(
        localeMetaProblems({ ...words, ...meta }).map((p) => p.split(' ')[0]),
        JSON.stringify(meta),
      ).toEqual(['meta.quotes', 'meta.letters']);
    }
    expect(localeMetaProblems({ ...words, quotes: '“”', letters: 'abca' })).toHaveLength(1);
    // Every language of the site has its own.
    for (const [lang, strings] of Object.entries(localeFiles))
      expect(localeMetaProblems(strings.meta as Record<string, unknown>), lang).toEqual([]);
  });

  it("meta word lists: never empty, and in a new language never the template's words (a de copy of en)", () => {
    const en = localeFiles.en!.meta as Record<string, string>;
    const lists = Object.keys(META_WORDS).map((k) => `meta.${k}`);
    const marks = { quotes: '„“', letters: 'abcdefghijklmnopqrstuvwxyzäöüß' };
    const copy = { lang: 'de', template: 'en', templateMeta: en };
    // new-locale leaves them empty: every list is an error until the translator writes it.
    const blank = Object.fromEntries(Object.keys(META_WORDS).map((k) => [k, '']));
    expect(localeMetaProblems({ ...marks, ...blank }, copy).map((p) => p.split(' ')[0])).toEqual(lists);
    expect(localeMetaProblems({ ...marks, ...blank }, copy)[0]).toMatch(
      /^meta\.positionWords is empty: write your language's words for where/,
    );
    // Copied from English (what new-locale did before): each list is English, never German.
    const copied = localeMetaProblems({ ...en, ...marks }, copy);
    expect(copied.map((p) => p.split(' ')[0])).toEqual(lists);
    expect(copied[0]).toMatch(/^meta\.positionWords is the en words \("at the top, /);
    // The same words in another order or case are still the template's.
    expect(localeMetaProblems({ ...en, ...marks, goWords: 'Visit, open, go to' }, copy).join()).toMatch(/meta\.goWords is the en words/);
    const german = {
      ...marks,
      positionWords: 'oben, unten, links, rechts, oben links, oben rechts, unten links, unten rechts',
      controlWords: 'adressleiste, tab*, **zurück**',
      addressWords: 'adressleiste, webadresse, internetadresse',
      typeWords: 'geben sie, gib, tipp*, drück*, schreib*',
      appWords: 'sms, textnachricht*, benachrichtigung*',
      goWords: 'öffn*, geh* zu, besuch*',
      sameWords: 'sms',
    };
    expect(localeMetaProblems(german, copy)).toEqual([]);
    // One English word left in a German list (a list cut down from the English one): an error, in any
    // case. A word German shares on purpose (sms) is named in meta.sameWords; a German stem that
    // looks English ("tab*") is another entry than the English word ("tab").
    const leftover = (more: Record<string, string>) => localeMetaProblems({ ...german, ...more }, copy);
    expect(leftover({ typeWords: 'geben sie, gib, tipp*, drück*, press' })).toEqual([
      expect.stringMatching(/^meta\.typeWords has en words \("press"\): write de's own words/),
    ]);
    expect(leftover({ typeWords: 'geben sie, Tipp*, Press' })).toEqual([
      expect.stringMatching(/^meta\.typeWords has en words \("press"\)/),
    ]);
    expect(leftover({ sameWords: '' })).toEqual([expect.stringMatching(/^meta\.appWords has en words \("sms"\).*meta\.sameWords/)]);
    // A list of one word: an error in any language, the template's too.
    expect(leftover({ goWords: 'öffn*' })).toEqual([expect.stringMatching(/^meta\.goWords has one word \("öffn\*"\)/)]);
    expect(localeMetaProblems({ ...en, goWords: 'open' }).map((p) => p.split(' ')[0])).toEqual(['meta.goWords']);
    // The template itself is not compared with itself; English beside English (en-GB) may share words.
    expect(localeMetaProblems(en)).toEqual([]);
    expect(localeMetaProblems(en, { lang: 'en-GB', template: 'en', templateMeta: en })).toEqual([]);

    // Why: with English words the rule open says nothing about a German tip that sends the learner
    // to type an address into the lesson's own tab; with German words it does.
    const tip = 'Geben Sie example.org in die Adresszeile ein.';
    const issues = (meta: Record<string, string>) =>
      checkLesson(
        { lang: 'de', folder: '01-x', lesson: lesson({}, { tip }), body: '' },
        { ...ctx, openWords: () => openWordsOf({ meta, open: { button: '{address} öffnen' } }) },
      ).filter((i) => i.rule === 'open');
    expect(issues({ ...en, ...marks })).toEqual([]);
    expect(issues(german).map((i) => [i.level, i.where])).toEqual([['error', 'step 1 › tip']]);
  });

  it('a short version gives a screen word copied from another language its own word in brackets (meta.letters)', () => {
    const theirs = new Set(['Settings', 'Data controls', 'chatgpt.com', '+', 'Shorter.']);
    expect(bareForeignNames('Išjunkite: **Settings**, **Data controls**.', theirs, 'ąčęėįšųūž')).toEqual(['Settings', 'Data controls']);
    expect(bareForeignNames('Išjunkite: nustatymai (**Settings**), **Data controls** (duomenys).', theirs, 'ąčęėįšųūž')).toEqual([]);
    // Addresses, symbols and words to type are not screen words; a word with the language's letters is its own.
    expect(bareForeignNames('Atidarykite **chatgpt.com**, paspauskite **+**, parašykite **Shorter.**', theirs, 'ąčęėįšųūž')).toEqual([]);
    expect(bareForeignNames('Paspauskite **Nustatymų**.', new Set(['Nustatymų']), 'ąčęėįšųūž')).toEqual([]);
    const en = lesson({ short: ['Switch off **Settings**, **Data controls**.', 'B.', 'C.'] });
    const lt = lesson({ short: ['Išjunkite **Settings**, **Data controls**.', 'B.', 'C.'] });
    const versions = [
      { lang: 'en', lesson: en },
      { lang: 'lt', lesson: lt },
    ];
    const hints = (letters: (lang: string) => string) =>
      checkAcrossLanguages(versions, 'lt', letters).filter((i) => i.message.startsWith('short version'));
    const alphabet = { en: 'abcdefghijklmnopqrstuvwxyz', lt: 'aąbcčdeęėfghiįyjklmnoprsštuųūvzž' };
    expect(hints((l) => alphabet[l as 'en' | 'lt']).map((i) => [i.level, i.where, i.message.split(':')[0]])).toEqual([
      ['warning', 'lt', 'short version, line 1'],
    ]);
    // English (a to z only) is never asked for brackets, nor a language whose letters are not set.
    expect(hints(() => '')).toEqual([]);
  });

  it("the learner's own words come first, another language's screen word in brackets after them", () => {
    const theirs = new Set(['Saved memories', 'Delete', 'More', 'Help improve Claude', '⋮', 'chatgpt.com']);
    const own = 'ąčęėįšųūž';
    expect(foreignFirst('Išjunkite **Saved memories** (išsaugoti prisiminimai).', theirs, own)).toEqual([
      { name: 'Saved memories', gloss: 'išsaugoti prisiminimai' },
    ]);
    // Several on one line, the right pairs (a symbol in bold before them does not swallow the next).
    expect(foreignFirst('Paspauskite tris taškus (**⋮**) (1), tada **Delete** (ištrinti) (2).', theirs, own).map((f) => f.name)).toEqual([
      'Delete',
    ]);
    // The right order, a number, an alternative name in bold, an address, a word of this language: fine.
    for (const line of [
      'Išjunkite išsaugotus prisiminimus (**Saved memories**).',
      'Paspauskite **More** (1).',
      'Raskite **Help improve Claude** (kai kuriuose ekranuose **Help improve our AI models**).',
      'Atidarykite **chatgpt.com** (svetainė).',
      'Paspauskite **Ištrinti** (ištrinti).',
    ])
      expect(foreignFirst(line, theirs, own), line).toEqual([]);
    // As a rule of a published translation: an error, in every language with letters of its own.
    const en = lesson({}, { text: 'Switch off **Saved memories**.' });
    const lt = lesson({}, { text: 'Išjunkite **Saved memories** (išsaugoti prisiminimai).' });
    const found = checkAcrossLanguages(
      [
        { lang: 'en', lesson: en },
        { lang: 'lt', lesson: lt },
      ],
      'lt',
      (l) => (l === 'lt' ? 'aąbcčdeęėfghiįyjklmnoprsštuųūvzž' : 'abcdefghijklmnopqrstuvwxyz'),
    ).filter((i) => i.message.includes('screen word first'));
    expect(found.map((i) => [i.level, i.where, i.message.split(':')[0]])).toEqual([['error', 'lt', 'step 1']]);
  });

  it('text helpers', () => {
    expect(linkTargets('a [x](lesson:01-a) b [y](<https://x.org> "t")')).toEqual(['lesson:01-a', 'https://x.org']);
    expect(sentences('One two. Three four!\n\nFive')).toEqual(['One two.', 'Three four!', 'Five']);
    expect(sentences('{{#if features.x}}It is on.{{else}}It is off on {{site.name}}.{{/if}}')).toEqual(['It is on.', 'It is off on X.']);
    expect(wordCount('Press **Next** – then wait.')).toBe(4);
  });
});

/**
 * Rule `pattern` (PATTERN, docs/LESSONS.md#see-do-your-own-test): See it done, Do the same, Your own
 * case, a short Test. Hints while the lessons are rewritten in batches; meta.patternStrict makes them errors.
 */
describe('rule pattern: See, Do, Your own, Test', () => {
  const pattern = (l: Lesson, practice?: LessonInput['practice'], strict?: boolean) =>
    checkLessonOf({ lang: 'en', folder: l.id, lesson: l, body: '', practice }, { ...ctx, patternStrict: () => strict ?? false })
      .filter((i) => i.rule === 'pattern')
      .map((i) => `${i.level} ${i.where}: ${i.message.replace(/ \(docs\/LESSONS\.md#see-do-your-own-test\)$/, '')}`);
  const read = (file: string) => (existsSync(file) ? readFileSync(file, 'utf8') : undefined);
  /** A lesson and its practice.yaml as they are in content/. */
  const live = (lang: string, id: string) => {
    const folder = join('content', lang, 'lessons', id);
    const { front = '' } = splitFrontMatter(readFileSync(join(folder, 'index.md'), 'utf8')) ?? {};
    const practice = read(join(folder, 'practice.yaml'));
    return { lesson: lessonSchema.parse(parseYaml(front)), practice: practice ? practiceSchema.parse(parseYaml(practice)) : undefined };
  };

  // The lessons the docs tell an author to copy: if one drifts off the pattern, this says so.
  it.each(
    ['12-scam-check', '25-copy-paste', '05-first-ai-question'].flatMap((id) =>
      ['lt', 'en'].filter((lang) => existsSync(join('content', lang))).map((lang) => [`${lang}/${id}`, lang, id]),
    ), // a fork's copy may have dropped a language (the fork test has no Lithuanian)
  )('the model lesson %s follows it: no hint, even with meta.patternStrict', (_, lang, id) => {
    const { lesson: l, practice } = live(lang!, id!);
    expect(pattern(l, practice, true)).toEqual([]);
  });

  it('an old-recipe lesson is off it in every way it can tell: hints, errors once meta.patternStrict is "true"', () => {
    // Try it first on a look-alike browser, seven steps, one step answering every case, a long one,
    // a task on the done page and four questions: the shape the batches rewrite.
    const step = (title: string, text: string) => ({ title, kind: 'do', text, image: { src: 'media/shared/marked.svg', alt: title } });
    const old = lesson({
      practiceFirst: true,
      steps: [
        step('Practise first', 'Press the address bar, type the address, then press Enter.'),
        ...['Open the browser', 'Find the address bar', 'Type the address'].map((t) => step(t, 'Press it.')),
        step('Sign in', 'No code came? Press **Send again**. On a computer? Press the link instead. Signed in? Go on.'),
        step('Choose a name', `${'Write a name you like and keep it short. '.repeat(5)}Then press **Next**.`),
        step('Done', 'Press **Finish**.'),
      ],
    });
    const practice = practiceSchema.parse({
      try: {
        step: 1,
        screen: 'browser',
        words: { pages: [{ id: 'home', title: 'Home' }] },
        tasks: [{ do: 'tap', target: 'address', ask: 'Press the address bar.', feedback: { right: 'Yes.', again: 'No.', hint: 'There.' } }],
        done: { text: 'Now do it for real.' },
      },
      check: [...quiz.check!, ...quiz.check!],
      own: 'Sign in on another device.',
    });
    const hints = pattern(old, practice);
    expect(hints).toEqual([
      'warning lesson: 7 steps as a learner walks them: the pattern has 3 to 5, one action each. Cut what the learner can do without, or make it two lessons',
      'warning step 5: 3 questions open cases of their own ("No code came?", "On a computer?", "Signed in?"): one action a step. Write the main path; the rare cases go in the tip, which Stuck? shows',
      'warning step 6: 48 words of instruction (text and there:): the pattern keeps about 40 a step. Say the one action; the picture shows the rest, a side remark goes in the tip',
      'warning lesson: practiceFirst: true opens the lesson with a Try it: the pattern opens with See, the whole thing done once with real words (example: or compare:)',
      'warning practice › try: a Try it on the look-alike browser screen: in the pattern the learner does it for real, with the Do block (prompt:, open:, there:), or on the page itself (field:, proof:). Only the ask-ai practice stays',
      'warning practice › own: own: puts a task on the done page: in the pattern, Your own case is a step of the lesson, before the Test, and the done page has none',
      'warning practice › check: 4 questions: the Test has 2 or 3, each a new example to judge',
    ]);
    // The switch turns each into an error; a draft lists them as reminders all the same (forStatus).
    expect(pattern(old, practice, true).map((h) => h.split(' ')[0])).toEqual(hints.map(() => 'error'));
    const strict = checkLessonOf({ lang: 'en', folder: '01-x', lesson: old, body: '', practice }, { ...ctx, patternStrict: () => true });
    expect(forStatus(strict, 'draft').filter((i) => i.rule === 'pattern' && i.level === 'error')).toEqual([]);
  });

  it('counts the steps a learner walks: a step written once per device counts once', () => {
    const step = (only?: string[]) => ({
      title: 'Do it',
      kind: 'do',
      text: 'Press it.',
      image: { src: 'media/shared/marked.svg', alt: 'x' },
      ...(only ? { only } : {}),
    });
    const phones = { platforms: ['android', 'iphone'] };
    // Six entries, four on each phone (lesson 25's shape): in the pattern.
    expect(
      pattern(lesson({ ...phones, steps: [step(), step(), step(['android']), step(['iphone']), step(['android']), step(['iphone'])] })),
    ).toEqual([]);
    // Two steps on each phone, six on an iPhone: each walk says what is off.
    expect(pattern(lesson({ ...phones, steps: [step(), step()] }))).toEqual([
      'warning lesson: 2 steps: the pattern has 3 to 5: See it done once, Do the same, Your own case',
    ]);
    expect(
      pattern(lesson({ ...phones, steps: [step(), step(['android']), step(), ...Array.from({ length: 4 }, () => step(['iphone']))] })),
    ).toEqual([
      'warning lesson: 6 steps on iphone as a learner walks them: the pattern has 3 to 5, one action each. Cut what the learner can do without, or make it two lessons',
    ]);
    // A lesson whose steps are not written yet (draft: true) has nothing to hold.
    expect(pattern(lesson({ draft: true, steps: [] }), practiceSchema.parse({ own: 'Try it.' }))).toEqual([]);
  });

  it('about 40 words of instruction a step: its text and there:, not the example, the copy box, the tip or the warning', () => {
    const words = (n: number) => Array.from({ length: n }, () => 'word').join(' ');
    const at = (patch: Record<string, unknown>) => pattern(lesson({}, patch)).filter((h) => h.includes('words of instruction'));
    const open = { open: { url: 'https://chatgpt.com', name: 'ChatGPT' }, text: `${words(28)} **Open chatgpt.com**.` }; // 30 words
    expect(at({ ...open, there: words(10) })).toEqual([]);
    expect(at({ ...open, there: words(11) })[0]).toMatch(/^warning step 1: 41 words of instruction/);
    expect(at({ ...open, there: words(10), tip: words(60), warning: words(30), prompt: words(60) })).toEqual([]);
  });

  it('one action a step: two questions that open cases are a hint; one, or questions in bold, quotes or a list, are not', () => {
    expect(caseQuestions('No message? Wait a minute. On a computer? Press the link.')).toEqual(['No message?', 'On a computer?']);
    expect(caseQuestions('Did it appear? Done.')).toEqual(['Did it appear?']);
    expect(caseQuestions('Ask: **What can I cook from potatoes and eggs?** Then press the arrow.')).toEqual([]);
    expect(caseQuestions('Paste “Is it a scam?” and send it. Lithuanian: „Ar tai sukčiai?“')).toEqual([]);
    expect(
      caseQuestions('Something unclear? Ask on. For example:\n\n- What does this word mean?\n- What happens if I do nothing?'),
    ).toEqual(['Something unclear?']);
    expect(pattern(lesson({}, { text: 'No message? Wait. On a computer? Press **Photos**.' }))[0]).toMatch(
      /^warning step 1: 2 questions open cases/,
    );
    expect(pattern(lesson({}, { text: 'Did it work? Press **Photos**.' }))).toEqual([]);
  });

  it('a Try it only on the ask-ai screen (the AI loop on a made-up ticket site), never practiceFirst, never own:', () => {
    const askAi = practiceSchema.parse({
      check: quiz.check,
      try: {
        step: 2,
        screen: 'ask-ai',
        words: {
          site: 'Star Cinema',
          address: 'cinema.example',
          shot: 'Screenshot',
          back: 'Back to the cinema',
          chat: 'Chat with AI',
          note: 'An example.',
          pages: [{ id: 'films', title: 'On today', ask: 'What do I press?', answer: 'Press 18:30.' }],
        },
        tasks: [
          {
            do: 'tap',
            target: 'shot',
            show: 'films',
            ask: 'Press “Screenshot”.',
            feedback: { right: 'Yes.', again: 'At the top.', hint: 'The wide key.' },
          },
        ],
        done: { text: 'Now do it for real.' },
      },
    });
    expect(pattern(lesson(), askAi)).toEqual([]);
    expect(pattern(lesson(), practiceSchema.parse({ check: quiz.check, own: 'Ask about a film near you.' }))).toEqual([
      'warning practice › own: own: puts a task on the done page: in the pattern, Your own case is a step of the lesson, before the Test, and the done page has none',
    ]);
    expect(pattern(lesson({ practiceFirst: true }))[0]).toMatch(/^warning lesson: practiceFirst: true opens the lesson with a Try it/);
    expect(PATTERN.screens).toEqual(['ask-ai']);
  });

  it('meta.patternStrict: "true" or "false", nothing else; English and Lithuanian keep it off while the batches run', () => {
    expect(patternStrictOf({ patternStrict: 'true' })).toBe(true);
    expect(patternStrictOf({ patternStrict: 'false' })).toBe(false);
    expect(patternStrictOf({})).toBe(false);
    const meta = {
      quotes: '“”',
      letters: 'abcdefghijklmnopqrstuvwxyz',
      ...Object.fromEntries(Object.keys(META_WORDS).map((k) => [k, 'one, two'])),
    };
    expect(localeMetaProblems({ ...meta, patternStrict: 'false' })).toEqual([]);
    expect(localeMetaProblems({ ...meta, patternStrict: 'yes' })).toEqual([
      'meta.patternStrict is "yes": "true" (a lesson off See, Do, Your own, Test is an error) or "false" (hints)',
    ]);
    for (const lang of ['en', 'lt'].filter((l) => localeFiles[l])) // a fork may have dropped one
      expect((localeFiles[lang]?.meta as Record<string, unknown> | undefined)?.patternStrict, lang).toBe('false');
  });
});

/**
 * npm run devices-e2e adds the test lessons of tests/fixtures/ to a copy of the site and builds it,
 * and the build stops on any error of a published lesson (src/lib/content.ts). The same checks here,
 * so a stricter rule shows on these lessons in the unit tests, not at the end of the gate.
 */
describe('the test lessons of npm run devices-e2e', () => {
  const fixtures = ['devices', 'practice'].map((set) => join('tests/fixtures', set));
  const all = fixtures.flatMap((dir) =>
    readdirSync(dir)
      .filter((lang) => existsSync(join('content', lang))) // devices-e2e skips a language the site does not have
      .flatMap((lang) => readdirSync(join(dir, lang, 'lessons')).map((id) => ({ lang, id, folder: join(dir, lang, 'lessons', id) }))),
  );
  const pub = (p: string) => join('public', p);
  const real: CheckContext = {
    exists: (p) => existsSync(pub(p)),
    read: (p) => (existsSync(pub(p)) ? readFileSync(pub(p), 'utf8') : undefined),
    lessonExists: (lang, id) => existsSync(join('content', lang, 'lessons', id)) || all.some((l) => l.lang === lang && l.id === id),
    pageExists: (lang, slug) => existsSync(join('content', lang, 'pages', `${slug}.md`)),
    allowUnverified: true,
    sameFile: (a, b) => existsSync(pub(a)) && existsSync(pub(b)) && readFileSync(pub(a)).equals(readFileSync(pub(b))),
    quotes: (lang) => {
      const quotes = (localeFiles[lang]?.meta as Record<string, unknown> | undefined)?.quotes;
      return typeof quotes === 'string' ? quotes : undefined;
    },
    // The word lists the build passes too (src/lib/content.ts): without them a rule of an optional
    // list (cookieWindows, offWords …) showed on these lessons only at the end of the gate.
    openWords: (lang) => openWordsOf(localeFiles[lang] as Parameters<typeof openWordsOf>[0]),
    textBudget: (lang) => textBudgetOf(localeFiles[lang]?.meta as Record<string, unknown> | undefined),
    patternStrict: (lang) => patternStrictOf(localeFiles[lang]?.meta as Record<string, unknown> | undefined),
    hintWords: (lang) => hintWordsOf(localeFiles[lang]?.meta as Record<string, unknown> | undefined),
  };

  it.each(all.map((l) => [`${l.lang}/${l.id}`, l] as const))('%s passes the checks the build runs', (_, { lang, id, folder }) => {
    const { front = '', body = '' } = splitFrontMatter(readFileSync(join(folder, 'index.md'), 'utf8')) ?? {};
    const data = lessonSchema.parse(parseYaml(front));
    const practiceFile = join(folder, 'practice.yaml');
    const practice = existsSync(practiceFile) ? practiceSchema.parse(parseYaml(readFileSync(practiceFile, 'utf8'))) : undefined;
    const errors = checkLessonOf({ lang, folder: id, lesson: data, body, practice }, real).filter((i) => i.level === 'error');
    expect(errors.map((i) => `${i.where}: ${i.message} [${i.rule}]`)).toEqual([]);
  });
});

/**
 * The lesson pattern on a phone's first screen (docs/LESSONS.md, "See, Do, Your own, Test"; the live
 * review and the beginner walkthrough of 2026-12-24): hints, never errors, while the batches rework
 * the lessons.
 */
describe('the lesson pattern on the first screen (rules do-step, there)', () => {
  const hints = (l: Lesson, rule: string, practice?: LessonInput['practice']) =>
    checkLesson({ lang: 'en', folder: '01-x', lesson: l, body: '', practice }, ctx)
      .filter((i) => i.rule === rule)
      .map((i) => `${i.level} ${i.where}`);
  const long = 'Press **Copy** under the words, then open the site in a new tab and paste the words in its box. Then come back here.';

  it('counts what a learner reads: no bold marks, a link by its words, spaces as one', () => {
    expect(shownLength('Press **Copy**,  then [the site](https://example.org).')).toBe('Press Copy, then the site.'.length);
    expect(shownLength(undefined)).toBe(0);
  });

  it('a Do step says it in one short line: over DO_TEXT characters before Copy, Open or the box is a hint (do-step)', () => {
    expect(shownLength(long)).toBeGreaterThan(DO_TEXT);
    expect(hints(lesson({}, { prompt: 'Is this message a scam?', text: long }), 'do-step')).toEqual(['warning step 1']);
    expect(hints(lesson({}, { field: 'Paste here', text: long }), 'do-step')).toEqual(['warning step 1']);
    expect(hints(lesson({}, { prompt: 'Is this message a scam?', text: 'Copy the question.' }), 'do-step')).toEqual([]);
    expect(hints(lesson({}, { text: long }), 'do-step'), 'no Do block: no hint').toEqual([]);
  });

  it('line 3 holds at most THERE_MAX characters as read: three lines on a phone (there)', () => {
    const key = { open: 'https://chatgpt.com', text: 'Press **Open chatgpt.com**.' };
    const there = 'There, hold your finger in the box, press **Paste**, then the arrow; on a computer press Ctrl and V.';
    expect(shownLength(there)).toBeGreaterThan(THERE_MAX);
    expect(hints(lesson({}, { ...key, there }), 'there')).toEqual(['warning step 1 › there']);
    expect(hints(lesson({}, { ...key, there: 'There, paste it and press the arrow.' }), 'there')).toEqual([]);
  });

  it('the first-screen tests count as lessons:check does (tests/e2e/fold.spec.ts)', () => {
    const spec = readFileSync('tests/e2e/fold.spec.ts', 'utf8');
    expect(spec).toContain(`const DO_TEXT = ${DO_TEXT};`);
  });
});

describe('rule sensitive: a step that names a secret says whether its screen holds one', () => {
  const secret = (meta: Record<string, unknown>): CheckContext => ({ ...ctx, hintWords: () => hintWordsOf(meta) });
  const words = { secretWords: 'password*, pin1, card number*' };
  const sensitive = (l: Lesson, c = secret(words)) =>
    checkLesson({ lang: 'en', folder: '01-x', lesson: l, body: '' }, c).filter((i) => i.rule === 'sensitive');

  it('reads meta.secretWords: stems, whole words, bold too (what the screen shows is the secret)', () => {
    expect(secretWordsIn('Type your new password twice.', ['password*', 'pin1'])).toEqual(['password*']);
    expect(secretWordsIn('Enter **PIN1** in the app.', ['password*', 'pin1'])).toEqual(['pin1']);
    expect(secretWordsIn('Press the spinner.', ['pin1'])).toEqual([]);
  });

  it('a stem inside a phrase lets that word change its ending; an entry in capitals counts only in capitals', () => {
    expect(secretWordsIn('Patvirtinkite kodu iš banko.', ['kod* iš banko'])).toEqual(['kod* iš banko']);
    expect(secretWordsIn('Kodėl bankas skambina?', ['kod* iš banko'])).toEqual([]);
    expect(secretWordsIn('Type the PIN twice. Your PINs too.', ['PIN*'])).toEqual(['PIN*']);
    expect(secretWordsIn('Pin the chat to the top.', ['PIN*'])).toEqual([]);
  });

  it("the shipped lists name a card's details, a code from the bank, a PIN and remote access, not a map's card or a QR code", () => {
    const named = (lang: string, text: string) => {
      const list: string = JSON.parse(readFileSync(`locales/${lang}.json`, 'utf8')).meta.secretWords;
      return (
        secretWordsIn(
          text,
          list.split(',').map((w) => w.trim()),
        ).length > 0
      );
    };
    const yes = {
      lt: [
        'Įveskite kortelės duomenis.',
        'Patvirtinkite kodu iš banko.',
        'Įrašykite PIN kodą.',
        'Įsidiekite „AnyDesk“.',
        'Leiskite nuotolinę prieigą.',
        'Žinutė prašo kortelės?',
      ],
      en: ['Enter your card details.', 'Type the code from your bank.', 'Type the PIN twice.', 'Install AnyDesk.', 'Allow remote access.'],
    };
    const no = {
      lt: [
        'Toje pačioje kortelėje raskite mygtuką.',
        'Nukreipkite kamerą į QR kodą.',
        'Paaiškins, kodėl.',
        'Įdėkite SIM kortelę.',
        'Paimkite televizoriaus nuotolinio valdymo pultą.',
      ],
      en: [
        'Pin the chat to the top.',
        'On the same card, find the button.',
        'Aim the camera at the QR code.',
        'Put in the SIM card.',
        'Pick up the TV remote control.',
      ],
    };
    // A fork that dropped Lithuanian (the fork test) checks the lists it still ships.
    for (const lang of (['lt', 'en'] as const).filter((l) => existsSync(`locales/${l}.json`))) {
      for (const text of yes[lang]) expect(named(lang, text), text).toBe(true);
      for (const text of no[lang]) expect(named(lang, text), text).toBe(false);
    }
  });

  it('a step to do that names one, unmarked: an error; marked on the step or the lesson, or false on the step: none', () => {
    const step = {
      text: 'Type your **Password** and press **Next**.',
      image: { src: 'media/en/01-x/1.webp', alt: 'A sign-in page', marked: ['Password', 'Next'] },
    };
    expect(sensitive(lesson({}, step)).map((i) => i.where)).toEqual(['step 1']);
    expect(sensitive(lesson({}, { ...step, sensitive: true }))).toEqual([]);
    expect(sensitive(lesson({ sensitive: true }, step))).toEqual([]);
    expect(sensitive(lesson({}, { ...step, sensitive: false }))).toEqual([]);
  });

  it('a warning counts (the step shows what it warns about); a tip may name a secret; a step to read is read here; a language without the list is not checked', () => {
    expect(sensitive(lesson({}, { warning: 'Never send a page with your card number.' })).map((i) => i.where)).toEqual(['step 1']);
    expect(sensitive(lesson({}, { warning: 'Never send a page with your card number.', sensitive: false }))).toEqual([]);
    expect(sensitive(lesson({}, { tip: 'Your card number stays yours.' }))).toEqual([]);
    expect(sensitive(lesson({}, { kind: 'read', text: 'A long password is a strong one.' }))).toEqual([]);
    expect(sensitive(lesson({}, { text: 'Type your password.' }), secret({}))).toEqual([]);
  });

  it('every language marks the same screens: a translation that drops sensitive: is an error', () => {
    const lt = { ...lesson({ sensitive: true }), translatedFrom: { lang: 'en' } } as Lesson;
    const issues = checkAcrossLanguages([
      { lang: 'en', lesson: lesson({ sensitive: true }) },
      { lang: 'lt', lesson: { ...lesson(), translatedFrom: { lang: 'en' } } as Lesson },
    ]);
    expect(issues.some((i) => i.rule === 'structure' && i.message.startsWith('sensitive:'))).toBe(true);
    const same = checkAcrossLanguages([
      { lang: 'en', lesson: lesson({ sensitive: true }) },
      { lang: 'lt', lesson: lt },
    ]);
    expect(same.some((i) => i.message.startsWith('sensitive:'))).toBe(false);
  });
});

describe('answers that give themselves away (answerTells)', () => {
  it('flags a right answer much longer than every wrong one, and one that alone names a key in bold', async () => {
    const { answerTells } = await import('../../src/lib/lesson-check');
    const long = answerTells([
      { text: 'I ask which clause says so, and find that clause in the contract.', right: true },
      { text: 'I ask: “Are you sure?”' },
      { text: 'I believe it.' },
    ]);
    expect(long).toHaveLength(1);
    expect(long[0]).toMatch(/^the right answer has 65 characters, the longest wrong one 22/);
    const bold = answerTells([{ text: 'Press **Next**.', right: true }, { text: 'Wait a minute.' }, { text: 'Close it.' }]);
    expect(bold).toEqual([expect.stringMatching(/^only the right answer names a key in \*\*bold\*\*/)]);
  });

  it('passes even answers, a wrong one with its own key, and questions with two right answers', async () => {
    const { answerTells } = await import('../../src/lib/lesson-check');
    expect(answerTells([{ text: 'Press **Next**.', right: true }, { text: 'Press **Back**.' }])).toEqual([]);
    expect(
      answerTells([{ text: 'Look in Spam, then ask for a new code.', right: true }, { text: 'Type the code from an older email.' }]),
    ).toEqual([]);
    expect(
      answerTells([{ text: 'A long right answer, one of two.', right: true }, { text: 'Also right.', right: true }, { text: 'No.' }]),
    ).toEqual([]);
  });
});

describe('steps done by hand (meta.handWords, rule come-back)', () => {
  const withHand: CheckContext = {
    ...ctx,
    openWords: () => ({ address: ['address bar'], type: ['type'], go: [], app: [], hand: ['pack', 'the lid'], button: 'Open {address}' }),
  };
  const box = {
    text: 'Pack the item and stick on the label (1).',
    image: { src: 'media/shared/numbered.svg', alt: 'A box. 1: the label.' },
  };
  const handHints = (step: Record<string, unknown>) =>
    checkLesson({ lang: 'en', folder: '01-x', lesson: lesson({}, { ...box, ...step }), body: '' }, withHand).filter(
      (i) => i.rule === 'come-back' && /work done by hand/.test(i.message),
    );

  it('hints at a step to do that names work by hand while its drawing is not marked and it is not away: none', () => {
    expect(handHints({ away: true }).map((i) => `${i.level} ${i.where}`)).toEqual(['warning step 1']);
    expect(handHints({})).toHaveLength(1);
  });

  it('is quiet once the step says away: none, on a step to read, and on a step without such a word', () => {
    expect(handHints({ away: 'none' })).toEqual([]);
    expect(handHints({ kind: 'read' })).toEqual([]);
    expect(handHints({ away: true, text: 'Press **Send** (1).' })).toEqual([]);
  });
});
