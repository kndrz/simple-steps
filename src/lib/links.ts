/**
 * Links from content to the site's own lessons and pages, written so they work in every fork and
 * language: [text](lesson:02-save-progress), [text](lesson:02-save-progress/3), [text](page:privacy).
 * `tab:` names one of the site's own screens (SITE_SCREENS) and opens it in a new tab, so the lesson
 * that sends the learner there keeps its own tab: [**My progress**](tab:progress) (lesson 2).
 * Pure: the caller passes the function that builds a page link (src/lib/urls.ts → localeHref).
 */
export type Href = (lang: string, ...parts: (string | number)[]) => string;

/** The site's own screens a `tab:` link may open: its routes, not content pages (src/pages/[...lang]/). */
export const SITE_SCREENS = ['progress', 'lessons'] as const;

/**
 * The title a `tab:` link carries into Markdown: the renderer (src/lib/markdown.ts) opens such a link
 * in a new tab and drops the title. Never shown.
 */
export const NEW_TAB_TITLE = 'site:new-tab';

/**
 * A path of this site: one slash, then nothing a browser reads as another host (`//host`, `/\\host`,
 * and `/<tab>/host`, whose tab it drops).
 */
export const OWN_PATH = /^\/(?![/\\])[^\s\\]*$/;

const CONTENT_LINK = /\]\(\s*(lesson|page|tab):([a-z0-9-]+)(?:\/(\d+))?\s*\)/g;

export function resolveContentLinks(markdown: string, lang: string, href: Href): string {
  return markdown.replace(CONTENT_LINK, (_, kind: string, id: string, step?: string) => {
    if (kind === 'tab') return `](${href(lang, id)} "${NEW_TAB_TITLE}")`;
    const target = kind === 'page' ? href(lang, id) : step ? href(lang, 'lessons', id, step) : href(lang, 'lessons', id);
    return `](${target})`;
  });
}

/**
 * Whether a lesson: or page: link leads to a page: the target is live in any language the site shows,
 * because a page missing in the link's language is built from the next one in the fallback order
 * (src/lib/content.ts › localized). A lesson still a draft in a fork's language (its 07 in the fork
 * test) is shown in English there, so a published lesson may link to it.
 */
export function reachable(live: readonly { slug: string }[], slug: string): boolean {
  return live.some((x) => x.slug === slug);
}
