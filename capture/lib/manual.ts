/**
 * Lessons whose screens only a person can capture (another company's app that turns scripts
 * away, or needs an account): the script writes one "picture coming" card in the lesson's
 * language, and capture/manual/<lesson-id>.md lists the screens for a person.
 */
import { readLesson } from '../../scripts/lib/lessons.ts';
import type { Capture } from './session.ts';

/** The card's file name, the same in every language: public/media/<lang>/<lesson-id>/coming.webp */
export const COMING = 'coming';

/** Write the "picture coming" card, unless no step of this language's lesson points at it any more. */
export async function pictureComing(cap: Capture, why: string): Promise<void> {
  const steps = (readLesson(cap.lang, cap.lessonId).data as { steps?: { image?: { src?: string } }[] }).steps ?? [];
  const src = `media/${cap.lang}/${cap.lessonId}/${COMING}.webp`;
  if (!steps.some((s) => s.image?.src === src)) {
    cap.notes.push(`no step points at ${src}: every picture of this lesson is in place, nothing to write`);
    return;
  }
  await cap.placeholder(COMING, `${why}: see capture/manual/${cap.lessonId}.md`);
}
