#!/usr/bin/env node
/**
 * Start a new lesson as a draft, in the lesson pattern: See, Do, Your own, Test.
 *
 *   npm run new-lesson -- --lang lt --slug send-a-photo [--title "Send a photo"] [--steps 3]
 *
 * Makes content/<lang>/lessons/<NN>-<slug>/index.md (NN = the next free number, shared by every
 * language; three digits from the hundredth lesson on) with lesson 12's shape: See (an example with
 * real words), Do (the Do block: words to copy, the Open key, what to do there) and Your own case,
 * each with TODO placeholders; --steps 4 or 5 adds one or two more actions between Do and Your own.
 * Beside it practice.yaml, the Test: three questions to write (keep two or three). In the first
 * track and on the first level, with the empty media folder public/media/<lang>/<NN>-<slug>/.
 * `npm run dev` shows it at once with a "Not published yet" band. Next steps: docs/LESSONS.md.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { PATTERN } from '../src/lib/lesson-check.ts';
import { LESSON_ID, lessonNumber } from '../src/lib/schema.ts';
import { contentLangs, lessonFile, lessonIds, localeCodeProblem, mediaFolder, readLesson } from './lib/lessons.ts';
import { parse } from 'yaml';
import { loadConfigFile } from './lib/config.mjs';
import { answerHelp } from './lib/cli.ts';

const template = (name: string) => readFileSync(new URL(`./templates/${name}`, import.meta.url), 'utf8');

/** The highest lesson number an id can carry (four digits). */
export const MAX_LESSON_NUMBER = 9999;

/**
 * The next free number over every language: "13" after 00-…12-…, "100" after 99-… (the first
 * hundred keep their two digits, so no older address changes).
 */
export function nextNumber(root = '.'): string {
  const used = contentLangs(root).flatMap((l) => lessonIds(l, root).map(lessonNumber));
  const next = used.length ? Math.max(...used) + 1 : 0;
  if (next > MAX_LESSON_NUMBER) throw new Error(`all ${MAX_LESSON_NUMBER + 1} lesson numbers are used: pass --id with a free one`);
  return String(next).padStart(2, '0');
}

/** The first track of the lessons list in a language (content/<lang>/groups.yaml); the author moves it later. */
export function firstGroup(lang: string, root = '.'): string {
  const file = join(root, 'content', lang, 'groups.yaml');
  const id = existsSync(file) ? parse(readFileSync(file, 'utf8'))?.groups?.[0]?.id : undefined;
  if (!id) throw new Error(`${file}: add at least one track first (docs/TRANSLATING.md)`);
  return id;
}

/**
 * The first level of a language (content/<lang>/levels.yaml), else of another language that has
 * the file (a language without its own uses another's); the author moves the lesson later.
 */
export function firstLevel(lang: string, root = '.'): string {
  for (const l of [lang, ...contentLangs(root)]) {
    const file = join(root, 'content', l, 'levels.yaml');
    const id = existsSync(file) ? parse(readFileSync(file, 'utf8'))?.levels?.[0]?.id : undefined;
    if (id) return id;
  }
  throw new Error(`content/${lang}/levels.yaml: add the levels first (docs/TRANSLATING.md)`);
}

/** The next free `order` in a language. */
export function nextOrder(lang: string, root = '.'): number {
  const orders = lessonIds(lang, root).map((id) => Number(readLesson(lang, id, root).data.order) || 0);
  return orders.length ? Math.max(...orders) + 1 : 0;
}

/** How many steps the scaffold writes without --steps: See, Do, Your own. */
export const SCAFFOLD_STEPS = 3;

/**
 * The lesson in the pattern (docs/LESSONS.md#see-do-your-own-test), lesson 12's shape: See, Do,
 * then `steps - 3` more actions in the same place (lesson 5's "Write: Shorter"), then Your own.
 */
export function renderLesson(o: {
  id: string;
  lang: string;
  order: number;
  group: string;
  level: string;
  title?: string;
  steps?: number;
}): string {
  const count = o.steps ?? SCAFFOLD_STEPS;
  const media = mediaFolder(o.lang, o.id);
  const more = Array.from({ length: count - SCAFFOLD_STEPS }, (_, i) =>
    template('step-more.yaml')
      .replaceAll('__MEDIA__', media)
      .replaceAll('__N__', String(i + 3)),
  ).join('');
  const title = o.title ? JSON.stringify(o.title) : 'TODO What the learner can do afterwards, e.g. Send a photo';
  return template('lesson.md')
    .replace('__ID__', o.id)
    .replace('__ORDER__', String(o.order))
    .replace('__GROUP__', o.group)
    .replace('__LEVEL__', o.level)
    .replace('__TODAY__', new Date().toISOString().slice(0, 10))
    .replace('__TITLE__', title)
    .replaceAll('__MEDIA__', media)
    .replace('__MORE__', more);
}

/** --steps: the pattern's 3 to 5 (PATTERN.steps), or why not. */
export function stepsProblem(steps: number | undefined): string | undefined {
  const { min, max } = PATTERN.steps;
  if (steps === undefined || (Number.isInteger(steps) && steps >= min && steps <= max)) return undefined;
  return `--steps: ${min} to ${max}: See, Do, Your own, and up to ${max - min} more actions between Do and Your own (docs/LESSONS.md#see-do-your-own-test)`;
}

export function newLesson(o: { lang: string; slug: string; id?: string; title?: string; steps?: number; root?: string }) {
  const root = o.root ?? '.';
  const langProblem = localeCodeProblem(o.lang);
  if (langProblem) throw new Error(langProblem);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(o.slug)) throw new Error('--slug: lowercase letters, numbers and "-", e.g. send-a-photo');
  const stepsWrong = stepsProblem(o.steps);
  if (stepsWrong) throw new Error(stepsWrong);
  const id = o.id ?? `${nextNumber(root)}-${o.slug}`;
  if (!LESSON_ID.test(id)) throw new Error(`"${id}" is not a lesson id like "13-send-a-photo"`);
  const file = lessonFile(o.lang, id, root);
  if (existsSync(file)) throw new Error(`${file} exists already`);
  mkdirSync(join(root, 'content', o.lang, 'lessons', id), { recursive: true });
  writeFileSync(
    file,
    renderLesson({
      id,
      lang: o.lang,
      order: nextOrder(o.lang, root),
      group: firstGroup(o.lang, root),
      level: firstLevel(o.lang, root),
      title: o.title,
      steps: o.steps,
    }),
  );
  // The Test: every lesson ends with a few questions (decision 010), the stub to write them in.
  const practice = join(root, 'content', o.lang, 'lessons', id, 'practice.yaml');
  writeFileSync(practice, template('practice.yaml'));
  const media = join(root, 'public', mediaFolder(o.lang, id));
  mkdirSync(media, { recursive: true });
  return { id, file, practice, media };
}

function main() {
  answerHelp(import.meta.url);
  const { values } = parseArgs({
    options: {
      lang: { type: 'string' },
      slug: { type: 'string' },
      recipe: { type: 'string' },
      id: { type: 'string' },
      title: { type: 'string' },
      steps: { type: 'string' },
    },
  });
  if (values.recipe !== undefined) {
    throw new Error(
      '--recipe is gone: every lesson starts as See, Do, Your own, Test (docs/LESSONS.md#see-do-your-own-test). The recipe is a label now: change recipe: in the front matter',
    );
  }
  if (!values.slug) throw new Error('usage: npm run new-lesson -- --lang lt --slug send-a-photo [--title "…"] [--steps 3]');
  const { defaultLocale } = loadConfigFile();
  const lang = values.lang ?? defaultLocale;
  const steps = values.steps === undefined ? undefined : Number(values.steps);
  const { id, file, practice, media } = newLesson({ lang, slug: values.slug, id: values.id, title: values.title, steps });
  console.log(`new-lesson: ${file} (status: draft: See, Do, Your own, Test)
  1. npm run dev → http://localhost:4321/${lang === defaultLocale ? '' : `${lang}/`}lessons/${id}/  (shown with a "Not published yet" band)
  2. Replace each TODO, the model is lesson 12 (docs/LESSONS.md#see-do-your-own-test):
     See: the example with real words. Do: the words to copy, the site to open, one line for there.
     Your own: one case of the learner's own. About 40 words a step, one action a step.
     Pictures go in ${media} (npm run capture), or use a drawing from public/media/shared/.
     Set its track (group:), level and skills (teaches:, uses:) in the front matter. A skill no
     lesson teaches yet: name it under teaches: (skills: {id: name}), in every language.
     The Test: 2 or 3 questions in ${practice}, each a new example to judge.
  3. npm run lessons:check -- --lesson ${id}   until no errors are left (and no pattern hints)
  4. npm run lesson:sheet -- ${id} --lang ${lang} --build   every step on a phone, light and dark
  5. Set status: review and open a pull request with the sheet (docs/LESSONS.md)`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  try {
    main();
  } catch (e) {
    console.error(`new-lesson: ${(e as Error).message}`);
    process.exit(1);
  }
}
