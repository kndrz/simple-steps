/**
 * Lesson 22, "Find a recipe on the internet": every picture is a wordless drawing shared by all
 * languages (public/media/shared/search/): a search page answers a script with a check for robots,
 * and the lesson is about any browser and any search page. So there is nothing to capture per
 * language. Its look-alike search page ("Try it") is our own HTML, with words from practice.yaml.
 * The script exists so that `npm run capture -- --lang <code> --lesson 22-find-a-recipe` works like
 * for any other lesson.
 */
import type { Capture } from './lib/session.ts';

export default async function capture(cap: Capture) {
  cap.notes.push('nothing to capture: every picture is a wordless drawing in public/media/shared/');
}
