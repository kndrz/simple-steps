/**
 * A short word with a hyphen ("Wi-Fi", both parts at most 3 letters) never breaks at its hyphen: on a phone a heading
 * ended a line with "„Wi-" and began the next with "Fi“". A word joiner (U+2060, invisible) after the
 * hyphen forbids the break; only standalone words, never inside an address or a link. Copy keys
 * strip it (src/scripts/email-copy.ts › copyText).
 */
// Before: start, space, a quote, Markdown emphasis (** or _), or "(" that does not open a link target ("](").
const SHORT_HYPHEN = /(?<=^|[\s„“"'«*_]|(?<!\])\()(\p{L}{1,3})-(\p{L}{1,3})(?=$|[\s„“"'.,:;!?)»*_])/gu;
export const keepShortHyphens = (text: string) => text.replace(SHORT_HYPHEN, '$1-\u2060$2');

/** A name in quotes joined by one hyphen, „Smart-ID“: each part at most 12 letters or digits. */
const NAME_HYPHEN = /(?<=[„“"«‘])([\p{L}\p{N}]{1,12})-([\p{L}\p{N}]{1,12})(?=[“”"»’])/gu;
/** A web address with a hyphen in its name, bankas-lt.example: not inside a link (after // or @) or a longer word. */
const ADDRESS = /(?<![\p{L}\p{N}/@.\-\u2060])(?:[\p{L}\p{N}]+-)+[\p{L}\p{N}]+(?:\.[\p{L}\p{N}]+)*\.\p{L}{2,}(?![\p{L}\p{N}])/gu;

/**
 * The words of a plain string (a title, alt text, a level's name), where no <span> can go: short
 * hyphenated words, names in quotes („Smart-ID“: the heading of lesson 29 split as „Smart- / ID“
 * on a phone, walkthrough round 10) and addresses (bankas-lt.example) never break at a hyphen.
 * Markdown text has its own rule (src/lib/markdown.ts › keepWhole).
 */
export const keepWordsWhole = (text: string) =>
  keepShortHyphens(text)
    .replace(NAME_HYPHEN, '$1-\u2060$2')
    .replace(ADDRESS, (address) => address.replaceAll(/-(?!\u2060)/gu, '-\u2060'));

/**
 * A dash between words (" – ", " — ") never starts a line: the space before it does not break (the
 * 320 × 568 walk, lesson 37: "(1)" ended a line and "– the Wi-Fi switch" began the next). Step
 * words only (src/lib/content.ts › prepare), never words to copy.
 */
export const keepDashOnLine = (text: string) => text.replace(/ ([–—])(?= )/gu, ' $1');
