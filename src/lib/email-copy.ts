/**
 * An email address anyone can use (docs/DESIGN.md, "Email addresses"). A `mailto:` link alone does
 * nothing useful for many people: no mail app is set up, or a strange app opens. So every address
 * the site shows comes as one piece: the address itself (still a mailto: link, selectable text), a
 * "Copy" key next to it, and one plain line under it, "Press Copy, then paste the address into
 * the To box of your own email". The key works with src/scripts/email-copy.ts; without JavaScript
 * the key stays hidden and the line says to select and copy the address by hand.
 *
 * One markup for both places that show an address: src/components/EmailAddress.astro (the footer)
 * and the Markdown renderer (src/lib/markdown.ts: the legal pages' `[x](mailto:x)` and bare
 * addresses). `check-dist` fails on a mailto: link that does not come with its key.
 *
 * Pure, no imports beyond escaping: Astro components, the Markdown renderer and the tests load it.
 */
import { escapeHtml } from './template';

/** The words around an address, from the page's language (locales › email.*). */
export interface EmailWords {
  /** The key: "Copy". */
  copy: string;
  /** The key's name for screen readers, "Copy the email address {address}" (starts with the key's word). */
  copyName: string;
  /** The key for two seconds after it worked: "Copied". */
  copied: string;
  /** Said by screen readers when it worked. */
  copiedSay: string;
  /** Shown and said when the browser would not copy (the address is selected for them). */
  failed: string;
  /** The line under the address, with JavaScript: "Press Copy, then paste…". */
  hint: string;
  /** The same line without JavaScript (no key): "Select the address, copy it, then paste…". */
  hintNoJs: string;
}

/** The words of one language, from its UI strings (`t` of src/lib/i18n.ts). */
export function emailWords(t: (key: string) => string): EmailWords {
  return {
    copy: t('email.copy'),
    copyName: t('email.copyName'),
    copied: t('email.copied'),
    copiedSay: t('email.copiedSay'),
    failed: t('email.failed'),
    hint: t('email.hint'),
    hintNoJs: t('email.hintNoJs'),
  };
}

const SVG =
  'xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"';
/** Lucide's copy and check icons as plain SVG (the Markdown renderer has no components). */
const COPY_ICON = `<svg class="icon email-copy-icon" ${SVG}><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`;
const DONE_ICON = `<svg class="icon email-done-icon" ${SVG}><path d="M20 6 9 17l-5-5"/></svg>`;

/** Is this a plain email address (what a mailto: link of ours may carry)? */
export function isEmailAddress(text: string): boolean {
  return /^[^\s@<>"'?&/]+@[^\s@<>"'?&/]+\.[^\s@<>"'?&/]+$/.test(text);
}

/**
 * The address with its key, inline (it can stand inside a sentence): the mailto: link, the hidden
 * key (shown by the script) and a quiet line for screen readers (aria-live, no role=status: the
 * footer is on every page, and a page's own status line stays the only one). The line under it is
 * `emailHintHtml`, placed after the sentence or block the address is in.
 */
export function emailCopyHtml(address: string, words: EmailWords): string {
  const a = escapeHtml(address);
  // A line may end after the @ or a dot, never inside a piece (look round 4: with the text twice as
  // big "gmail.co" and "m" stood on two lines).
  const shown = address
    .split(/(?<=[@.])(?=.)/u)
    .map(escapeHtml)
    .join('<wbr>');
  const name = escapeHtml(words.copyName.replace('{address}', address));
  return (
    `<span class="email-copy" data-email-copy>` +
    `<a class="email-address" href="mailto:${a}">${shown}</a> ` +
    `<button type="button" class="button button-secondary button-small email-copy-button" data-copy-email="${a}" aria-label="${name}" data-copy="${escapeHtml(words.copy)}" data-copied="${escapeHtml(words.copied)}" data-copied-say="${escapeHtml(words.copiedSay)}" data-failed="${escapeHtml(words.failed)}" hidden>` +
    `${COPY_ICON}${DONE_ICON}<span class="email-copy-label">${escapeHtml(words.copy)}</span></button>` +
    `<span class="email-copy-status" aria-live="polite" data-email-status></span>` +
    `</span>`
  );
}

/** The line under an address: the no-JavaScript words, swapped for the key's words by the script. */
export function emailHintHtml(words: EmailWords, tag: 'p' | 'span' = 'p'): string {
  return `<${tag} class="email-hint" data-email-hint data-js="${escapeHtml(words.hint)}">${escapeHtml(words.hintNoJs)}</${tag}>`;
}

/**
 * Rendered HTML with every address as plain words: no mailto: link, no Copy key, no line under it.
 * For a message shown as an example (an example chat, an answer card), where the address is part of
 * the picture of someone's message, not one to write to (the 320 × 568 walk: lesson 51 step 1's
 * buhalterija@imone.example opened the mail app when tapped).
 */
export function plainEmails(html: string): string {
  return html
    .replace(
      /<span class="email-copy" data-email-copy><a class="email-address" href="mailto:[^"]*">([\s\S]*?)<\/a> <button[\s\S]*?<\/button><span class="email-copy-status"[^>]*><\/span><\/span>/gu,
      '$1',
    )
    .replace(/<(p|span) class="email-hint"[^>]*>[\s\S]*?<\/\1>\n?/gu, '');
}
