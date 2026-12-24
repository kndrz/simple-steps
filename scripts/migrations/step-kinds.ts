#!/usr/bin/env node
/**
 * One-time upgrade to step kinds and recipes (docs/LESSONS.md, "Step kinds", "Recipes"), for
 * forks and branches from before them:
 *
 *   npm run migrate -- step-kinds
 *
 * Every step gets `kind:` (do, read or spot) right under its `title:`, and the old `confirm:` line
 * goes (the "I did it" tick now follows the kind: only a `do` step has it).
 * - A lesson of this project (by id, table UPSTREAM below) gets the kinds of its steps from the
 *   table, chosen by hand for every step, as long as it still has as many steps as the table.
 * - Any other lesson (a fork's own, or one whose steps changed) gets them from `confirm:`:
 *   `confirm: false` → read, anything else → do. The summary lists these lessons: look at each
 *   step, make a step that shows an example to recognise `spot`, and run npm run lessons:check
 *   (a `do` step needs a picture that marks where to act).
 * A lesson of this project also gets its `recipe:` (right under `minutes:`); a fork's own lessons
 * get none, and lessons:check asks for one. Comments, text and formatting of everything else stay
 * as they are. Safe to run twice: a lesson whose steps all have `kind:`, none has `confirm:` and
 * that has its recipe is done. Lessons only: practice.yaml does not change.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { isMap, isSeq, parseDocument } from 'yaml';
import type { Recipe, StepKind } from '../../src/lib/schema.ts';
import { contentLangs, lessonFile, lessonIds, setFrontMatter, splitFrontMatter } from '../lib/lessons.ts';

/**
 * This project's lessons: their recipe, and one kind per step in order (the same in every
 * language). Chosen by hand on 2026-12-16 from what each step asks of the learner: do = they act
 * on their device or on paper now; read = an idea, a fact or advice for later; spot = an example
 * to recognise, its signs marked in the picture.
 * Frozen: a lesson written after this upgrade carries its own tags, so new lessons are not added here.
 */
export const UPSTREAM: Record<string, { recipe: Recipe; kinds: string }> = {
  '00-how-to-use': { recipe: 'app-tour', kinds: 'read read read do do read read do do do' },
  '01-email': { recipe: 'how-to', kinds: 'do do do do do do do do' },
  '02-save-progress': { recipe: 'how-to', kinds: 'read do do do do do read' },
  '03-passwords': { recipe: 'stay-safe', kinds: 'read do read read do read do' },
  '04-scams': { recipe: 'stay-safe', kinds: 'read read read do' },
  '05-first-ai-question': { recipe: 'how-to', kinds: 'read do do do' },
  '06-letter-photo': { recipe: 'how-to', kinds: 'read do do' },
  '07-family-message': { recipe: 'how-to', kinds: 'read do do do' },
  '08-part-photo': { recipe: 'how-to', kinds: 'read do' },
  '09-quote-invoice': { recipe: 'how-to', kinds: 'read do do' },
  '10-client-reply': { recipe: 'how-to', kinds: 'read do do' },
  '11-explain-document': { recipe: 'how-to', kinds: 'read do do' },
  '12-scam-check': { recipe: 'stay-safe', kinds: 'read do do do do do read' },
  '13-what-is-ai': { recipe: 'understand', kinds: 'read do read' },
  '14-ai-agents': { recipe: 'understand', kinds: 'read read read read read read read read' },
  '15-choose-ai': { recipe: 'understand', kinds: 'read read read read read read do do' },
  '16-chatgpt': { recipe: 'app-tour', kinds: 'do do do do do do do do' },
  '17-gemini': { recipe: 'app-tour', kinds: 'do do do do do do do do' },
  '18-claude': { recipe: 'app-tour', kinds: 'do do do do do do do do' },
  '19-copilot': { recipe: 'app-tour', kinds: 'do do do do do do do do' },
  '20-browser-extensions': { recipe: 'stay-safe', kinds: 'read read do do do do do do spot' },
  '21-ai-in-browser': { recipe: 'stay-safe', kinds: 'read do read read read read read read do do read' },
  '22-find-a-recipe': { recipe: 'how-to', kinds: 'do read read read spot spot read do' },
  '23-type-text': { recipe: 'how-to', kinds: 'do read read do do do do do do' },
  '24-take-photo': { recipe: 'how-to', kinds: 'read do do do' },
  '25-copy-paste': { recipe: 'how-to', kinds: 'read read read do do do do' },
  '26-buy-cinema-ticket': { recipe: 'how-to', kinds: 'read do do do do do do' },
  '27-bigger-text': { recipe: 'how-to', kinds: 'do do do do do' },
  '28-ask-ai-screen': { recipe: 'how-to', kinds: 'read do do do do do do do' },
  '29-confirm-on-phone': { recipe: 'how-to', kinds: 'read read do' },
  '30-fake-ads': { recipe: 'stay-safe', kinds: 'read do read' },
  '31-take-screenshot': { recipe: 'how-to', kinds: 'do do do do do' },
  '32-book-doctor': { recipe: 'how-to', kinds: 'read do do do read' },
  '33-free-space': { recipe: 'how-to', kinds: 'read do do do do do do do do' },
  '34-install-app': { recipe: 'how-to', kinds: 'read do do do do do do do' },
  '35-video-call': { recipe: 'how-to', kinds: 'read do do read' },
  '36-photo-backup': { recipe: 'how-to', kinds: 'read do do do do do do' },
  '37-connect-wifi': { recipe: 'how-to', kinds: 'read do do do do do' },
  '38-check-shop': { recipe: 'stay-safe', kinds: 'read do do do do do do' },
  '39-find-way': { recipe: 'how-to', kinds: 'read do do do do do do' },
  '40-translate-photo': { recipe: 'how-to', kinds: 'read do do do do' },
  '42-save-contact': { recipe: 'how-to', kinds: 'read do do do do' },
  '44-scan-qr': { recipe: 'how-to', kinds: 'read do do' },
};

/** The kinds of a lesson's steps from the table, or undefined when the lesson is not in it or its steps changed. */
export function upstreamKinds(id: string, steps: number): StepKind[] | undefined {
  const kinds = UPSTREAM[id]?.kinds.split(' ') as StepKind[] | undefined;
  return kinds && kinds.length === steps ? kinds : undefined;
}

/** The kind an old step gets when the table does not know it: the old tick decides. */
const fromConfirm = (confirm: unknown): StepKind => (confirm === false ? 'read' : 'do');

export interface MigratedLesson {
  text: string;
  /** The kinds came from `confirm:` (not from the table): a person should look at them. */
  guessed: boolean;
}

/** One lesson file with step kinds, or undefined when it has nothing to change (no front matter, no steps, or done already). */
export function migrateLesson(text: string, id: string): MigratedLesson | undefined {
  const parts = splitFrontMatter(text);
  if (!parts) return undefined;
  const doc = parseDocument(parts.front);
  const steps = doc.get('steps', true);
  const maps = isSeq(steps) ? steps.items.filter(isMap) : [];
  const recipe = doc.has('recipe') ? undefined : UPSTREAM[id]?.recipe;
  const done = maps.every((m) => m.has('kind') && !m.has('confirm'));
  if (done && !recipe) return undefined;
  if (done && recipe) return { text: setFrontMatter(text, { recipe }, 'minutes'), guessed: false };
  const table = upstreamKinds(id, maps.length);
  for (const [i, step] of maps.entries()) {
    const kind = (step.get('kind') as StepKind | undefined) ?? table?.[i] ?? fromConfirm(step.get('confirm'));
    step.delete('confirm');
    if (step.has('kind')) continue;
    const at = step.items.findIndex((p) => (p.key as { value?: unknown } | null)?.value === 'title');
    step.items.splice(at + 1, 0, doc.createPair('kind', kind));
  }
  const front = doc.toString({ lineWidth: 0, flowCollectionPadding: false });
  const migrated = `---\n${front}---\n${parts.body}`;
  return { text: recipe ? setFrontMatter(migrated, { recipe }, 'minutes') : migrated, guessed: !table };
}

export interface MigrateResult {
  /** "lt/01-email" … */
  changed: string[];
  /** Lessons whose kinds came from `confirm:`: look at every step. */
  guessed: string[];
}

export function migrateStepKinds(root = '.'): MigrateResult {
  const result: MigrateResult = { changed: [], guessed: [] };
  for (const lang of contentLangs(root)) {
    for (const id of lessonIds(lang, root)) {
      const file = lessonFile(lang, id, root);
      const text = readFileSync(file, 'utf8');
      const next = migrateLesson(text, id);
      if (!next || next.text === text) continue;
      writeFileSync(file, next.text);
      result.changed.push(`${lang}/${id}`);
      if (next.guessed) result.guessed.push(`${lang}/${id}`);
    }
  }
  return result;
}

/** `npm run migrate -- step-kinds` (scripts/migrate.ts). */
export function main() {
  const { changed, guessed } = migrateStepKinds();
  console.log(
    `migrate step-kinds: ${changed.length} lessons got step kinds and recipes${changed.length ? ` (${changed.join(', ')})` : ''}`,
  );
  if (guessed.length) {
    console.log(`  Kinds taken from the old confirm: lines (false → read, else → do), so look at each step of: ${guessed.join(', ')}.
  A step that shows an example to recognise (a scam message, a fake app) is spot; an idea or advice is read.`);
  }
  console.log(
    'Next: npm run lessons:check (a do step needs a picture that marks where to act; give your own lessons a recipe: docs/LESSONS.md#recipes)',
  );
}

if (import.meta.url === `file://${process.argv[1]}`) main();
