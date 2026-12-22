#!/usr/bin/env node
/**
 * Start a new lesson from the template, as a draft:
 *
 *   npm run new-lesson -- --lang lt --slug send-a-photo [--recipe how-to] [--title "Send a photo"] [--steps 5]
 *
 * Makes content/<lang>/lessons/<NN>-<slug>/index.md (NN = the next free number, shared by every
 * language; three digits from the hundredth lesson on) with the steps of its recipe (each with its
 * kind and TODO placeholders), in the first track and on the first level, a practice.yaml beside it
 * with two "Check yourself" questions to write, and the empty media folder public/media/<lang>/<NN>-<slug>/. Without --recipe it asks which one. `npm run dev` shows
 * it at once with a "Not published yet" band. Next steps: docs/LESSONS.md.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createInterface } from 'node:readline/promises';
import { parseArgs } from 'node:util';
import { LESSON_ID, lessonNumber, RECIPES, type Recipe, type StepKind } from '../src/lib/schema.ts';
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

/** A scaffold step: its kind, and what its title should say (the TODO placeholder). */
type Stub = [StepKind, string];

/**
 * The steps each recipe starts with (docs/LESSONS.md, "Recipes"): `steps` in order, and `more`,
 * the kind and title added before `tail` steps from the end when --steps asks for more.
 */
export const RECIPE_STEPS: Record<Recipe, { about: string; steps: Stub[]; more: Stub; tail: number }> = {
  'how-to': {
    about: 'one task from start to end (create an email address): mostly do steps',
    steps: [
      ['read', 'Why it helps, e.g. "What an email address is for"'],
      ['do', 'The first action, e.g. "Open the camera"'],
      ['do', 'The next action, e.g. "Choose the photo"'],
      ['do', 'The last action, e.g. "Press Send"'],
    ],
    more: ['do', 'The next action'],
    tail: 1,
  },
  'stay-safe': {
    about: 'a danger (scams, passwords): what it looks like, then what to do',
    steps: [
      ['read', 'The danger in a few words, e.g. "Three signs of a scam"'],
      ['spot', 'An example to recognise, e.g. "A fake message about a parcel"'],
      ['spot', 'Another example, e.g. "A call from the bank"'],
      ['spot', 'One more example, e.g. "An offer that is too good"'],
      ['do', 'What to do about it, e.g. "Switch on a second lock"'],
    ],
    more: ['spot', 'Another example to recognise'],
    tail: 1,
  },
  understand: {
    about: 'an idea (what AI is): mostly read steps, one everyday comparison, one try',
    steps: [
      ['read', 'The idea in a few words, e.g. "A program you talk to"'],
      ['read', 'How it works, e.g. "It writes the most likely next word"'],
      ['read', 'What follows for the learner, e.g. "Check what matters"'],
      ['do', 'Try it once, e.g. "Test it on something you know well"'],
    ],
    more: ['read', 'One more idea'],
    tail: 1,
  },
  'app-tour': {
    about: 'the main places of one app (start with ChatGPT): open it, use it, its privacy settings',
    steps: [
      ['do', 'Open the app, e.g. "Open ChatGPT"'],
      ['do', 'Sign in or create an account, e.g. "Create a free account"'],
      ['do', 'Use it once, e.g. "Ask your first question"'],
      ['do', 'Its privacy setting, e.g. "Switch off training on your chats"'],
    ],
    more: ['do', 'Another place of the app'],
    tail: 1,
  },
};

/** The recipe's steps, with `more` steps added before the tail up to `count` (never fewer than the recipe has). */
export function recipeSteps(recipe: Recipe, count?: number): Stub[] {
  const { steps, more, tail } = RECIPE_STEPS[recipe];
  const extra = Math.max(0, (count ?? 0) - steps.length);
  return [...steps.slice(0, steps.length - tail), ...Array.from({ length: extra }, () => more), ...steps.slice(steps.length - tail)];
}

export function renderLesson(o: {
  id: string;
  lang: string;
  order: number;
  group: string;
  level: string;
  recipe: Recipe;
  title?: string;
  steps?: number;
}): string {
  const steps = recipeSteps(o.recipe, o.steps)
    .map(([kind, title], i) =>
      template(`step-${kind}.yaml`)
        .replace('__TITLE__', title)
        .replaceAll('__N__', String(i + 1))
        .replaceAll('__MEDIA__', mediaFolder(o.lang, o.id))
        .trimEnd(),
    )
    .join('\n');
  const title = o.title ? JSON.stringify(o.title) : 'TODO What the learner can do afterwards, e.g. "Send a photo"';
  // An idea lesson starts with its comparison written out; the others have it as a comment.
  const explain = template(o.recipe === 'understand' ? 'explain.yaml' : 'explain-optional.yaml');
  return template('lesson.md')
    .replace('__ID__', o.id)
    .replace('__ORDER__', String(o.order))
    .replace('__GROUP__', o.group)
    .replace('__LEVEL__', o.level)
    .replace('__RECIPE__', o.recipe)
    .replace('__EXPLAIN__', explain)
    .replace('__TITLE__', title)
    .replace('__STEPS__', steps);
}

const isRecipe = (value: string | undefined): value is Recipe => (RECIPES as readonly string[]).includes(value ?? '');

export function newLesson(o: { lang: string; slug: string; recipe: Recipe; id?: string; title?: string; steps?: number; root?: string }) {
  const root = o.root ?? '.';
  const langProblem = localeCodeProblem(o.lang);
  if (langProblem) throw new Error(langProblem);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(o.slug)) throw new Error('--slug: lowercase letters, numbers and "-", e.g. send-a-photo');
  if (!isRecipe(o.recipe)) throw new Error(`--recipe: one of ${RECIPES.join(', ')} (docs/LESSONS.md#recipes)`);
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
      recipe: o.recipe,
      title: o.title,
      steps: o.steps,
    }),
  );
  // Every lesson ends with a few questions (decision 010): the stub to write them in.
  const practice = join(root, 'content', o.lang, 'lessons', id, 'practice.yaml');
  writeFileSync(practice, template('practice.yaml'));
  const media = join(root, 'public', mediaFolder(o.lang, id));
  mkdirSync(media, { recursive: true });
  return { id, file, practice, media };
}

/** Ask which recipe, in a terminal; elsewhere (a script, CI) --recipe is required. */
async function askRecipe(): Promise<Recipe> {
  const list = RECIPES.map((r, i) => `  ${i + 1}. ${r.padEnd(11)} ${RECIPE_STEPS[r].about}`).join('\n');
  if (!process.stdin.isTTY) throw new Error(`which recipe? Pass --recipe with one of:\n${list}`);
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  try {
    console.log(`Which recipe does the lesson follow? (docs/LESSONS.md#recipes)\n${list}`);
    for (;;) {
      const answer = (await rl.question('Number or name: ')).trim();
      const picked = RECIPES[Number(answer) - 1] ?? answer;
      if (isRecipe(picked)) return picked;
    }
  } finally {
    rl.close();
  }
}

async function main() {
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
  if (!values.slug) {
    throw new Error(`usage: npm run new-lesson -- --lang lt --slug send-a-photo [--recipe ${RECIPES.join('|')}] [--title "…"] [--steps 5]`);
  }
  const recipe = values.recipe ?? (await askRecipe());
  if (!isRecipe(recipe)) throw new Error(`--recipe: one of ${RECIPES.join(', ')} (docs/LESSONS.md#recipes)`);
  const { defaultLocale } = loadConfigFile();
  const lang = values.lang ?? defaultLocale;
  const steps = values.steps === undefined ? undefined : Number(values.steps);
  const { id, file, practice, media } = newLesson({ lang, slug: values.slug, recipe, id: values.id, title: values.title, steps });
  console.log(`new-lesson: ${file} (status: draft, recipe: ${recipe})
  1. npm run dev → http://localhost:4321/${lang === defaultLocale ? '' : `${lang}/`}lessons/${id}/  (shown with a "Not published yet" band)
  2. Write the steps: each has its kind (do, read, spot) and TODO placeholders.
     Pictures and clips go in ${media} (npm run capture can make them).
     Set its track (group:), level and skills (teaches:, uses:) in the front matter.
     Write 2 or 3 "Check yourself" questions in ${practice}.
     A Try it (try: in the same file) goes on the step it practises: in a how-to the first step to do,
     in an app tour or a stay-safe lesson any of its steps to do. A lesson for the first level
     can open with it: try: on step 1 and practiceFirst: true (docs/LESSONS.md#recipes).
  3. npm run lessons:check -- --lesson ${id}   until no errors are left
  4. npm run lesson:sheet -- ${id} --lang ${lang} --build   every step on a phone, light and dark
  5. Set status: review and open a pull request with the sheet (docs/LESSONS.md)`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  try {
    await main();
  } catch (e) {
    console.error(`new-lesson: ${(e as Error).message}`);
    process.exit(1);
  }
}
