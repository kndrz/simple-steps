/**
 * The marker (docs/DESIGN.md, "The marker"): on a step, which key is the amber one, the one thing to
 * press next. One rule for every step (design council 2026-12-30, player finding 1):
 * a practice ("Try it") or a box to write in comes first, and while it is not finished nothing in the
 * step's own keys is amber (the practice's keys are never amber); then the walk 1 Copy, 2 Open, then
 * Next. A screenshot to show (`proof`) keeps its own key (src/scripts/proof.ts) and Next waits for it.
 * Nothing is locked: a plain Next goes on all the same, it only counts nothing (src/scripts/did-it.ts).
 *
 * Each task the step has is `true` once done, `false` while not; a task the step has not (or one that
 * cannot be done here, as Copy on a computer for a phone's step) is left out.
 */
export interface StepTasks {
  /** "Try it": finished to its end (and not being practised again). */
  practice?: boolean;
  /** The step's words to copy: copied. */
  copy?: boolean;
  /** "Open gmail.com": pressed. */
  open?: boolean;
  /** "See your own screenshot": a picture shown. */
  proof?: boolean;
  /** A box to write in: pressed, or something written in it. */
  box?: boolean;
}

/** `none`: no amber key among the step's own (a practice or a box to finish first, or a screenshot to pick). */
export type MarkerKey = 'copy' | 'open' | 'next' | 'none';

export function markerKey(tasks: StepTasks): MarkerKey {
  if (tasks.practice === false) return 'none';
  if (tasks.copy === false) return 'copy';
  if (tasks.open === false) return 'open';
  if (tasks.proof === false || tasks.box === false) return 'none';
  return 'next';
}
