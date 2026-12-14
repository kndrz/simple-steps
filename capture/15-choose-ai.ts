/**
 * Lesson 15, "Which AI to choose": every picture is a wordless drawing shared by all languages
 * (public/media/shared/ai-basics/, a few from public/media/shared/ai/), so there is nothing to
 * capture per language: the lesson compares four AI apps without showing any company's screen or sign (four plain shapes stand for them).
 * The script exists so that `npm run capture -- --lang <code> --lesson 15-choose-ai` works like for
 * any other lesson.
 */
import type { Capture } from './lib/session.ts';

export default async function capture(cap: Capture) {
  cap.notes.push('nothing to capture: every picture is a wordless drawing in public/media/shared/');
}
