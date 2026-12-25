/**
 * A <details> under its key that becomes a dialog over the page: "Explain it simply" and "Not back
 * here? Show me how" (src/components/WayBackHow.astro). The key opens it, focus goes to its heading
 * and stays inside, Escape, the Close key or a press beside it closes it, and focus returns to the
 * key. Nothing is remembered: it is closed on every visit, and the page's address never changes.
 * Without <dialog> support the <details> stays as it is (it opens under its key).
 */
import { canDialog, closeOnBackdrop, openDialog } from './dialog';

/** The parts of one kind of sheet, by their data attribute names (without data-). */
interface SheetParts {
  /** The <details>: `explain` finds details[data-explain]. */
  details: string;
  /** The content inside it: `explain-panel`. */
  panel: string;
  /** The heading that gets the focus (a class). */
  title: string;
  /** The row with the Close key, hidden without the dialog, and the key. */
  closeRow: string;
  close: string;
  /** The data attribute the new key gets: `explainOpen` → data-explain-open. */
  openKey: string;
  /** The dialog's own class besides `sheet`. */
  sheetClass: string;
}

export function initSheets(parts: SheetParts) {
  for (const details of document.querySelectorAll<HTMLDetailsElement>(`details[data-${parts.details}]`)) {
    const summary = details.querySelector('summary');
    const panel = details.querySelector<HTMLElement>(`[data-${parts.panel}]`);
    const title = panel?.querySelector<HTMLElement>(`.${parts.title}`);
    if (!summary || !panel || !title) continue;

    const dialog = document.createElement('dialog');
    if (!canDialog(dialog)) return;
    dialog.className = `sheet ${parts.sheetClass}`;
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
    key.dataset[parts.openKey] = '';
    key.append(...summary.childNodes);
    const holder = document.createElement('p');
    holder.className = details.className;
    // What the page said of it stays: hidden, and a phone task's mark (src/scripts/open-link.ts hides it on a computer).
    holder.hidden = details.hidden;
    if (details.dataset.phoneTask !== undefined) holder.dataset.phoneTask = '';
    holder.append(key);
    details.replaceWith(holder);
    document.body.append(dialog);

    const closeRow = panel.querySelector<HTMLElement>(`[data-${parts.closeRow}]`);
    if (closeRow) closeRow.hidden = false;
    panel.querySelector(`[data-${parts.close}]`)?.addEventListener('click', () => dialog.close());

    key.addEventListener('click', () => {
      openDialog(dialog, key);
      dialog.scrollTop = 0;
      title.focus();
    });
  }
}

export function initExplain() {
  initSheets({
    details: 'explain',
    panel: 'explain-panel',
    title: 'explain-title',
    closeRow: 'explain-close-row',
    close: 'explain-close',
    openKey: 'explainOpen',
    sheetClass: 'explain-sheet',
  });
}

/** "Show me how to switch tabs" (src/components/WayBackHow.astro). */
export function initWayBackHow() {
  initSheets({
    details: 'way-back-how',
    panel: 'way-back-panel',
    title: 'way-back-title',
    closeRow: 'way-back-close-row',
    close: 'way-back-close',
    openKey: 'wayBackHowOpen',
    sheetClass: 'way-back-sheet',
  });
}
