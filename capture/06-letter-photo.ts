/**
 * Lesson 6, "Photo of a letter: ask AI": every picture is a wordless drawing shared by all
 * languages (public/media/shared/ai/): a covered letter, a phone above a sheet, a generic AI app.
 * So there is nothing to capture per language. A person may replace a drawing with a real picture:
 * capture/manual/06-letter-photo.md. The script exists so that
 * `npm run capture -- --lang <code> --lesson 06-letter-photo` works like for any other lesson.
 */
import type { Capture } from './lib/session.ts';

export default async function capture(cap: Capture) {
  cap.notes.push('nothing to capture: every picture is a wordless drawing in public/media/shared/ai/');
}
