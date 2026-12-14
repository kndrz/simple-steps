/**
 * Lesson 13, "What AI is and how far to trust it": every picture is a wordless drawing shared by all languages
 * (public/media/shared/ai-basics/, a few from public/media/shared/ai/), so there is nothing to
 * capture per language: the lesson explains ideas (what a chat AI is, where it goes wrong, where your words go).
 * The script exists so that `npm run capture -- --lang <code> --lesson 13-what-is-ai` works like for
 * any other lesson.
 */
import type { Capture } from './lib/session.ts';

export default async function capture(cap: Capture) {
  cap.notes.push('nothing to capture: every picture is a wordless drawing in public/media/shared/');
}
