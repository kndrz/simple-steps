/**
 * Lesson 7, "A message to family or friends with AI's help": screens of an AI app and of a
 * messaging app on a phone. None of it can be made by a script, so every step gets a "picture
 * coming" card until a person captures the real screens: capture/manual/07-family-message.md.
 * A real picture, once added, is never overwritten.
 */
import type { Capture } from './lib/session.ts';

export default async function capture(cap: Capture) {
  await cap.placeholders(['1', '2', '3', '4', '5'], 'needs a person: capture/manual/07-family-message.md');
}
