/**
 * Lesson 10, "Reply to a client politely and fast": every picture is a drawing shared by all languages
 * (public/media/shared/): ChatGPT in a phone's browser (shared/chatgpt/phone-*.svg; chatgpt.com
 * answers a script with a check for robots), and a messaging app on a phone (public/media/shared/phone/). So there is nothing to capture per language. A person may replace a drawing with a real screenshot of
 * the app (a phone, the app and a signed-in test account): capture/manual/10-client-reply.md.
 * The script exists so that `npm run capture -- --lang <code> --lesson 10-client-reply` works
 * like for any other lesson.
 */
import type { Capture } from './lib/session.ts';

export default async function capture(cap: Capture) {
  cap.notes.push('nothing to capture: every picture is a drawing in public/media/shared/');
}
