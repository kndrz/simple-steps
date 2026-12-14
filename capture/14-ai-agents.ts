/**
 * Lesson 14, "AI agents: AI that does tasks for you": every picture is a wordless drawing shared by all languages
 * (public/media/shared/ai-basics/, a few from public/media/shared/ai/), so there is nothing to
 * capture per language: the lesson explains ideas and rules, and names no agent product (their names and screens change fast).
 * The script exists so that `npm run capture -- --lang <code> --lesson 14-ai-agents` works like for
 * any other lesson.
 */
import type { Capture } from './lib/session.ts';

export default async function capture(cap: Capture) {
  cap.notes.push('nothing to capture: every picture is a wordless drawing in public/media/shared/');
}
