/** Small helpers around <dialog>: modal open with focus coming back, and no page scroll behind. */

export function canDialog(dialog: HTMLDialogElement | null): dialog is HTMLDialogElement {
  return !!dialog && typeof dialog.showModal === 'function';
}

export function openDialog(dialog: HTMLDialogElement, opener?: HTMLElement | null) {
  if (dialog.open) return;
  dialog.showModal();
  document.documentElement.classList.add('dialog-open');
  dialog.addEventListener(
    'close',
    () => {
      document.documentElement.classList.remove('dialog-open');
      opener?.focus();
    },
    { once: true },
  );
}

/** A press on the dimmed area around the dialog closes it. */
export function closeOnBackdrop(dialog: HTMLDialogElement) {
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
}
