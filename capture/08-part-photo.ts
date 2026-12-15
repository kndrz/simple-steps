/**
 * Lesson 8, "Photo of a broken part or an error code": every picture is a drawing shared by all languages
 * (public/media/shared/), the AI app included: ChatGPT in a phone's browser (shared/chatgpt/phone-*.svg; chatgpt.com answers a
 * script with a check for robots). So there is nothing to capture per language. A person may replace a drawing with a real screenshot of
 * the app (a phone, the app and a signed-in test account): capture/manual/08-part-photo.md.
 * The script exists so that `npm run capture -- --lang <code> --lesson 08-part-photo` works
 * like for any other lesson.
 */
import type { Capture } from './lib/session.ts';

export default async function capture(cap: Capture) {
  cap.notes.push('nothing to capture: every picture is a drawing in public/media/shared/');
}
