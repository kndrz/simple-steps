/**
 * Lesson 11, "Ask AI to explain a document".
 * Steps 2 to 5 show the AI app. They need a phone, the app and a signed-in test account, and
 * the app's website turns scripts away. So this script only writes the "picture coming" card in
 * the lesson's language; capture/manual/11-explain-document.md lists the screens a person captures.
 * The other steps use wordless drawings (public/media/shared/).
 */
import { pictureComing } from './lib/manual.ts';
import type { Capture } from './lib/session.ts';

export default async function capture(cap: Capture) {
  await pictureComing(cap, 'the AI app cannot be captured by a script');
}
