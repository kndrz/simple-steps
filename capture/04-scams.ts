/**
 * Lesson 4, "Spotting scams": every picture is a wordless drawing shared by all languages
 * (public/media/shared/safety/), so there is nothing to capture per language. The script exists
 * so that `npm run capture -- --lang <code> --lesson 04-scams` works like for any other lesson.
 */
import type { Capture } from './lib/session.ts';

export default async function capture(cap: Capture) {
  cap.notes.push('nothing to capture: every picture is a wordless drawing in public/media/shared/safety/');
}
