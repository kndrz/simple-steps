/**
 * Lesson 12, "Is this a scam? Check a message or a call with AI": every picture is a drawing shared by all languages
 * (public/media/shared/): ChatGPT in a phone's browser (shared/chatgpt/phone-*.svg; chatgpt.com
 * answers a script with a check for robots), a message on a phone (public/media/shared/phone/) and the
 * safety drawings (public/media/shared/safety/). So there is nothing to capture per language. A person may replace a drawing with a real screenshot of
 * the app (a phone, the app and a signed-in test account): capture/manual/12-scam-check.md.
 * The script exists so that `npm run capture -- --lang <code> --lesson 12-scam-check` works
 * like for any other lesson.
 */
import type { Capture } from './lib/session.ts';

export default async function capture(cap: Capture) {
  cap.notes.push('nothing to capture: every picture is a drawing in public/media/shared/');
}
