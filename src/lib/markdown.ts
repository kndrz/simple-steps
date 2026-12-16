/**
 * Markdown without raw HTML: an `<a href="https://scam…">`, a fake button or a `<meta refresh>`
 * in a lesson is shown as plain text, never as markup (lessons come from pull requests).
 * `lessons:check` also fails on raw HTML, so a reviewer sees it before it is merged.
 */
import { Marked, type Tokens } from 'marked';
import { escapeHtml } from './template';

export const markdown = new Marked({
  renderer: {
    html: ({ text }) => escapeHtml(text),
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
