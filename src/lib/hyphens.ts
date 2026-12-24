/**
 * A short word with a hyphen ("Wi-Fi", "e-mail") never breaks at its hyphen: on a phone a heading
 * ended a line with "„Wi-" and began the next with "Fi“". A word joiner (U+2060, invisible) after the
 * hyphen forbids the break; only standalone words, never inside an address or a link. Copy keys
 * strip it (src/scripts/email-copy.ts › copyText).
 */
const SHORT_HYPHEN = /(?<=^|[\s„“"'(«])(\p{L}{1,3})-(\p{L}{1,3})(?=$|[\s„“"'.,:;!?)»])/gu;
export const keepShortHyphens = (text: string) => text.replace(SHORT_HYPHEN, '$1-\u2060$2');
