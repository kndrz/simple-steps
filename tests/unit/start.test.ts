/**
 * How a newcomer starts (src/lib/start.ts): the lessons the start flow suggests, and the tasks of its
 * question "What would you like to learn first?". Made-up lessons, so the rules hold in a fork whatever it publishes; the
 * last test reads this site's own config and lessons.
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { parseConfig } from '../../src/lib/config';
import { ANY_TOPIC, hasStartQuestion, PATH_LENGTH, type StartLesson, startChoices, startPath } from '../../src/lib/start';

const lesson = (slug: string, own: Partial<StartLesson> = {}): StartLesson => ({
  slug,
  shortOnly: false,
  perDevice: false,
  switchedOff: false,
  group: 'device',
  level: 'start',
  ...own,
});

const levels = ['start', 'everyday', 'confident', 'advanced'];
/** A walking order: the guide, AI lessons, device lessons (one for phones only), a draft, one switched off, a scam lesson. */
const walk = [
  lesson('00-guide', { group: 'internet' }),
  lesson('05-ai-first', { group: 'ai' }),
  lesson('23-type'),
  lesson('24-photo', { platforms: ['android', 'iphone'] }),
  lesson('20-draft', { shortOnly: true }),
  lesson('22-off', { switchedOff: true }),
  lesson('04-scams', { group: 'safe' }),
  lesson('01-email', { group: 'talk', level: 'everyday' }),
  lesson('13-trust-ai', { group: 'ai', level: 'confident' }),
  lesson('16-chatgpt', { group: 'ai', level: 'confident' }),
  lesson('14-agents', { group: 'ai', level: 'advanced' }),
];
const ids = (l: StartLesson[]) => l.map((x) => x.slug);

describe('the lessons the start flow suggests', () => {
  it('a beginner starts with the first lesson, then the topic and its group', () => {
    expect(ids(startPath(walk, levels, { device: 'phone', level: 'start', topic: '05-ai-first' }))).toEqual([
      '00-guide',
      '05-ai-first',
      '13-trust-ai',
    ]);
    expect(ids(startPath(walk, levels, { device: 'phone', level: 'start', topic: '23-type' }))).toEqual([
      '00-guide',
      '23-type',
      '24-photo',
    ]);
  });

  it('a lesson for other devices is left out', () => {
    expect(ids(startPath(walk, levels, { device: 'computer', level: 'start', topic: '23-type' }))).not.toContain('24-photo');
  });

  it('further on: no first lesson, the topic\'s own lesson first even below the level, then nothing below the level', () => {
    // "Confident with the phone, AI still new" (first-visit review 1): the first AI lesson is never skipped.
    expect(ids(startPath(walk, levels, { device: 'computer', level: 'confident', topic: '05-ai-first' }))).toEqual([
      '05-ai-first',
      '13-trust-ai',
      '16-chatgpt',
    ]);
    expect(ids(startPath(walk, levels, { device: 'phone', level: 'advanced', topic: '05-ai-first' }))).toEqual([
      '05-ai-first',
      '14-agents',
      '13-trust-ai',
    ]);
    expect(ids(startPath(walk, levels, { device: 'phone', level: 'everyday', topic: '04-scams' }))[1]).toBe('04-scams');
  });

  it("the topic's lesson for other devices only is still left out", () => {
    expect(ids(startPath(walk, levels, { device: 'computer', level: 'confident', topic: '24-photo' }))).not.toContain('24-photo');
  });

  it('not sure yet: the walking order from the level', () => {
    expect(ids(startPath(walk, levels, { device: 'phone', level: 'start', topic: ANY_TOPIC }))).toEqual([
      '00-guide',
      '05-ai-first',
      '23-type',
    ]);
    expect(ids(startPath(walk, levels, { device: 'phone', level: 'everyday', topic: ANY_TOPIC }))).toEqual([
      '00-guide',
      '01-email',
      '13-trust-ai',
    ]);
  });

  it('never a draft or a lesson switched off, always as many as it can', () => {
    for (const level of levels)
      for (const topic of [ANY_TOPIC, '05-ai-first', '23-type', '04-scams', '01-email']) {
        const path = startPath(walk, levels, { device: 'phone', level, topic });
        expect(path).toHaveLength(PATH_LENGTH);
        expect(ids(path)).not.toContain('20-draft');
        expect(ids(path)).not.toContain('22-off');
      }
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
    expect(hasStartQuestion({})).toBe(false);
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
});
