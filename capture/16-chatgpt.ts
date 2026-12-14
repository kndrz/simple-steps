/**
 * Lesson 16, "Start with ChatGPT": every picture is a wordless drawing of a generic AI app, shared by all
 * languages (public/media/shared/ai/chat-*.svg), so there is nothing to capture per language.
 * ChatGPT needs an account for most of these screens, and a script never signs up, logs in or holds
 * a conversation there. A person may check the button names on a real screen and replace a drawing
 * with a real screenshot: capture/manual/ai-providers.md. The script exists so that
 * `npm run capture -- --lang <code> --lesson 16-chatgpt` works like for any other lesson.
 */
import type { Capture } from './lib/session.ts';

export default async function capture(cap: Capture) {
  cap.notes.push('nothing to capture: every picture is a wordless drawing in public/media/shared/ai/');
}
