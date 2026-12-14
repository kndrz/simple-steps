/**
 * Lesson 20, "Browser extensions: add one safely": every picture is a wordless drawing shared by all languages
 * (public/media/shared/browser/): a generic browser and a generic store of add-ons, with no
 * company's screen. So there is nothing to capture per language. The store and the browser's own
 * menus are not pages of this website, and a script must not install anything into a browser.
 * The script exists so that `npm run capture -- --lang <code> --lesson 20-browser-extensions` works
 * like for any other lesson.
 */
import type { Capture } from './lib/session.ts';

export default async function capture(cap: Capture) {
  cap.notes.push('nothing to capture: every picture is a wordless drawing in public/media/shared/');
}
