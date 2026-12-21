/**
 * How a newcomer starts (src/lib/start.ts): the lesson "Start here" opens at step 1, and the tasks
 * of the start question. Made-up lessons, so the rules hold in a fork whatever it publishes; the
 * last test reads this site's own config and lessons.
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { parseConfig } from '../../src/lib/config';
import { firstTry, hasStartQuestion, type StartLesson, startChoices } from '../../src/lib/start';

const lesson = (slug: string, own: Partial<StartLesson> = {}): StartLesson => ({
  slug,
  shortOnly: false,
  practiceFirst: false,
  perDevice: false,
  switchedOff: false,
  ...own,
});

/** A walking order: a guide, a draft practice, a practice per device, then two that open with their practice. */
const walk = [
  lesson('00-guide'),
  lesson('20-draft', { practiceFirst: true, shortOnly: true }),
  lesson('21-photo', { practiceFirst: true, perDevice: true }),
  lesson('22-off', { practiceFirst: true, switchedOff: true }),
  lesson('23-type', { practiceFirst: true }),
  lesson('24-copy', { practiceFirst: true }),
  lesson('01-email'),
];

describe('the first try ("Start here")', () => {
  it('left out: the first lesson of the walking order that opens with its practice, at once', () => {
    expect(firstTry(undefined, walk, 'en')?.slug).toBe('23-type');
    expect(firstTry({ choices: [{ words: 'email', lesson: '01-email' }] }, walk, 'en')?.slug).toBe('23-type');
  });

  it('named: that lesson, also when it is not the first such one', () => {
    expect(firstTry({ first: '24-copy' }, walk, 'en')?.slug).toBe('24-copy');
  });

  it('none at all: undefined ("Start here" opens the question or the first lesson, as before)', () => {
    expect(firstTry(undefined, [lesson('00-guide'), lesson('01-email')], 'en')).toBeUndefined();
  });

  it.each([
    ['99-nope', /no such lesson in content\/es\//],
    ['00-guide', /does not open with its practice \(practiceFirst: true\)/],
    ['20-draft', /only its short version is published here/],
    ['21-photo', /differ per device/],
    ['22-off', /switched off on this site/],
  ])('named %s: the build stops and says why', (first, why) => {
    expect(() => firstTry({ first }, walk, 'es')).toThrow(why);
    expect(() => firstTry({ first }, walk, 'es')).toThrow(`site.config.yaml: start.first is "${first}", but in es`);
  });
});

describe('the start question ("What do you want to do?")', () => {
  it('each task with its lesson, in the order of the config', () => {
    const start = {
      choices: [
        { words: 'device', lesson: '23-type' },
        { words: 'email', lesson: '01-email' },
      ],
    };
    expect(hasStartQuestion(start)).toBe(true);
    expect(startChoices(start, walk, 'en').map((c) => [c.words, c.lesson.slug])).toEqual([
      ['device', '23-type'],
      ['email', '01-email'],
    ]);
  });

  it('no tasks: no question page', () => {
    expect(hasStartQuestion(undefined)).toBe(false);
    expect(hasStartQuestion({ first: '23-type' })).toBe(false);
    expect(startChoices(undefined, walk, 'en')).toEqual([]);
  });

  it('a task whose lesson is missing here or switched off stops the build', () => {
    expect(() => startChoices({ choices: [{ words: 'x', lesson: '99-nope' }] }, walk, 'es')).toThrow(
      'site.config.yaml: start.choices names "99-nope" (x), but there is no such lesson in content/es/',
    );
    expect(() => startChoices({ choices: [{ words: 'x', lesson: '22-off' }] }, walk, 'es')).toThrow(/switched off/);
  });
});

describe("this site's start", () => {
  const config = parseConfig(readFileSync(process.env.SITE_CONFIG || 'site.config.yaml', 'utf8'));
  const front = (lang: string, id: string) =>
    parse(readFileSync(`content/${lang}/lessons/${id}/index.md`, 'utf8').split(/^---$/m)[1] ?? '') as Record<string, unknown>;

  it('every task of the question has its words in every language (locales › start.choices)', () => {
    for (const lang of config.locales) {
      const words = JSON.parse(readFileSync(`locales/${lang}.json`, 'utf8')).start?.choices ?? {};
      for (const choice of config.start?.choices ?? []) expect(words[choice.words], `${lang}: start.choices.${choice.words}`).toBeTruthy();
    }
  });

  it('the lesson named as the first try opens with its practice in every language', () => {
    const first = config.start?.first;
    if (!first) return;
    for (const lang of config.locales) expect(front(lang, first).practiceFirst, `${lang}: ${first}`).toBe(true);
  });
});
