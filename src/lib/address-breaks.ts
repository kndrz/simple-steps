/**
 * A web address in pieces that may each end a line: after every dot or slash, as a browser breaks
 * a long address (Try it's drawn address bar, src/components/practice/BrowserBar.astro and
 * src/scripts/try-it.ts put a <wbr> between them). "accounts.google.com" → "accounts.", "google.", "com".
 *
 * `keepEnd`: the host's last name ("com", "lt") never starts a line on its own, it stays with the
 * name before it: "chatgpt." over "com" read as two words on the Open key (walkthrough round 10).
 * The key is wide enough for it; a drawn address bar in Try it is not, so it keeps every break.
 */
export function addressPieces(address: string, { keepEnd = false } = {}): string[] {
  const pieces = address.split(/(?<=[./])(?=.)/u);
  if (!keepEnd) return pieces;
  const last = pieces.findIndex((p, i) => i > 0 && pieces[i - 1]!.endsWith('.') && !p.endsWith('.'));
  if (last > 0) pieces.splice(last - 1, 2, pieces[last - 1]! + pieces[last]!);
  return pieces;
}
