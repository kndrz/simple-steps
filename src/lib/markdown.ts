/**
 * Markdown without raw HTML: an `<a href="https://scam…">`, a fake button or a `<meta refresh>`
 * in a lesson is shown as plain text, never as markup (lessons come from pull requests).
 * `lessons:check` also fails on raw HTML, so a reviewer sees it before it is merged.
 */
import { Marked } from 'marked';
import { escapeHtml } from './template';

export const markdown = new Marked({ renderer: { html: ({ text }) => escapeHtml(text) } });
