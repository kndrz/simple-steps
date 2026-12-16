/**
 * The numbers the README gives (lessons, levels, topics) are the numbers the site shows. A level or
 * a topic without lessons is not shown (docs/CURRICULUM.md), and a lesson counts once whatever
 * languages it is in. Counted over the languages of site.config.yaml, so a fork checks its own.
 * The lesson lists of docs/FORKING.md (unverified:, screenshots, country places) too.
 */
import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { lessonIds, practiceFile, readLesson } from '../../scripts/lib/lessons';

const config = parse(readFileSync('site.config.yaml', 'utf8')) as { defaultLocale: string; locales: string[] };
const readme = readFileSync('README.md', 'utf8');

const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
/** "Four levels" → 4, "23 lessons" → 23; undefined when the README does not say. */
function readmeNumber(text: string, noun: string): number | undefined {
  const m = text.match(new RegExp(`\\b(\\d+|${WORDS.join('|')}) ${noun}\\b`, 'i'));
  if (!m?.[1]) return undefined;
  return /^\d+$/.test(m[1]) ? Number(m[1]) : WORDS.indexOf(m[1].toLowerCase());
}

/** Lessons learners can open: published in at least one language of the site. */
function shownLessons() {
  const shown = new Map<string, Record<string, unknown>>();
  for (const lang of config.locales) {
    for (const id of lessonIds(lang)) {
      const { data } = readLesson(lang, id);
      if ((data.status ?? 'published') === 'published' && !shown.has(id)) shown.set(id, data);
    }
  }
  return [...shown.values()];
}

/** Ids of a list file of the default language (or the first language that has it). */
function ids(file: string, key: string): string[] {
  const lang = [config.defaultLocale, ...config.locales].find((l) => existsSync(`content/${l}/${file}`));
  const data = parse(readFileSync(`content/${lang}/${file}`, 'utf8')) as Record<string, { id: string }[]>;
  return (data[key] ?? []).map((x) => x.id);
}

describe('README numbers', () => {
  const lessons = shownLessons();

  it('reads numbers in words and digits', () => {
    expect(readmeNumber('Today: 23 lessons in two languages', 'lessons')).toBe(23);
    expect(readmeNumber('Four levels and six topics', 'topics')).toBe(6);
    expect(readmeNumber('no count here', 'topics')).toBeUndefined();
  });

  it('the number of lessons is the number the site shows', () => {
    expect(readmeNumber(readme, 'lessons'), 'README: "<n> lessons"').toBe(lessons.length);
  });

  it('the numbers of levels and topics count only those with lessons (the site hides the others)', () => {
    const used = (key: string, list: string[]) => list.filter((id) => lessons.some((l) => l[key] === id)).length;
    expect(readmeNumber(readme, 'levels'), 'README: "<n> levels"').toBe(used('level', ids('levels.yaml', 'levels')));
    expect(readmeNumber(readme, 'topics'), 'README: "<n> topics"').toBe(used('group', ids('groups.yaml', 'groups')));
  });
});

/** "0, 1, 2, 17 and 20", "15 to 19": the lesson numbers of a list in a sentence. */
function numberList(text: string): number[] {
  return text
    .split(/, | and /)
    .flatMap((part) => {
      const [a, b] = part.split(' to ').map(Number);
      return b === undefined ? [a] : Array.from({ length: (b ?? 0) - (a ?? 0) + 1 }, (_, i) => (a ?? 0) + i);
    })
    .filter((n): n is number => Number.isInteger(n));
}

/**
 * docs/FORKING.md names lessons of the English template by number; the numbers are those of the
 * lessons as they are (a lesson that gains or drops unverified:, country: or a screenshot changes
 * the list).
 */
describe('docs/FORKING.md lesson lists', () => {
  const forking = readFileSync('docs/FORKING.md', 'utf8').replace(/\s+/g, ' ');
  const LIST = '((?:\\d+(?:, | and | to ))*\\d+)';
  const listed = (pattern: string) => {
    const m = forking.match(new RegExp(pattern.replace('LIST', LIST), 'i'));
    expect(m?.[1], `docs/FORKING.md: "${pattern}"`).toBeDefined();
    return numberList(m?.[1] ?? '');
  };
  const en = existsSync('content/en/lessons') ? lessonIds('en') : [];
  const numbers = (keep: (id: string, data: Record<string, unknown>) => boolean) =>
    en.filter((id) => keep(id, readLesson('en', id).data)).map((id) => Number(id.split('-')[0]));
  /** Pictures and clips of the lesson's own language (media/en/, third-party/en/): screenshots. */
  const ownPictures = (id: string, data: Record<string, unknown>) => {
    const steps = (data.steps ?? []) as { image?: { src?: string }; video?: { mp4?: string } }[];
    const practice = existsSync(practiceFile('en', id)) ? (parse(readFileSync(practiceFile('en', id), 'utf8')) ?? {}) : {};
    const questions = ((practice as { check?: { image?: { src?: string } }[] }).check ?? []).map((q) => q.image?.src);
    return [...steps.flatMap((s) => [s.image?.src, s.video?.mp4]), ...questions].some((src) =>
      /^(media|third-party)\/en\//.test(src ?? ''),
    );
  };

  it('reads lists of numbers', () => {
    expect(numberList('0, 1, 2, 17, 19 and 20')).toEqual([0, 1, 2, 17, 19, 20]);
    expect(numberList('4, 6, 15 to 19 and 21')).toEqual([4, 6, 15, 16, 17, 18, 19, 21]);
  });

  it.skipIf(!en.length)('the lessons that carry unverified:', () => {
    expect(listed('Lessons LIST carry `unverified:`')).toEqual(numbers((_, d) => Boolean(d.unverified)));
  });

  it.skipIf(!en.length)('the lessons with screenshots', () => {
    expect(listed('Lessons LIST have screenshots')).toEqual(numbers(ownPictures));
  });

  it.skipIf(!en.length)('the lessons with country places', () => {
    expect(listed('under \\*\\*`country:`\\*\\* \\(lessons LIST:')).toEqual(numbers((_, d) => Boolean(d.country)));
  });
});
