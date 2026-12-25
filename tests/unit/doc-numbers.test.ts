/**
 * The numbers the README gives (lessons, levels, topics) are the numbers the site shows. A level or
 * a topic without lessons is not shown (docs/CURRICULUM.md), and a lesson counts once whatever
 * languages it is in. Counted over the languages of site.config.yaml, so a fork checks its own:
 * lessons written, and those on the site with every switch off and with every switch on (a lesson
 * whose switch, `needs:`, is off keeps its page, but no list names it; finding 17 of the 2026-12-20
 * review: "23 lessons", 22 listed). Both, whatever the config's switches: a site that turns saving
 * progress on keeps the same README, and its gate must pass too.
 * The lesson list of docs/FORKING.md (screenshots) and the command it names for the others too, and what
 * docs/CURRICULUM.md calls planned.
 */
import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { listLessons } from '../../scripts/lessons-list';
import { lessonIds, practiceFile, readLesson } from '../../scripts/lib/lessons';

const config = parse(readFileSync('site.config.yaml', 'utf8')) as {
  defaultLocale: string;
  locales: string[];
  features?: Record<string, boolean>;
};
const readme = readFileSync('README.md', 'utf8');

const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
/** "Four levels" → 4, "23 lessons" → 23; undefined when the README does not say. */
function readmeNumber(text: string, noun: string): number | undefined {
  const m = text.match(new RegExp(`\\b(\\d+|${WORDS.join('|')}) ${noun}\\b`, 'i'));
  if (!m?.[1]) return undefined;
  return /^\d+$/.test(m[1]) ? Number(m[1]) : WORDS.indexOf(m[1].toLowerCase());
}

/** Lessons written: published in at least one language of the site. */
function writtenLessons() {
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

/** Lessons on a site with these switches: written, and their switch (`needs:`) on. */
const onSite = (written: Record<string, unknown>[], features: Record<string, boolean>) =>
  written.filter((data) => typeof data.needs !== 'string' || Boolean(features[data.needs]));

describe('README numbers', () => {
  const written = writtenLessons();
  const switches = [...new Set(written.map((d) => d.needs).filter((n): n is string => typeof n === 'string'))];
  /** Every switch off (the shipped config), and every switch on (saving progress with its login). */
  const off = onSite(written, {});
  const on = onSite(written, Object.fromEntries(switches.map((n) => [n, true])));
  const lessons = onSite(written, config.features ?? {});

  it('reads numbers in words and digits', () => {
    expect(readmeNumber('Today: 23 lessons written in two languages', 'lessons written')).toBe(23);
    expect(readmeNumber('Four levels and six topics', 'topics')).toBe(6);
    expect(readmeNumber('no count here', 'topics')).toBeUndefined();
  });

  // The README need not count the lessons (then a lesson pull request never edits it); a count it
  // gives must be right.
  it('the lessons written, and the lessons on the site with saving progress off and on, where the README counts them', () => {
    const says = (noun: string, n: number, what: string) => {
      const given = readmeNumber(readme, noun);
      if (given !== undefined) expect(given, `README: "<n> ${noun}" (${what})`).toBe(n);
    };
    says('lessons written', written.length, 'published in a language of the site');
    says('lessons are on the site', off.length, 'every switch off');
    const m = readme.match(/\b(\d+) where saving progress is switched on\b/);
    if (m && on.length !== off.length) expect(Number(m[1]), 'README: "<n> where saving progress is switched on"').toBe(on.length);
    // Each lesson left out is named with the switch that brings it.
    for (const data of written.filter((d) => !off.includes(d))) {
      expect(readme, `README: the switch of a lesson that is not on the site (features.${data.needs})`).toContain(`features.${data.needs}`);
    }
    // The site's own switches pick one of the two numbers.
    expect([off.length, on.length]).toContain(lessons.length);
  });

  it('the numbers of levels and topics count only those with lessons (the site hides the others), either way', () => {
    for (const shown of [off, on]) {
      const used = (key: string, list: string[]) => list.filter((id) => shown.some((l) => l[key] === id)).length;
      expect(readmeNumber(readme, 'levels'), 'README: "<n> levels"').toBe(used('level', ids('levels.yaml', 'levels')));
      expect(readmeNumber(readme, 'topics'), 'README: "<n> topics"').toBe(used('group', ids('groups.yaml', 'groups')));
    }
  });

  it("a site with saving progress on passes too (the config's switches change no README number)", () => {
    const shipped = onSite(written, config.features ?? {});
    const withSaving = onSite(written, { ...config.features, progressSync: true, emailCodeLogin: true });
    for (const list of [shipped, withSaving]) expect([off.length, on.length]).toContain(list.length);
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

  // unverified: and country: are no lists in the document any more: every lesson pull request edited
  // them, and ten in a row conflicted (2026-12-25). The document names the command that prints them.
  it.skipIf(!en.length)('the lessons that carry unverified: and country: come from npm run lessons:list', () => {
    expect(forking).toContain('`npm run lessons:list -- unverified` prints carry `unverified:`');
    expect(forking).toContain('`country:`** (`npm run lessons:list -- country`');
    const ids = (lines: string[]) => lines.filter((l) => !l.startsWith(' ')).map((l) => Number(l.split(/[-:]/)[0]));
    expect(ids(listLessons('unverified', 'en'))).toEqual(numbers((_, d) => Boolean(d.unverified)));
    expect(ids(listLessons('country', 'en'))).toEqual(numbers((_, d) => Boolean(d.country)));
  });

  it.skipIf(!en.length)('the lessons with screenshots', () => {
    expect(listed('Lessons LIST have screenshots')).toEqual(numbers(ownPictures));
  });
});

/**
 * docs/CURRICULUM.md says which parts of a lesson are planned (dashed in its diagram, "Planned:" in
 * its text). A part the lessons already have is not planned (finding 17: practice was still
 * "planned" while seven lessons had Try it).
 */
describe('docs/CURRICULUM.md: planned is only what no lesson has yet', () => {
  const curriculum = readFileSync('docs/CURRICULUM.md', 'utf8');
  const dashed = curriculum.match(/^\s*class ([\w,]+) planned\s*$/m)?.[1]?.split(',') ?? [];
  const practice = config.locales.some((lang) => lessonIds(lang).some((id) => existsSync(practiceFile(lang, id))));

  it.skipIf(!practice)('practice (Try it, Check yourself) is built: not dashed, not "Planned"', () => {
    expect(dashed, 'docs/CURRICULUM.md: class … planned').not.toContain('PRACTICE');
    expect(curriculum, 'docs/CURRICULUM.md: "Planned: practice …"').not.toMatch(/planned:?\**:?\s*practice/i);
    expect(curriculum).toMatch(/PRACTICE\[/);
  });
});
