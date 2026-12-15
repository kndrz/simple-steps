/**
 * Lesson 5, "Your first question to AI": every picture is a drawing of ChatGPT's own screen, shared by all
 * languages (public/media/shared/chatgpt/): the real address in the address bar, the name, the
 * real places and shapes of the buttons, the spot marked, and no other words. So there is nothing
 * to capture per language.
 *
 * Why not real screenshots: chatgpt.com answers a script with a check for robots (seen
 * 2026-12-15), and a check is never worked around; most of these screens also need an account, and
 * a script never signs up, logs in or holds a conversation there. A person may replace a drawing
 * with a real screenshot: capture/manual/05-first-ai-question.md. The script exists so that
 * `npm run capture -- --lang <code> --lesson 05-first-ai-question` works like for any other lesson.
 */
import type { Capture } from './lib/session.ts';

export default async function capture(cap: Capture) {
  cap.notes.push(
    "nothing to capture: chatgpt.com shows scripts a check for robots, so every picture is a drawing of ChatGPT's screen in public/media/shared/chatgpt/",
  );
}
