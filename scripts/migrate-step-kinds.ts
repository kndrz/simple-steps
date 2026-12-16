#!/usr/bin/env node
/**
 * One-time upgrade to step kinds (docs/LESSONS.md, "Step kinds"), for forks and branches from
 * before them:
 *
 *   npm run migrate:step-kinds
 *
 * Every step gets `kind:` (do, read or spot) right under its `title:`, and the old `confirm:` line
 * goes (the "I did it" tick now follows the kind: only a `do` step has it).
 * - A lesson of this project (by id, table UPSTREAM below) gets the kinds of its steps from the
 *   table, chosen by hand for every step, as long as it still has as many steps as the table.
 * - Any other lesson (a fork's own, or one whose steps changed) gets them from `confirm:`:
 *   `confirm: false` → read, anything else → do. The summary lists these lessons: look at each
 *   step, make a step that shows an example to recognise `spot`, and run npm run lessons:check
 *   (a `do` step needs a picture that marks where to act).
 * Comments, text and formatting of everything else stay as they are. Safe to run twice: a lesson
 * whose steps all have `kind:` and none has `confirm:` is done. Lessons only: practice.yaml does
 * not change.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { isMap, isSeq, parseDocument } from 'yaml';
import type { StepKind } from '../src/lib/schema.ts';
import { contentLangs, lessonFile, lessonIds, splitFrontMatter } from './lib/lessons.ts';

/**
 * The steps of this project's lessons, one kind per step in order (the same in every language).
 * Chosen by hand on 2026-12-16 from what each step asks of the learner: do = they act on their
 * device or on paper now; read = an idea, a fact or advice for later; spot = an example to
 * recognise, its signs marked in the picture.
 */
export const UPSTREAM: Record<string, string> = {
  '00-how-to-use': 'read read do do do read read',
  '01-email': 'do do do do do do do do',
  '02-save-progress': 'read do do do do do read',
  '03-passwords': 'read do read do do read read',
  '04-scams': 'read spot spot read spot spot spot read',
  '05-first-ai-question': 'do do do do do',
  '06-letter-photo': 'do do do do do do',
  '07-family-message': 'do do do do do',
  '08-part-photo': 'do do do do do do',
  '09-quote-invoice': 'do do do do do do read',
  '10-client-reply': 'do do do do do do',
  '11-explain-document': 'do do do do do do read',
  '12-scam-check': 'read do do do do do read',
  '13-what-is-ai': 'read read read read read read do read read',
  '14-ai-agents': 'read read read read read read read read',
  '15-choose-ai': 'read read read read read read do',
  '16-chatgpt': 'do do do do do do do do',
  '17-gemini': 'do do do do do do do do',
  '18-claude': 'do do do do do do do do',
  '19-copilot': 'do do do do do do do do',
  '20-browser-extensions': 'read read do do do do do do spot',
  '21-ai-in-browser': 'read do read read read read read read do read',
  '22-find-a-recipe': 'do do do spot do do do',
};

/** The kinds of a lesson's steps from the table, or undefined when the lesson is not in it or its steps changed. */
export function upstreamKinds(id: string, steps: number): StepKind[] | undefined {
  const kinds = UPSTREAM[id]?.split(' ') as StepKind[] | undefined;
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
  if (!isSeq(steps)) return undefined;
  const maps = steps.items.filter(isMap);
  const done = maps.every((m) => m.has('kind') && !m.has('confirm'));
  if (done) return undefined;
  const table = upstreamKinds(id, maps.length);
  for (const [i, step] of maps.entries()) {
    const kind = (step.get('kind') as StepKind | undefined) ?? table?.[i] ?? fromConfirm(step.get('confirm'));
    step.delete('confirm');
    if (step.has('kind')) continue;
    const at = step.items.findIndex((p) => (p.key as { value?: unknown } | null)?.value === 'title');
    step.items.splice(at + 1, 0, doc.createPair('kind', kind));
  }
  const front = doc.toString({ lineWidth: 0, flowCollectionPadding: false });
  return { text: `---\n${front}---\n${parts.body}`, guessed: !table };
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

if (import.meta.url === `file://${process.argv[1]}`) {
  const { changed, guessed } = migrateStepKinds();
  console.log(`migrate:step-kinds: ${changed.length} lessons got step kinds${changed.length ? ` (${changed.join(', ')})` : ''}`);
  if (guessed.length) {
    console.log(`  Kinds taken from the old confirm: lines (false → read, else → do), so look at each step of: ${guessed.join(', ')}.
  A step that shows an example to recognise (a scam message, a fake app) is spot; an idea or advice is read.`);
  }
  console.log('Next: npm run lessons:check (a do step needs a picture that marks where to act; docs/LESSONS.md#step-kinds)');
}
