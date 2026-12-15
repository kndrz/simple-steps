#!/usr/bin/env node
/**
 * Start a new lesson from the template, as a draft:
 *
 *   npm run new-lesson -- --lang lt --slug send-a-photo [--title "Send a photo"] [--steps 5]
 *
 * Makes content/<lang>/lessons/<NN>-<slug>/index.md (NN = the next free number, shared by every
 * language; three digits from the hundredth lesson on) with placeholder steps, in the first track
 * and on the first level, and the empty media folder public/media/<lang>/<NN>-<slug>/.
 * `npm run dev` shows it at once with a "Not published yet" band. Next steps: docs/LESSONS.md.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { LESSON_ID, lessonNumber } from '../src/lib/schema.ts';
import { contentLangs, lessonFile, lessonIds, LOCALE_CODE, mediaFolder, readLesson } from './lib/lessons.ts';
import { parse } from 'yaml';
import { loadConfigFile } from './lib/config.mjs';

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

export function renderLesson(o: {
  id: string;
  lang: string;
  order: number;
  group: string;
  level: string;
  title?: string;
  steps: number;
}): string {
  const step = template('step.yaml');
  const steps = Array.from({ length: o.steps }, (_, i) =>
    step
      .replaceAll('__N__', String(i + 1))
      .replaceAll('__MEDIA__', mediaFolder(o.lang, o.id))
      .trimEnd(),
  ).join('\n');
  const title = o.title ? JSON.stringify(o.title) : 'TODO What the learner can do afterwards, e.g. "Send a photo"';
  return template('lesson.md')
    .replace('__ID__', o.id)
    .replace('__ORDER__', String(o.order))
    .replace('__GROUP__', o.group)
    .replace('__LEVEL__', o.level)
    .replace('__TITLE__', title)
    .replace('__STEPS__', steps);
}

export function newLesson(o: { lang: string; slug: string; id?: string; title?: string; steps?: number; root?: string }) {
  const root = o.root ?? '.';
  if (!LOCALE_CODE.test(o.lang)) throw new Error(`"${o.lang}" is not a language code like "lt" or "pt-BR"`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(o.slug)) throw new Error('--slug: lowercase letters, numbers and "-", e.g. send-a-photo');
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
      steps: o.steps ?? 3,
    }),
  );
  const media = join(root, 'public', mediaFolder(o.lang, id));
  mkdirSync(media, { recursive: true });
  return { id, file, media };
}

function main() {
  const { values } = parseArgs({
    options: {
      lang: { type: 'string' },
      slug: { type: 'string' },
      id: { type: 'string' },
      title: { type: 'string' },
      steps: { type: 'string', default: '3' },
    },
  });
  if (!values.slug) throw new Error('usage: npm run new-lesson -- --lang lt --slug send-a-photo [--title "…"] [--steps 5]');
  const { defaultLocale } = loadConfigFile();
  const lang = values.lang ?? defaultLocale;
  const { id, file, media } = newLesson({ lang, slug: values.slug, id: values.id, title: values.title, steps: Number(values.steps) });
  console.log(`new-lesson: ${file} (status: draft)
  1. npm run dev → http://localhost:4321/${lang === defaultLocale ? '' : `${lang}/`}lessons/${id}/  (shown with a "Not published yet" band)
  2. Write the steps; pictures and clips go in ${media} (npm run capture can make them).
     Set its track (group:), level and skills (teaches:, uses:) in the front matter
  3. npm run lessons:check -- --lesson ${id}   until no errors are left
  4. Set status: review and open a pull request (docs/LESSONS.md)`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  try {
    main();
  } catch (e) {
    console.error(`new-lesson: ${(e as Error).message}`);
    process.exit(1);
  }
}
