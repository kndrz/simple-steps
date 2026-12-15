/**
 * Lesson 6, "Photo of a letter: ask AI": every picture is a drawing shared by all languages: a
 * covered letter, a phone above a sheet (public/media/shared/ai/) and ChatGPT in a phone's browser
 * (public/media/shared/chatgpt/phone-*.svg; chatgpt.com answers a script with a check for robots).
 * So there is nothing to capture per language. A person may replace a drawing with a real picture:
 * capture/manual/06-letter-photo.md. The script exists so that
 * `npm run capture -- --lang <code> --lesson 06-letter-photo` works like for any other lesson.
 */
import type { Capture } from './lib/session.ts';

export default async function capture(cap: Capture) {
  cap.notes.push('nothing to capture: every picture is a drawing in public/media/shared/');
}
