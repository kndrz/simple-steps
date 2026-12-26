/**
 * A web address in pieces that may each end a line: after every dot or slash, as a browser breaks
 * a long address (Try it's drawn address bar, src/components/practice/BrowserBar.astro and
 * src/scripts/try-it.ts put a <wbr> between them). "accounts.google.com" → "accounts.", "google.", "com".
 *
 * No lookbehind here ("(?<=…)"): this runs in the browser too, and Safari and iOS before 16.4 cannot
 * read one. They drop the whole script file that holds it, so every step lost its scripts
 * (scripts/check-dist.mjs now fails on a lookbehind in a built script).
 */
export const addressPieces = (address: string): string[] => address.match(/[^./]*[./]|[^./]+$/gu) ?? [address];
