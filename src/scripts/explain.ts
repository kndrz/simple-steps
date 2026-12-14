/**
 * "Explain it simply": the <details> under the key becomes a dialog over the page. The key opens
 * it, focus goes to its heading and stays inside, Escape, the Close key or a press beside it
 * closes it, and focus returns to the key. Nothing is remembered: it is closed on every visit.
 * Without <dialog> support the <details> stays as it is (it opens under its key).
 */
import { canDialog, closeOnBackdrop, openDialog } from './dialog';

export function initExplain() {
  for (const details of document.querySelectorAll<HTMLDetailsElement>('details[data-explain]')) {
    const summary = details.querySelector('summary');
    const panel = details.querySelector<HTMLElement>('[data-explain-panel]');
    const title = panel?.querySelector<HTMLElement>('.explain-title');
    if (!summary || !panel || !title) continue;

    const dialog = document.createElement('dialog');
    if (!canDialog(dialog)) return;
    dialog.className = 'sheet explain-sheet';
    if (title.id) dialog.setAttribute('aria-labelledby', title.id);
    const inner = document.createElement('div');
    inner.className = 'sheet-inner';
    inner.append(panel);
    dialog.append(inner);
    closeOnBackdrop(dialog);

    // A real button in place of the <summary>: it opens a dialog, it does not unfold anything.
    const key = document.createElement('button');
    key.type = 'button';
    key.className = summary.className;
    if (summary.lang) key.lang = summary.lang;
    key.setAttribute('aria-haspopup', 'dialog');
    key.dataset.explainOpen = '';
    key.append(...summary.childNodes);
    const holder = document.createElement('p');
    holder.className = details.className;
    holder.append(key);
    details.replaceWith(holder);
    document.body.append(dialog);

    const closeRow = panel.querySelector<HTMLElement>('[data-explain-close-row]');
    if (closeRow) closeRow.hidden = false;
    panel.querySelector('[data-explain-close]')?.addEventListener('click', () => dialog.close());

    key.addEventListener('click', () => {
      openDialog(dialog, key);
      dialog.scrollTop = 0;
      title.focus();
    });
  }
}
