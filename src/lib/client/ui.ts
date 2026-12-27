/** Small DOM helpers for the progress, save, card and restore pages. */
import { formatMessage } from '../strings';

export function pageData<T>(id: string): T {
  return JSON.parse(document.getElementById(id)?.textContent || '{}') as T;
}

/** "{n} of {total}" → "2 of 5", and plural forms in the page's language (src/lib/strings.ts › formatMessage). */
export function fmt(text: string, vars: Record<string, string | number> = {}, lang = document.documentElement.lang || 'en'): string {
  return formatMessage(lang, text, vars);
}

/**
 * The h1 of a part kept in a <template> until it takes the page's place (the question on home, the
 * "not found" text of another language). In the page's HTML it is an <h2 data-h1>, so the HTML has
 * one h1 only (tests/e2e/a11y.spec.ts); this makes it the h1 once it is shown. Nodes, not HTML text.
 */
export function promoteHeading(root: ParentNode) {
  for (const h2 of root.querySelectorAll('h2[data-h1]')) {
    const h1 = document.createElement('h1');
    for (const { name, value } of h2.attributes) if (name !== 'data-h1') h1.setAttribute(name, value);
    h1.append(...h2.childNodes);
    h2.replaceWith(h1);
  }
}

/** An element the page always renders; throws "missing <selector>" instead of a vague null error. */
export function $<T extends Element = HTMLElement>(sel: string, root: ParentNode = document): T {
  const el = root.querySelector<T>(sel);
  if (!el) throw new Error(`missing ${sel}`);
  return el;
}

/** A value the page always renders (a template's element, a data-* attribute); throws "missing <what>" when it is not there. */
export function must<T>(value: T | null | undefined, what: string): T {
  if (value === null || value === undefined) throw new Error(`missing ${what}`);
  return value;
}

/** Show one of several sections and move focus to its heading (screen readers hear the change). */
export function showOnly(sections: HTMLElement[], active: HTMLElement) {
  for (const s of sections) s.hidden = s !== active;
  const heading = active.querySelector<HTMLElement>('h1, h2, [data-focus]');
  if (heading) {
    heading.tabIndex = -1;
    heading.focus();
  }
}

/** The page's script has drawn what it shows: its "this browser can't show this" note goes (base.css). */
export function scriptsRan(root: ParentNode = document) {
  for (const note of root.querySelectorAll('[data-needs-js]')) note.remove();
}

/** Message in a live region; kind decides the colour. */
export function say(el: HTMLElement, text: string, kind: 'ok' | 'error' | 'info' = 'info') {
  el.dataset.kind = kind;
  if (el.hidden && text) {
    // A region shown and filled in the same moment is not read out: shown first, filled a frame later.
    el.textContent = '';
    el.hidden = false;
    const turn = String(Number(el.dataset.sayTurn ?? 0) + 1);
    el.dataset.sayTurn = turn;
    requestAnimationFrame(() => {
      if (el.dataset.sayTurn === turn) el.textContent = text; // a later message wins
    });
    return;
  }
  el.dataset.sayTurn = String(Number(el.dataset.sayTurn ?? 0) + 1);
  el.textContent = text;
  el.hidden = !text;
}

/** Mark a field wrong (or right again) next to its error message. */
export function fieldError(input: HTMLInputElement, errorEl: HTMLElement, text: string) {
  errorEl.textContent = text;
  errorEl.hidden = !text;
  if (text) input.setAttribute('aria-invalid', 'true');
  else input.removeAttribute('aria-invalid');
}

/** Disable a button while something runs, so double clicks don't send twice. */
export async function busy<T>(button: HTMLButtonElement, label: string, fn: () => Promise<T>): Promise<T> {
  const old = [...button.childNodes]; // the icon comes back too
  button.disabled = true;
  button.replaceChildren(label);
  try {
    return await fn();
  } finally {
    button.disabled = false;
    button.replaceChildren(...old);
  }
}

/** Save a JSON file to the learner's computer. */
export function downloadJson(filename: string, data: unknown) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

/** A "Delete …" button that asks once before doing it. */
export function confirmButton(root: HTMLElement, onYes: () => Promise<void> | void) {
  const start = $<HTMLButtonElement>('[data-ask]', root);
  const box = $('[data-confirm]', root);
  const yes = $<HTMLButtonElement>('[data-yes]', root);
  const no = $<HTMLButtonElement>('[data-no]', root);
  start.addEventListener('click', () => {
    box.hidden = false;
    start.hidden = true;
    no.focus();
  });
  no.addEventListener('click', () => {
    box.hidden = true;
    start.hidden = false;
    start.focus();
  });
  yes.addEventListener('click', async () => {
    await onYes();
    box.hidden = true;
    start.hidden = false;
    // The key pressed is gone: the focus goes back to where the question began, not to the page's top.
    start.focus();
  });
}
