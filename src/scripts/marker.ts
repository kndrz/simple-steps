/**
 * The amber key of a step, put where src/lib/marker.ts › markerKey says: read what the step has and
 * what is done from the page, then make that one key amber and the others plain. Called once the
 * step's scripts have run (src/scripts/player.ts) and again after each thing that changes it: the
 * practice finished or started again (try-it.ts), the words copied (prompt-copy.ts), the Open key
 * pressed (open-link.ts), the screenshot shown (proof.ts), the box pressed or written in (did-it.ts).
 * Without JavaScript Player.astro's own classes stay (and base.css's `data-amber-without-js`).
 */
import { markerKey, type StepTasks } from '../lib/marker';

/** A box to write in (PracticeField.astro) counts once pressed or written in (did-it.ts). */
export function boxUsed(box: HTMLTextAreaElement): boolean {
  return box.hasAttribute('data-used') || box.value.trim() !== box.defaultValue.trim();
}

/** The step's own Copy key, in sight (a phone's words read on a computer have none: prompt-copy.ts). */
const copyKey = (doc: ParentNode) => doc.querySelector<HTMLElement>('.player-say [data-prompt-copy]:not([hidden])');
/** The step's own Open key, wherever it stands (under the words, or under "Practice finished": try-it.ts). */
const openKey = (doc: ParentNode) => doc.querySelector<HTMLElement>('[data-open-site] [data-open]');

/** What the step has to do and what is done, read from the page. */
export function stepTasks(doc: ParentNode = document): StepTasks {
  const tasks: StepTasks = {};
  const tries = [...doc.querySelectorAll<HTMLElement>('[data-try]:not([hidden])')];
  if (tries.length) tasks.practice = tries.every((p) => 'tryFinished' in p.dataset && !('tryAgain' in p.dataset));
  const copy = copyKey(doc);
  if (copy) tasks.copy = copy.closest<HTMLElement>('[data-prompt]')?.dataset.state === 'copied';
  const open = openKey(doc);
  // An Open key for a phone, read on a computer (open-link.ts): the site is opened on the phone, not here.
  if (open && !('notHere' in open.dataset)) tasks.open = 'pressed' in open.dataset;
  const proof = doc.querySelector<HTMLElement>('[data-proof]:not([hidden])');
  if (proof) tasks.proof = proof.classList.contains('is-shown');
  const boxes = [...doc.querySelectorAll<HTMLTextAreaElement>('.practice-field textarea')];
  if (boxes.length) tasks.box = boxes.every(boxUsed);
  return tasks;
}

/** Make the one key to press next amber (or none, while a practice, a box or a screenshot comes first). */
export function updateMarker(doc: ParentNode = document) {
  const key = markerKey(stepTasks(doc));
  copyKey(doc)?.classList.toggle('button-secondary', key !== 'copy');
  openKey(doc)?.classList.toggle('button-secondary', key !== 'open');
  doc.querySelector('.player-nav [rel="next"]')?.classList.toggle('button-secondary', key !== 'next');
}
