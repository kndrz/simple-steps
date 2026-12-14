/**
 * Links from content to the site's own lessons and pages, written so they work in every fork and
 * language: [text](lesson:02-save-progress), [text](lesson:02-save-progress/3), [text](page:privacy).
 * Pure: the caller passes the function that builds a page link (src/lib/urls.ts → localeHref).
 */
export type Href = (lang: string, ...parts: (string | number)[]) => string;

const CONTENT_LINK = /\]\(\s*(lesson|page):([a-z0-9-]+)(?:\/(\d+))?\s*\)/g;

export function resolveContentLinks(markdown: string, lang: string, href: Href): string {
  return markdown.replace(CONTENT_LINK, (_, kind: string, id: string, step?: string) => {
    const target = kind === 'page' ? href(lang, id) : step ? href(lang, 'lessons', id, step) : href(lang, 'lessons', id);
    return `](${target})`;
  });
}
