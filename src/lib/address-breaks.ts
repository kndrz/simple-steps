/**
 * A web address in pieces that may each end a line: after every dot or slash, as a browser breaks
 * a long address (Try it's drawn address bar, src/components/practice/BrowserBar.astro and
 * src/scripts/try-it.ts put a <wbr> between them). "accounts.google.com" → "accounts.", "google.", "com".
 */
export const addressPieces = (address: string): string[] => address.split(/(?<=[./])(?=.)/u);
