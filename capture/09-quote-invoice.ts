/**
 * Lesson 9, "Write a price quote or invoice text for a client": every picture is a wordless drawing shared by all languages
 * (public/media/shared/), the AI app included: a generic one, with no company's screen. So there
 * is nothing to capture per language. A person may replace a drawing with a real screenshot of
 * the app (a phone, the app and a signed-in test account): capture/manual/09-quote-invoice.md.
 * The script exists so that `npm run capture -- --lang <code> --lesson 09-quote-invoice` works
 * like for any other lesson.
 */
import type { Capture } from './lib/session.ts';

export default async function capture(cap: Capture) {
  cap.notes.push('nothing to capture: every picture is a wordless drawing in public/media/shared/');
}
