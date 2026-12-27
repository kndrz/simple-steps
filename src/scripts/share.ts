/**
 * A key that sends a link: the device's own share sheet where there is one, else the link is copied
 * and the status line says so. Used by "Send this step to someone" (src/components/HelpPanel.astro)
 * and "Send the link to myself" on the progress card (src/pages/[...lang]/card.astro).
 * `link` is asked on each press (the card's link changes with the progress). `copy: false`: never
 * the clipboard, the share sheet only. Returns false when this browser can do neither: the key stays
 * hidden then.
 */
export function shareKey(
  button: HTMLButtonElement,
  status: HTMLElement,
  link: () => string,
  { copy: copyAllowed = true }: { copy?: boolean } = {},
): boolean {
  const canShare = typeof navigator.share === 'function';
  const canCopy = copyAllowed && !!navigator.clipboard?.writeText;
  if (!canShare && !canCopy) return false;
  const copy = async (url: string) => {
    await navigator.clipboard.writeText(url);
    status.textContent = button.dataset.copied ?? '';
  };
  button.addEventListener('click', async () => {
    status.textContent = '';
    const url = link();
    try {
      if (canShare) await navigator.share({ title: document.title, text: button.dataset.shareText, url });
      else await copy(url);
    } catch (err) {
      // Closing the share sheet is not an error. Anything else: fall back to copying the link.
      if ((err as DOMException)?.name !== 'AbortError' && canCopy) await copy(url).catch(() => {});
    }
  });
  return true;
}
