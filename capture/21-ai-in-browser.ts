/**
 * Lesson 21, "AI in your browser": every picture is a wordless drawing shared by all languages
 * (public/media/shared/browser/): a generic browser with a generic AI panel, with no company's
 * screen. So there is nothing to capture per language. The AI panel of a browser is not a page of
 * this website: it needs a signed-in account, and a script must not create or use one.
 * The script exists so that `npm run capture -- --lang <code> --lesson 21-ai-in-browser` works
 * like for any other lesson.
 */
import type { Capture } from './lib/session.ts';

export default async function capture(cap: Capture) {
  cap.notes.push('nothing to capture: every picture is a wordless drawing in public/media/shared/');
}
