/**
 * The numbers the README gives (lessons, levels, topics) are the numbers the site shows. A level or
 * a topic without lessons is not shown (docs/CURRICULUM.md), and a lesson counts once whatever
 * languages it is in. Counted over the languages of site.config.yaml, so a fork checks its own.
 */
import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { lessonIds, readLesson } from '../../scripts/lib/lessons';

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
