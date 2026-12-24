/**
 * A short word with a hyphen ("Wi-Fi", both parts at most 3 letters) never breaks at its hyphen: on a phone a heading
 * ended a line with "„Wi-" and began the next with "Fi“". A word joiner (U+2060, invisible) after the
 * hyphen forbids the break; only standalone words, never inside an address or a link. Copy keys
 * strip it (src/scripts/email-copy.ts › copyText).
 */
// Before: start, space, a quote, Markdown emphasis (** or _), or "(" that does not open a link target ("](").
const SHORT_HYPHEN = /(?<=^|[\s„“"'«*_]|(?<!\])\()(\p{L}{1,3})-(\p{L}{1,3})(?=$|[\s„“"'.,:;!?)»*_])/gu;
export const keepShortHyphens = (text: string) => text.replace(SHORT_HYPHEN, '$1-\u2060$2');
