/**
 * "Page not found" in the language of the address: /en/no-such-page/ gets the English page.
 * The page holds every other language's header, text and footer in templates (src/pages/404.astro);
 * this swaps them in as nodes, so it needs no HTML from strings (Trusted Types stay happy).
 */
import { promoteHeading } from '../lib/client/ui';
import { splitLocalePath } from '../lib/locale-path';
import { initEmailCopy } from './email-copy';

const root = document.querySelector<HTMLElement>('[data-not-found]');
if (root) {
  const config = {
    basePath: root.dataset.base ?? '/',
    defaultLocale: root.dataset.default ?? '',
    locales: (root.dataset.locales ?? '').split(' ').filter(Boolean),
  };
  const lang = splitLocalePath(config, location.pathname)?.lang;
  const copy = [...document.querySelectorAll<HTMLTemplateElement>('template[data-not-found-lang]')].find(
    (t) => t.dataset.notFoundLang === lang,
  );
  if (lang && copy) {
    const parts = copy.content.cloneNode(true) as DocumentFragment;
    promoteHeading(parts);
    const html = document.documentElement;
    html.lang = lang;
    html.dir = copy.dataset.dir ?? 'ltr';
    document.title = copy.dataset.title ?? document.title;
    const skip = document.querySelector<HTMLElement>('.skip-link');
    if (skip) skip.textContent = copy.dataset.skip ?? skip.textContent;
    const header = parts.querySelector('.site-header');
    const footer = parts.querySelector('.site-footer');
    const text = parts.querySelector('[data-not-found-text]');
    if (header) document.querySelector('.site-header')?.replaceWith(header);
    if (footer) document.querySelector('.site-footer')?.replaceWith(footer);
    initEmailCopy(); // the swapped-in footer's address gets its "Copy" key too
    if (text) root.replaceChildren(...text.childNodes);
  }
}
