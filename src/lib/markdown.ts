/**
 * Markdown without raw HTML: an `<a href="https://scam…">`, a fake button or a `<meta refresh>`
 * in a lesson is shown as plain text, never as markup (lessons come from pull requests).
 * `lessons:check` also fails on raw HTML, so a reviewer sees it before it is merged.
 *
 * Every outside link (http or https) opens in a new tab, so the learner never leaves the lesson's
 * own tab (docs/LESSONS.md, "Doing it on the same device"): `target="_blank" rel="noopener"`, the
 * same as the "Open gmail.com" key, with a small icon and words for screen readers, "(opens in a
 * new tab)", from the page's language (locales › open.newTab). Nobody marks a link by hand.
 */
import { Marked, type Tokens } from 'marked';
import { escapeHtml } from './template';

/** A link that leaves this website: a whole web address. The site's own links are paths (/lt/…). */
export const OUTSIDE_LINK = /^https?:\/\//i;

/** Lucide's external-link icon (the "Open gmail.com" key's), as plain SVG: the renderer has no components. */
const NEW_TAB_ICON =
  '<svg class="icon icon-new-tab" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>';

/**
 * A Markdown renderer for one language. `newTab`: the words a screen reader says after an outside
 * link, "(opens in a new tab)" (locales › open.newTab).
 */
export function createMarkdown(newTab: string): Marked {
  return new Marked({
    renderer: {
      html: ({ text }) => escapeHtml(text),
      link(token: Tokens.Link) {
        if (!OUTSIDE_LINK.test(token.href) || !URL.canParse(token.href)) return false;
        const text = token.tokens ? this.parser.parseInline(token.tokens) : escapeHtml(token.text);
        const title = token.title ? ` title="${escapeHtml(token.title)}"` : '';
        const hint = `<span class="visually-hidden"> ${escapeHtml(newTab)}</span>`;
        return `<a href="${escapeHtml(new URL(token.href).href)}"${title} target="_blank" rel="noopener">${text}${NEW_TAB_ICON}${hint}</a>`;
      },
      /**
       * A table whose cells know the name of their column (`data-label`): on a narrow phone the rows
       * stack, each value under its column's name, instead of a table wider than the screen (base.css).
       */
      table(token: Tokens.Table) {
        const align = (c: Tokens.TableCell) => (c.align ? ` align="${c.align}"` : '');
        const labels = token.header.map((c) => escapeHtml(c.text.replace(/[*_`]/g, '')));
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
