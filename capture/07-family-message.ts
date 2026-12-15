/**
 * Lesson 7, "A message to family or friends with AI's help": every picture is a drawing shared by
 * all languages: ChatGPT in a phone's browser (public/media/shared/chatgpt/phone-*.svg; chatgpt.com
 * answers a script with a check for robots) and a messaging app on a phone (public/media/shared/phone/).
 * So there is nothing to capture per language. A person may replace a drawing with a real
 * screenshot: capture/manual/07-family-message.md. The script exists so that
 * `npm run capture -- --lang <code> --lesson 07-family-message` works like for any other lesson.
 */
import type { Capture } from './lib/session.ts';

export default async function capture(cap: Capture) {
  cap.notes.push('nothing to capture: every picture is a drawing in public/media/shared/chatgpt/ and shared/phone/');
}
