/**
 * Lesson 6, "Photo of a letter: ask AI": a made-up letter on a table, a phone above it, and
 * screens of an AI app. None of it can be made by a script, so every step gets a "picture
 * coming" card until a person makes the real pictures: capture/manual/06-letter-photo.md.
 * A real picture, once added, is never overwritten.
 */
import type { Capture } from './lib/session.ts';

export default async function capture(cap: Capture) {
  await cap.placeholders(['1', '2', '3', '4', '5', '6'], 'needs a person: capture/manual/06-letter-photo.md');
}
