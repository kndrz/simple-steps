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
 * A path of this site: one slash, then nothing a browser reads as another host (`//host`, `/\\host`,
 * and `/<tab>/host`, whose tab it drops).
 */
export const OWN_PATH = /^\/(?![/\\])[^\s\\]*$/;

/** Read the destination of a Markdown link token, for both the lesson check and the renderer. */
export function contentLink(target: string) {
  const match = /^(lesson|page|tab):([a-z0-9-]+)(?:\/(\d+))?$/.exec(target);
  if (!match?.[2] || (match[3] && match[1] !== 'lesson')) return undefined;
  return { kind: match[1], id: match[2], step: match[3] ? Number(match[3]) : undefined };
}

export function resolveContentLink(target: string, lang: string, href: Href) {
  const link = contentLink(target);
  if (!link) return undefined;
  const { kind, id, step } = link;
  const path = kind === 'lesson' ? href(lang, 'lessons', id, ...(step === undefined ? [] : [step])) : href(lang, id);
  return { path, newTab: kind === 'tab' };
}
