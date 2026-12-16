/**
 * The pictures a learner can pick on "Who is learning?": plain line drawings (Lucide icons,
 * src/components/LearnerPicture.astro), drawn inline, so they look the same on every device. Emoji
 * were used before; old phones without an emoji font showed empty boxes.
 *
 * A profile stores the picture's name (Profile.emoji, e.g. "flower"); profiles saved before
 * stored the emoji itself, which still reads as the same picture. Pure, used by pages and scripts.
 */
export const LEARNER_PICTURES = [
  'flower',
  'cat',
  'dog',
  'coffee',
  'tree',
  'fishing',
  'bike',
  'books',
  'star',
  'wrench',
  'ball',
  'car',
] as const;
/** The picture of a learner who has not picked one (the first learner on a device). */
export const DEFAULT_PICTURE = 'smile';
export type PictureName = (typeof LEARNER_PICTURES)[number] | typeof DEFAULT_PICTURE;

/** What profiles saved before the drawings stored: the emoji. */
const FROM_EMOJI: Record<string, PictureName> = {
  '\u{1F337}': 'flower',
  '\u{1F408}': 'cat',
  '\u{1F415}': 'dog',
  '\u{2615}': 'coffee',
  '\u{1F333}': 'tree',
  '\u{1F3A3}': 'fishing',
  '\u{1F6B2}': 'bike',
  '\u{1F4DA}': 'books',
  '\u{2B50}': 'star',
  '\u{1F527}': 'wrench',
  '\u{26BD}': 'ball',
  '\u{1F697}': 'car',
  '\u{1F642}': 'smile',
};

/** True for an emoji an older version stored (src/lib/progress/local.ts › migratePictures turns it into a name). */
export const isOldEmoji = (stored: string): boolean => Object.hasOwn(FROM_EMOJI, stored);

/** The picture to draw for what a profile stores (a name, an old emoji, or nothing). */
export function pictureName(stored: string | undefined): PictureName {
  if (!stored) return DEFAULT_PICTURE;
  if ((LEARNER_PICTURES as readonly string[]).includes(stored)) return stored as PictureName;
  return FROM_EMOJI[stored] ?? DEFAULT_PICTURE;
}
