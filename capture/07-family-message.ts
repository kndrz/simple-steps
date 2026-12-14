/**
 * Lesson 7, "A message to family or friends with AI's help": every picture is a wordless drawing
 * shared by all languages (public/media/shared/ai/): a generic AI app, and a phone where text is
 * pasted and sent. So there is nothing to capture per language. A person may replace a drawing
 * with a real screenshot: capture/manual/07-family-message.md. The script exists so that
 * `npm run capture -- --lang <code> --lesson 07-family-message` works like for any other lesson.
 */
import type { Capture } from './lib/session.ts';

export default async function capture(cap: Capture) {
  cap.notes.push('nothing to capture: every picture is a wordless drawing in public/media/shared/ai/');
}
