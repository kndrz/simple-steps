/**
 * Lesson 18, "Start with Claude": every picture is a drawing of Claude's own screen, shared by all
 * languages (public/media/shared/claude/): the real address in the address bar, the name, the
 * real places and shapes of the buttons, the spot marked, and no other words. So there is nothing
 * to capture per language.
 *
 * Why not real screenshots: claude.ai answers a script with a check for robots (seen
 * 2026-12-15), and a check is never worked around; most of these screens also need an account, and
 * a script never signs up, logs in or holds a conversation there. A person may replace a drawing
 * with a real screenshot: capture/manual/ai-providers.md. The script exists so that
 * `npm run capture -- --lang <code> --lesson 18-claude` works like for any other lesson.
 */
import type { Capture } from './lib/session.ts';

export default async function capture(cap: Capture) {
  cap.notes.push(
    "nothing to capture: claude.ai shows scripts a check for robots, so every picture is a drawing of Claude's screen in public/media/shared/claude/",
  );
}
