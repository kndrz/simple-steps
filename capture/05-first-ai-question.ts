/**
 * Lesson 5, "Your first question to AI": screens of an AI app (ChatGPT in the shipped lessons).
 * chatgpt.com refuses scripts, and a script must not hold a conversation there anyway, so every
 * step gets a "picture coming" card until a person captures the real screens by hand:
 * capture/manual/05-first-ai-question.md. A real picture, once added, is never overwritten.
 */
import type { Capture } from './lib/session.ts';

export default async function capture(cap: Capture) {
  await cap.placeholders(['1', '2', '3', '4', '5'], 'needs a person: capture/manual/05-first-ai-question.md');
}
