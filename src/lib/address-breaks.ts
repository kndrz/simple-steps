/**
 * A web address in pieces that may each end a line: after every dot or slash, as a browser breaks
 * a long address (Try it's drawn address bar, src/components/practice/BrowserBar.astro and
 * src/scripts/try-it.ts put a <wbr> between them). "accounts.google.com" → "accounts.", "google.", "com".
 */
export const addressPieces = (address: string): string[] => address.split(/(?<=[./])(?=.)/u);

/**
 * The same pieces for a key's words (src/components/OpenKey.astro), with a short ending kept on its
 * piece before it: a line never starts with "com" or "lt" alone (the 320 × 568 walk: "Open
 * myaccount.google. / com", lesson 3 step 3). "myaccount.google.com" → "myaccount.", "google.com".
 */
export const keyPieces = (address: string): string[] =>
  addressPieces(address).reduce<string[]>((pieces, piece) => {
    if (pieces.length && piece.replace(/[./]$/u, '').length <= 3) pieces[pieces.length - 1] += piece;
    else pieces.push(piece);
    return pieces;
  }, []);
