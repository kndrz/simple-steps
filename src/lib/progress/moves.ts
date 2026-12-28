/**
 * Step moves: saved progress names a step by its place in the lesson (1-based, devices.ts). When a
 * published lesson gets a step inserted, every later step gets a new number, and a learner who had
 * ticked old step 3 would see the new step 3 ticked. Each row below says where steps came in (or
 * went out), so the device's saved numbers move along with their steps, once.
 *
 * When to add a row: a step is inserted into, removed from or moved within a lesson that is live
 * (published on `main`), or a task is added at its end (no number moves then, and the server needs
 * nothing); CI fails a pull request that does so without one, or with rows or a migration
 * that don't match the change (scripts/step-moves-needed.ts). Add a row at the END with a new id (date
 * + what + lesson), and its line at the end of SHIPPED in tests/unit/step-moves-shipped.test.ts, which
 * fails when a listed row moves.
 * Never edit, reorder or reuse a row once it has shipped: devices remember the ids they applied, and
 * a changed row would never run again on them, or run twice under a new id. A lesson that was never
 * live needs no row. A move is a removal plus an insertion: the moved step's tick is lost, nothing is
 * ticked wrongly. A step that becomes a task (its kind turns `do`) or stops being one is taken out
 * and put back in by its row (`removed: [n], inserted: [n]`): a tick made before on that number is
 * lost, and a card printed before it does not count it among the tasks done (card.ts › tasksThen).
 * A task written once per device (`only:`) whose new version came in after the old one (the old
 * step kept its number, so its tick stayed with ONE device's version) gets a row that copies the
 * old tick and visit to the new version too (`copied`): a learner who finished the lesson on a
 * computer before it had a computer's own step still finds it finished there. A fork that keeps its
 * own version of such a lesson (without the change) deletes the row, and its line in SHIPPED, before
 * its first deploy.
 *
 * A lesson the learner had finished stays finished (decision 012): each row notes the steps it
 * brings in (`added`, types.ts), and those are not asked for. Lessons rewritten before devices noted
 * them: noteAdded.
 *
 * Where it runs: the device store (local.ts) applies the rows a device has not applied yet when it
 * reads the storage (steps seen, ticks and the times of the ticks), and a device that starts today
 * records every id at once (its numbers are already the new ones). A printed card names how many
 * rows it follows (its revision, "v4~m8~…", card.ts); restoring it applies the rows after those
 * (older cards: the rows the site had while it printed them, card.ts › LEGACY_APPLIED). The sync
 * server doesn't know the rows. The two safety rows are safe there: the server kept no ticks
 * before them (migration 1766220000_ticks_not_visits dropped its old step rows). A LATER row for a
 * lesson learners can tick needs more in the same pull request: a server migration that renumbers
 * that lesson's step rows (server/pb_migrations), or a synced tick comes back on its old number.
 * Every new row also raises `STEP_REVISION` in server/pb_hooks/lib/core.js to the number of rows
 * (a unit test fails until it does): a site and a server built from different trees refuse to sync
 * (409, review O-19) instead of storing ticks under each other's numbers.
 * The simple rows have theirs: 1766300000_simple_steps_out; lesson 21's row 1766400000_clear_ai_off_read, lessons 9, 10, 11 and 22's 1766400100_clear_device_steps, lessons 23 and 25's 1766500000_clear_computer_steps; the
 * `copied` rows' 1766600000_twin_ticks (it adds the copied tick rows); lesson 28's row (both at once)
 * 1766700000_computer_ask_28; the pattern rows' 1766800000_pattern_00_12 and lesson 26's 1766800100_pattern_26; batch 1's 1766800150_rework_25_05; batch 2's 1766800200_rework_batch2; lesson 28's rework 1766800800_rework_28; lesson 21's walk row 1766801100_walk_21; lessons 12 and 26 per device, 1766801200_devices_12_26; lesson 28 per phone, 1766801300_devices_28; batch 3's 1766800300_rework_batch3; batch 4's 1766800400_rework_batch4; lessons 33 and 35, 1766801500_walk_33_35; lesson 25's copy step per device, 1766801700_devices_25; the computer steps of lessons 5, 11 and 31, 1766801400_computer_steps; batch 5's 1766800500_rework_batch5; lessons 17, 18 and 19's own step, 1766801600_own_17_18_19; batch 6a's 1766800600_rework_batch6a; lesson 23 per computer, 1766801800_devices_23; lesson 05 per device, 1766802000_devices_05; lesson 72's walk, 1766802100_walk_72; batch 6b's 1766800700_rework_batch6b; lesson 80's walk, 1766802280_walk_80; the small-phone walk's lessons 6, 8, 11 and 72, 1766802400_walk320; the small-phone drawings' lessons 7, 9, 10, 13, 22 and 53, 1766802500_draw320; lesson 145's computer steps, 1766802600_devices_145; lesson 5's first task, 1766802700_ai_first_05.
 *
 * Pure: no storage, no clock.
 */
import type { LessonProgress, ProgressData } from './types';

export interface StepMove {
  /** Never changes once shipped: devices store it ("2026-12-safety-10"). */
  id: string;
  lesson: string;
  /** Steps that went out, by their number BEFORE this move, ascending. */
  removed?: readonly number[];
  /** Steps that came in, by their number AFTER this move, ascending. */
  inserted: readonly number[];
  /**
   * `[from, to]`, by numbers after this move: step `to` gets step `from`'s visit, tick and tick time
   * (another device's version of the same task, see above). A tick or untick `to` already has stays.
   */
  copied?: readonly (readonly [number, number])[];
}

export const STEP_MOVES: readonly StepMove[] = [
  // Names and numbers come out before a message goes to AI (review finding 2).
  { id: '2026-12-safety-10', lesson: '10-client-reply', inserted: [2] },
  { id: '2026-12-safety-12', lesson: '12-scam-check', inserted: [3] },
  // The cover-up steps go again: lessons stay simple (owner 2026-12-21).
  { id: '2026-12-simple-06', lesson: '06-letter-photo', removed: [1], inserted: [] },
  { id: '2026-12-simple-10', lesson: '10-client-reply', removed: [2], inserted: [] },
  { id: '2026-12-simple-11', lesson: '11-explain-document', removed: [1], inserted: [] },
  { id: '2026-12-simple-12', lesson: '12-scam-check', removed: [3], inserted: [] },
  { id: '2026-12-simple-08', lesson: '08-part-photo', removed: [6], inserted: [] },
  { id: '2026-12-simple-09', lesson: '09-quote-invoice', removed: [1], inserted: [] },
  // Lesson 21: Edge's switch gets a step to read of its own (9) before the one task "Switch it off"
  // (10, the old 9, in any browser: its tick moves with it). Two tasks, one per browser, could never
  // both be ticked (outside review of clarity round 4, 21.9).
  { id: '2026-12-clear-21', lesson: '21-ai-in-browser', inserted: [9] },
  // Lessons 9 and 10: copying AI's text is a step of its own (in the AI's tab), before pasting and
  // sending it (in the email or messaging app), written once for phones (the old step's place: it
  // keeps its tick) and once for computers (outside review of clarity round 4, 9.5 and 10.6).
  { id: '2026-12-clear-09', lesson: '09-quote-invoice', inserted: [5, 7] },
  { id: '2026-12-clear-10', lesson: '10-client-reply', inserted: [6, 8] },
  // Lesson 11 step 1 and lesson 22 step 5 get a computer's and a phone's own version: the new entry
  // comes after the old one, which keeps its number (outside review of clarity round 4, 11.1, 22.5).
  { id: '2026-12-clear-11', lesson: '11-explain-document', inserted: [2] },
  { id: '2026-12-clear-22', lesson: '22-find-a-recipe', inserted: [6] },
  // Lessons 23 and 25: each task is written once for phones (the old step: it keeps its number and
  // tick) and once for computers, right after it, with a computer's own picture (outside review of
  // clarity round 6: a computer saw only phones).
  { id: '2026-12-clear-23', lesson: '23-type-text', inserted: [5, 7, 9] },
  { id: '2026-12-clear-25', lesson: '25-copy-paste', inserted: [3, 5, 7] },
  // The rows above left a task's old tick on the phone's version only: a learner who had finished
  // lesson 9, 10, 11, 23 or 25 on a computer found the computer's version of the task unticked. The
  // tick (and visit) now goes to the computer's version too (outside review of clarity round 7).
  { id: '2026-12-twins-09', lesson: '09-quote-invoice', inserted: [], copied: [[6, 7]] },
  { id: '2026-12-twins-10', lesson: '10-client-reply', inserted: [], copied: [[7, 8]] },
  { id: '2026-12-twins-11', lesson: '11-explain-document', inserted: [], copied: [[1, 2]] },
  {
    id: '2026-12-twins-23',
    lesson: '23-type-text',
    inserted: [],
    copied: [
      [4, 5],
      [6, 7],
      [8, 9],
    ],
  },
  {
    id: '2026-12-twins-25',
    lesson: '25-copy-paste',
    inserted: [],
    copied: [
      [2, 3],
      [4, 5],
      [6, 7],
    ],
  },
  // Lesson 28 step 3 (ask what to press) gets a computer's own version with a computer's drawing,
  // right after the phone's (which keeps its number, 7); the old tick goes to both (review of lane
  // ss-new-topics-a: a computer saw a phone).
  { id: '2026-12-computer-28', lesson: '28-ask-ai-screen', inserted: [8], copied: [[7, 8]] },
  // One key, Continue (2026-12-23): lesson 0's step 3, the "I did it" box, becomes a step to read
  // (the circles); lesson 12 is a new lesson in the See, Do, Your own, Test pattern, every old step out.
  { id: '2026-12-pattern-00', lesson: '00-how-to-use', removed: [3], inserted: [3] },
  { id: '2026-12-pattern-12', lesson: '12-scam-check', removed: [1, 2, 3, 4, 5, 6, 7], inserted: [1, 2, 3, 4] },
  // Lesson 26 in the same pattern: see it, practise, the real site, ask AI, do what it says (every old step goes).
  { id: '2026-12-pattern-26', lesson: '26-buy-cinema-ticket', removed: [1, 2, 3, 4, 5, 6, 7, 8], inserted: [1, 2, 3, 4, 5] },
  // Batch 1 of the rework (2026-12-24): lessons 25 and 05 rewritten whole, every old step out.
  { id: '2026-12-rework-25', lesson: '25-copy-paste', removed: [1, 2, 3, 4, 5, 6, 7], inserted: [1, 2, 3, 4, 5, 6] },
  { id: '2026-12-rework-05', lesson: '05-first-ai-question', removed: [1, 2, 3, 4, 5], inserted: [1, 2, 3, 4] },
  // Batch 2 (2026-12-24): lessons 24, 06, 08 and 11 rewritten whole.
  { id: '2026-12-rework-24', lesson: '24-take-photo', removed: [1, 2, 3, 4, 5], inserted: [1, 2, 3, 4] },
  { id: '2026-12-rework-06', lesson: '06-letter-photo', removed: [1, 2, 3, 4, 5], inserted: [1, 2, 3] },
  { id: '2026-12-rework-08', lesson: '08-part-photo', removed: [1, 2, 3, 4, 5], inserted: [1, 2] },
  { id: '2026-12-rework-11', lesson: '11-explain-document', removed: [1, 2, 3, 4, 5, 6, 7], inserted: [1, 2, 3] },
  // Lesson 28 (2026-12-24) rewritten whole: see, take the screenshot, show it to AI (a phone's and a
  // computer's own version), your own screen (the same).
  { id: '2026-12-rework-28', lesson: '28-ask-ai-screen', removed: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], inserted: [1, 2, 3, 4, 5, 6] },
  { id: '2026-12-walk-21', lesson: '21-ai-in-browser', removed: [9], inserted: [9] },
  // Lessons 12 and 26 per device (beginner walk, 2026-12-24: a computer saw only phones). Lesson 12: step 2 gets a
  // computer's version (3) after the phones' (2); step 3, now Android's (4), gets an iPhone's (5) and a computer's (6).
  // Lesson 26: step 4, now Android's, gets an iPhone's (5) and a computer's (6). The old tick goes to each version.
  {
    id: '2026-12-devices-12',
    lesson: '12-scam-check',
    inserted: [3, 5, 6],
    copied: [
      [2, 3],
      [4, 5],
      [4, 6],
    ],
  },
  {
    id: '2026-12-devices-26',
    lesson: '26-buy-cinema-ticket',
    inserted: [5, 6],
    copied: [
      [4, 5],
      [4, 6],
    ],
  },
  // Lesson 28 per phone (beginner walk round 4, 2026-12-24: Android was told about iPhone, with two phones in one
  // picture). Steps 3 and 5 become Android's; each gets an iPhone's version right after it (4 and 7). The tick goes to both.
  {
    id: '2026-12-devices-28',
    lesson: '28-ask-ai-screen',
    inserted: [4, 7],
    copied: [
      [3, 4],
      [6, 7],
    ],
  },
  // Batch 3 (2026-12-24): lessons 07, 13, 09 and 10 rewritten whole.
  { id: '2026-12-rework-07', lesson: '07-family-message', removed: [1, 2, 3, 4, 5], inserted: [1, 2, 3, 4] },
  { id: '2026-12-rework-13', lesson: '13-what-is-ai', removed: [1, 2, 3, 4, 5, 6, 7, 8, 9], inserted: [1, 2, 3] },
  { id: '2026-12-rework-09', lesson: '09-quote-invoice', removed: [1, 2, 3, 4, 5, 6, 7, 8], inserted: [1, 2, 3] },
  { id: '2026-12-rework-10', lesson: '10-client-reply', removed: [1, 2, 3, 4, 5, 6, 7, 8], inserted: [1, 2, 3] },
  // Batch 4 (2026-12-24): lessons 04, 30 and 29 rewritten whole.
  { id: '2026-12-rework-04', lesson: '04-scams', removed: [1, 2, 3, 4, 5, 6, 7, 8], inserted: [1, 2, 3, 4] },
  { id: '2026-12-rework-30', lesson: '30-fake-ads', removed: [1, 2, 3, 4, 5], inserted: [1, 2, 3] },
  { id: '2026-12-rework-29', lesson: '29-confirm-on-phone', removed: [1, 2, 3, 4, 5, 6], inserted: [1, 2, 3] },
  // Lesson 33 (beginner walk round 8, 2026-12-24): emptying the trash (6, 7) goes to the end (8, 9), so removing an app
  // moves up (6, 7) with its tick. Lesson 35: step 4, for the next call, is a step to read now.
  { id: '2026-12-walk-33', lesson: '33-free-space', removed: [6, 7], inserted: [8, 9] },
  { id: '2026-12-walk-35', lesson: '35-video-call', removed: [4], inserted: [4] },
  // Lesson 25's copy step per device (review of the device question, 2026-12-24): step 2 becomes the phones' (each
  // device's way to copy, drawn, the message to copy on the page), and a computer's version comes right after it (3).
  // A step to read: no tick to copy.
  { id: '2026-12-devices-25', lesson: '25-copy-paste', inserted: [3] },
  // A computer's own steps (beginner walk 2026-12-24: a computer learner got phone steps): lesson 5's
  // paste, lesson 11's paste and own contract, lesson 31's "see your screenshot" for Windows and Mac.
  // Each comes right after the phone's version and gets its tick.
  { id: '2026-12-computer-05', lesson: '05-first-ai-question', inserted: [3], copied: [[2, 3]] },
  {
    id: '2026-12-computer-11',
    lesson: '11-explain-document',
    inserted: [3, 5],
    copied: [
      [2, 3],
      [4, 5],
    ],
  },
  {
    id: '2026-12-computer-31',
    lesson: '31-take-screenshot',
    inserted: [6, 7],
    copied: [
      [5, 6],
      [5, 7],
    ],
  },
  // Batch 5 (2026-12-24): lessons 01, 03, 16, 17, 18 and 19 rewritten whole.
  { id: '2026-12-rework-01', lesson: '01-email', removed: [1, 2, 3, 4, 5, 6, 7, 8], inserted: [1, 2, 3, 4, 5] },
  { id: '2026-12-rework-03', lesson: '03-passwords', removed: [1, 2, 3, 4, 5, 6, 7], inserted: [1, 2, 3] },
  { id: '2026-12-rework-16', lesson: '16-chatgpt', removed: [1, 2, 3, 4, 5, 6, 7, 8], inserted: [1, 2, 3, 4] },
  { id: '2026-12-rework-17', lesson: '17-gemini', removed: [1, 2, 3, 4, 5, 6, 7, 8], inserted: [1, 2, 3] },
  { id: '2026-12-rework-18', lesson: '18-claude', removed: [1, 2, 3, 4, 5, 6, 7, 8], inserted: [1, 2, 3] },
  { id: '2026-12-rework-19', lesson: '19-copilot', removed: [1, 2, 3, 4, 5, 6, 7, 8], inserted: [1, 2, 3] },
  // Lessons 17, 18 and 19 (review of PR 120, S1): a "Your own" step at the end (4), in the same chat. Nothing moves.
  { id: '2026-12-step4-17', lesson: '17-gemini', inserted: [4] },
  { id: '2026-12-step4-18', lesson: '18-claude', inserted: [4] },
  { id: '2026-12-step4-19', lesson: '19-copilot', inserted: [4] },
  // Batch 6a (2026-12-24): lessons 27 and 22 rewritten whole.
  { id: '2026-12-rework-27', lesson: '27-bigger-text', removed: [1, 2, 3, 4, 5], inserted: [1, 2, 3, 4] },
  { id: '2026-12-rework-22', lesson: '22-find-a-recipe', removed: [1, 2, 3, 4, 5, 6, 7, 8], inserted: [1, 2, 3, 4, 5, 6] },
  // Lesson 23: the computer's "open a place to type" step was one for Windows, Mac and Chromebook, with
  // Windows' Start button first and the others in one line after it (computer walk, 2026-12-24). Windows keeps
  // the step (5); a Mac's (6) and a Chromebook's (7) come in after it, each with its own drawing. The old tick goes to both.
  {
    id: '2026-12-devices-23',
    lesson: '23-type-text',
    inserted: [6, 7],
    copied: [
      [5, 6],
      [5, 7],
    ],
  },
  // Lesson 05 (beginner walk, round 20): "Write: Shorter" (4) and "Your own" (5 → 6) each get a computer's
  // version right after the phone's (5 and 7), with a computer's drawing and Enter. The old tick goes to both.
  {
    id: '2026-12-devices-05',
    lesson: '05-first-ai-question',
    inserted: [5, 7],
    copied: [
      [4, 5],
      [6, 7],
    ],
  },
  // Lesson 72 (independent walk, 2026-12-25): "how long" (3) splits per phone: Android's keeps 3 and adds the
  // person, an iPhone's comes in as 4, so "stop" goes from 4 to 5. The old tick of 3 goes to both.
  { id: '2026-12-walk-72', lesson: '72-share-location', inserted: [4], copied: [[3, 4]] },
  // Batch 6, second half (2026-12-24): lessons 23 and 20 rewritten whole. Lesson 23 had 11 steps after
  // 2026-12-devices-23; now 6, 4 on each device (the practice first).
  { id: '2026-12-rework-23', lesson: '23-type-text', removed: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], inserted: [1, 2, 3, 4, 5, 6] },
  { id: '2026-12-rework-20', lesson: '20-browser-extensions', removed: [1, 2, 3, 4, 5, 6, 7, 8, 9], inserted: [1, 2, 3] },
  // Lesson 80 (small-phone walk, 2026-12-26): "Open security" (1) splits per phone: Android's keeps 1, an
  // iPhone's comes in as 2, so the later steps go from 2 and 3 to 3 and 4. The old tick of 1 goes to both.
  { id: '2026-12-walk-80', lesson: '80-two-step', inserted: [2], copied: [[1, 2]] },
  // Small-phone walk (2026-12-26): the photo step of lessons 6, 8 and 11 and lesson 72's stop step are written
  // per phone. Android's keeps the old number, an iPhone's comes in right after it and gets the old tick too.
  { id: '2026-12-walk320-06', lesson: '06-letter-photo', inserted: [3], copied: [[2, 3]] },
  { id: '2026-12-walk320-08', lesson: '08-part-photo', inserted: [3], copied: [[2, 3]] },
  { id: '2026-12-walk320-11', lesson: '11-explain-document', inserted: [5], copied: [[4, 5]] },
  { id: '2026-12-walk320-72', lesson: '72-share-location', inserted: [6], copied: [[5, 6]] },
  // Small-phone drawings (2026-12-26): the paste step of lessons 7, 9, 10 (twice) and 13 and the search step of
  // lesson 22 are written per device, phones first, computers right after; lesson 53's first phone step splits per
  // phone. The new step gets the old tick too.
  { id: '2026-12-devices-07', lesson: '07-family-message', inserted: [3], copied: [[2, 3]] },
  { id: '2026-12-devices-09', lesson: '09-quote-invoice', inserted: [3], copied: [[2, 3]] },
  {
    id: '2026-12-devices-10',
    lesson: '10-client-reply',
    inserted: [3, 5],
    copied: [
      [2, 3],
      [4, 5],
    ],
  },
  { id: '2026-12-devices-13', lesson: '13-what-is-ai', inserted: [3], copied: [[2, 3]] },
  { id: '2026-12-devices-22', lesson: '22-find-a-recipe', inserted: [3], copied: [[2, 3]] },
  { id: '2026-12-devices-53', lesson: '53-find-download', inserted: [3], copied: [[2, 3]] },
  // Lesson 145 (2026-12-27): steps 3 and 4 are written per device, phones first, a computer's version right after
  // each (4 and 6), so the copy step goes from 4 to 5. Each new step gets the old tick too.
  {
    id: '2026-12-devices-145',
    lesson: '145-cv-with-ai',
    inserted: [4, 6],
    copied: [
      [3, 4],
      [5, 6],
    ],
  },
  // Lesson 5 opens "Start here" (decision 013, AI first, 2026-12-28): step 1, the example to read, is a task now
  // (send a question in a drawn AI chat), so a tick made before on step 1 goes.
  { id: '2026-12-ai-first-05', lesson: '05-first-ai-question', removed: [1], inserted: [1] },
];

/** One step number after a move, or null when its step went out. */
function moved(n: number, move: StepMove): number | null {
  const removed = move.removed ?? [];
  if (removed.includes(n)) return null;
  let m = n - removed.filter((r) => r < n).length;
  for (const p of move.inserted) if (m >= p) m++;
  return m;
}

function movedAll(steps: readonly number[], move: StepMove): number[] {
  const out = new Set<number>();
  for (const n of steps) {
    const m = moved(n, move);
    if (m !== null) out.add(m);
  }
  return [...out].sort((a, b) => a - b);
}

/**
 * One lesson's progress with its seen and ticked steps (and tick times) renumbered by `move`. A
 * lesson whose end was reached notes the steps that come in now (`added`): the learner is not asked
 * for them, so a lesson finished stays finished when it is rewritten (state.ts › lessonStatus).
 */
export function moveLesson(progress: LessonProgress, move: StepMove): LessonProgress {
  const next: LessonProgress = { ...progress, seenSteps: movedAll(progress.seenSteps ?? [], move) };
  if (progress.doneSteps) next.doneSteps = movedAll(progress.doneSteps, move);
  if (progress.tickedAt) {
    // A tick's time moves with its tick (a time without a tick is a tick taken away: it moves too).
    const times: Record<string, string> = {};
    for (const [step, at] of Object.entries(progress.tickedAt)) {
      const m = /^\d+$/.test(step) ? moved(Number(step), move) : null;
      if (m !== null) times[m] = at;
    }
    next.tickedAt = times;
  }
  if (progress.finishedAt) {
    const added = new Set([...movedAll(progress.added ?? [], move), ...move.inserted]);
    // Another device's version of a step (`copied`) is as new to the learner as the step itself.
    for (const [from, to] of move.copied ?? []) {
      if (added.has(from)) added.add(to);
      else added.delete(to);
    }
    if (added.size) next.added = [...added].sort((a, b) => a - b);
    else delete next.added;
  }
  return move.copied?.length ? copyTwins(next, move.copied) : next;
}

/** `progress` with each `[from, to]` of `pairs` copied: the visit, and the tick and its time unless `to` has its own. */
function copyTwins(progress: LessonProgress, pairs: readonly (readonly [number, number])[]): LessonProgress {
  const seen = new Set(progress.seenSteps);
  const done = new Set(progress.doneSteps ?? []);
  const times: Record<string, string> = { ...progress.tickedAt };
  for (const [from, to] of pairs) {
    if (seen.has(from)) seen.add(to);
    if (done.has(to) || times[to] !== undefined) continue;
    if (done.has(from)) done.add(to);
    const at = times[from];
    if (at !== undefined) times[to] = at;
  }
  const sorted = (s: Set<number>) => [...s].sort((a, b) => a - b);
  const next: LessonProgress = { ...progress, seenSteps: sorted(seen) };
  if (progress.doneSteps) next.doneSteps = sorted(done);
  if (progress.tickedAt) next.tickedAt = times;
  return next;
}

/** The moves of `moves` whose id is not in `applied`, in table order. */
export function pendingMoves(applied: readonly string[] | undefined, moves: readonly StepMove[] = STEP_MOVES): StepMove[] {
  return moves.filter((m) => !applied?.includes(m.id));
}

/** `data` after every move of `moves` not in `applied` (a copy; lessons without a move stay as they were). */
export function applyMoves(
  data: ProgressData,
  applied: readonly string[] | undefined,
  moves: readonly StepMove[] = STEP_MOVES,
): ProgressData {
  const lessons = { ...data.lessons };
  for (const move of pendingMoves(applied, moves)) {
    const progress = lessons[move.lesson];
    if (progress) lessons[move.lesson] = moveLesson(progress, move);
  }
  return { ...data, lessons };
}

/** Before this moment the live site moved steps without noting what came in: the last whole rewrite was live by then. */
const NOTED_SINCE = '2026-12-26T12:00:00.000Z';

/**
 * `data` with the steps that came into its finished lessons while devices did not note them yet
 * (`added`, moveLesson). From 23 to 26 December 2026 twenty-six lessons were rewritten whole, and a
 * learner who had finished one found it at "Reached the end", 0 tasks done. So a lesson finished
 * before NOTED_SINCE gets every step that the rows this device follows (`applied`) brought in.
 * Pure, and `data` itself when there is nothing to note, so it can run on every read.
 */
export function noteAdded(
  data: ProgressData,
  applied: readonly string[] | undefined,
  moves: readonly StepMove[] = STEP_MOVES,
): ProgressData {
  let lessons: ProgressData['lessons'] | undefined;
  for (const [id, l] of Object.entries(data.lessons)) {
    if (!l.finishedAt || l.added || l.finishedAt >= NOTED_SINCE) continue;
    let replay: LessonProgress = { seenSteps: [], finishedAt: l.finishedAt, updatedAt: l.updatedAt };
    for (const move of moves) if (move.lesson === id && applied?.includes(move.id)) replay = moveLesson(replay, move);
    if (!replay.added) continue;
    lessons ??= { ...data.lessons };
    lessons[id] = { ...l, added: replay.added };
  }
  return lessons ? { ...data, lessons } : data;
}
