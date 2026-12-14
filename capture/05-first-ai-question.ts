/**
 * Lesson 5, "Your first question to AI": every picture is a wordless drawing of a generic AI app,
 * shared by all languages (public/media/shared/ai/chat-*.svg), so there is nothing to capture per
 * language. The app the lesson names (ChatGPT in the shipped lessons) refuses scripts, and a
 * script must not hold a conversation there anyway. A person may replace a drawing with a real
 * screenshot: capture/manual/05-first-ai-question.md. The script exists so that
 * `npm run capture -- --lang <code> --lesson 05-first-ai-question` works like for any other lesson.
 */
import type { Capture } from './lib/session.ts';

export default async function capture(cap: Capture) {
  cap.notes.push('nothing to capture: every picture is a wordless drawing in public/media/shared/ai/');
}
