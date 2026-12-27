/**
 * Markdown without raw HTML: an `<a href="https://scam…">`, a fake button or a `<meta refresh>`
 * in a lesson is shown as plain text, never as markup (lessons come from pull requests).
 * `lessons:check` also fails on raw HTML, so a reviewer sees it before it is merged.
 *
 * A link goes to a web address, a page or a place of this site, an email address or a phone number.
 * Any other target (`//host`, `javascript:`) leaves its words without a link; `lessons:check` names it.
 *
 * Every outside link (http or https) opens in a new tab, so the learner never leaves the lesson's
 * own tab (docs/LESSONS.md, "Doing it on the same device"): `target="_blank" rel="noopener"`, the
 * same as the "Open gmail.com" key, with a small icon and words for screen readers, "(opens in a
 * new tab)", from the page's language (locales › open.newTab). Nobody marks a link by hand.
 *
 * Every email address (`[x](mailto:x)` or a bare address) comes with its "Copy" key, and the
 * paragraph or list item it stands in ends with the line on how to use it (src/lib/email-copy.ts).
 */
import { Marked, type Tokens } from 'marked';
import { type EmailWords, emailCopyHtml, emailHintHtml, isEmailAddress } from './email-copy';
import { OWN_PATH, type resolveContentLink } from './links';
import { escapeHtml, escapeOnce, unescapeHtml } from './template';
import { keyPieces } from './address-breaks';

/** A link that leaves this website: a whole web address. The site's own links are paths (/lt/…). */
export const OUTSIDE_LINK = /^https?:\/\//i;
/** What else a link may open: a place on the page, an email (with more than an address), a phone number. */
const IN_PLACE = /^(?:#|mailto:|tel:)\S*$/i;

/** Lucide's external-link icon (the "Open gmail.com" key's), as plain SVG: the renderer has no components. */
const NEW_TAB_ICON =
  '<svg class="icon icon-new-tab" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>';

/**
 * The link's last word and its icon on one line (the 320 × 568 walk, lesson 41 step 7 on an iPhone:
 * the icon wrapped to a line of its own). Only when the last word is plain text; one inside markup
 * keeps the icon after it as before.
 */
const withIcon = (text: string) => {
  const end = /^([\s\S]*\s)?([^\s<>]+)$/u.exec(text);
  if (!end) return `${text}${NEW_TAB_ICON}`;
  // A long address may break between its pieces, as on a key, or it is wider than a 320px phone with its arrow (lesson 207).
  const pieces = keyPieces(end[2] ?? '');
  const last = pieces.pop();
  return `${end[1] ?? ''}${pieces.map((piece) => `${piece}<wbr>`).join('')}<span class="link-end">${last}${NEW_TAB_ICON}</span>`;
};

/** Does rendered HTML hold an address with its key but not yet the line under it? */
const needsEmailHint = (html: string) => html.includes('data-email-copy') && !html.includes('data-email-hint');

/**
 * A short word with a hyphen in it, a name or an address ("Smart-ID", "bankas-lt.example"):
 * kept on one line when it fits, so "Smart- / ID" and "bankas- / lt.example" don't split at the
 * hyphen (walkthrough round 10). A line never ends after a dot inside a word, so one joined by
 * dots alone stays as written ("chatgpt.com", a company's "S.L.", which the fork test looks for).
 * `.whole` is an inline block (base.css): one too long for the row still breaks inside it, as any
 * long word does.
 */
const WHOLE =
  /(?<![\p{L}\p{N}&#])([„“«‘(]|&quot;|&#39;)?([\p{L}\p{N}]+(?:[-.\u2011][\p{L}\p{N}]+)+)(?![\p{L}\p{N}])((?:[“”»’),.:;!?]|&quot;|&#39;)*)/gu;
export function keepWhole(html: string): string {
  // The quotes and the punctuation around it go in too: an inline block may start a line, and „ alone must not end one.
  return html.replace(WHOLE, (all: string, before: string | undefined, word: string, after: string | undefined) =>
    /[-\u2011]/u.test(word) && word.length <= 24 ? `<span class="whole">${before ?? ''}${word}${after ?? ''}</span>` : all,
  );
}

/**
 * A Markdown renderer for one language. `newTab`: the words a screen reader says after an outside
 * link, "(opens in a new tab)" (locales › open.newTab); `email`: the words around an email address
 * (locales › email.*).
 */
export function createMarkdown(
  newTab: string,
  email: EmailWords,
  resolve?: (target: string) => ReturnType<typeof resolveContentLink>,
): Marked {
  return new Marked({
    renderer: {
      html: ({ text }) => escapeOnce(text),
      text(token: Tokens.Text | Tokens.Escape) {
        if ('tokens' in token && token.tokens) return this.parser.parseInline(token.tokens);
        // Escaped always: after a typed <kbd> or <code> marked flags the text as HTML to print the way it is.
        return keepWhole(escapeOnce(token.text));
      },
      codespan: ({ text }) => `<code>${escapeOnce(text)}</code>`,
      paragraph({ tokens }: Tokens.Paragraph) {
        const inner = this.parser.parseInline(tokens);
        return `<p>${inner}</p>\n${needsEmailHint(inner) ? `${emailHintHtml(email)}\n` : ''}`;
      },
      listitem(item: Tokens.ListItem) {
        const body = this.parser.parse(item.tokens);
        return `<li>${body}${needsEmailHint(body) ? emailHintHtml(email, 'span') : ''}</li>\n`;
      },
      link(token: Tokens.Link) {
        // The address is shown whole, whatever the link's words: it is what people copy.
        const address = token.href.replace(/^mailto:/i, '');
        if (address !== token.href && isEmailAddress(address)) return emailCopyHtml(address, email);
        const text = token.tokens ? this.parser.parseInline(token.tokens) : escapeOnce(token.text);
        const hint = `<span class="visually-hidden"> ${escapeHtml(newTab)}</span>`;
        const internal = resolve?.(token.href);
        const href = internal?.path ?? unescapeHtml(token.href);
        // One of the site's own screens in a new tab (`tab:progress`, src/lib/links.ts): the lesson keeps its tab.
        if (internal?.newTab && OWN_PATH.test(href)) {
          return `<a href="${escapeHtml(href)}" target="_blank" rel="noopener">${withIcon(text)}${hint}</a>`;
        }
        const title = token.title ? ` title="${escapeOnce(token.title)}"` : '';
        if (OUTSIDE_LINK.test(href) && URL.canParse(href)) {
          return `<a href="${escapeHtml(new URL(href).href)}"${title} target="_blank" rel="noopener">${withIcon(text)}${hint}</a>`;
        }
        return OWN_PATH.test(href) || IN_PLACE.test(href) ? `<a href="${escapeHtml(href)}"${title}>${text}</a>` : text;
      },
      /**
       * A table whose cells know the name of their column (`data-label`): on a narrow phone the rows
       * stack, each value under its column's name, instead of a table wider than the screen (base.css).
       */
      table(token: Tokens.Table) {
        const align = (c: Tokens.TableCell) => (c.align ? ` align="${c.align}"` : '');
        const labels = token.header.map((c) => escapeOnce(c.text.replace(/[*_`]/g, '')));
        // The roles say "table" even where the phone's layout stacks the rows (some readers drop it then).
        const head = token.header
          .map((c) => `<th role="columnheader" scope="col"${align(c)}>${this.parser.parseInline(c.tokens)}</th>`)
          .join('');
        const rows = token.rows
          .map(
            (row) =>
              `<tr role="row">${row.map((c, i) => `<td role="cell" data-label="${labels[i] ?? ''}"${align(c)}>${this.parser.parseInline(c.tokens)}</td>`).join('')}</tr>`,
          )
          .join('\n');
        return `<table role="table">\n<thead role="rowgroup">\n<tr role="row">${head}</tr>\n</thead>\n<tbody role="rowgroup">\n${rows}\n</tbody>\n</table>\n`;
      },
    },
  });
}
