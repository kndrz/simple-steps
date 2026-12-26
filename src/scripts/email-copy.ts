/**
 * The "Copy" key next to every email address (src/lib/email-copy.ts, docs/DESIGN.md "Email
 * addresses"). Press → the address goes to the clipboard, the key says "Copied" for two seconds and
 * screen readers hear it; focus stays on the key. Browsers without the clipboard API (old ones, or
 * a page not on https) get the old way: select the address, ask the browser to copy it. When even
 * that fails, the address stays selected and a line says to copy it by hand. Without JavaScript
 * the key stays hidden and the line under the address says to select and copy it.
 */

/** How long the key says "Copied". */
export const COPIED_MS = 2000;

const timers = new WeakMap<HTMLElement, ReturnType<typeof setTimeout>>();

export function initEmailCopy(root: ParentNode = document) {
  // A step whose screen holds something private (HelpPanel's data-sensitive): no Copy key, nothing
  // written to the clipboard (the fake-captcha lesson: a page that fills it is the attack).
  if (document.querySelector('[data-help][data-sensitive]')) return;
  for (const hint of root.querySelectorAll<HTMLElement>('[data-email-hint]')) {
    if (hint.dataset.js) hint.textContent = hint.dataset.js;
  }
  for (const button of root.querySelectorAll<HTMLButtonElement>('[data-copy-email]')) {
    if (button.dataset.ready) continue;
    button.dataset.ready = 'true';
    button.hidden = false;
    button.addEventListener('click', () => copyAddress(button));
  }
}

async function copyAddress(button: HTMLButtonElement) {
  const box = button.closest<HTMLElement>('[data-email-copy]');
  const link = box?.querySelector<HTMLElement>('.email-address');
  const label = button.querySelector<HTMLElement>('.email-copy-label');
  const status = box?.querySelector<HTMLElement>('[data-email-status]');
  const address = button.dataset.copyEmail;
  if (!box || !link || !label || !status || !address) return;
  const copied = await copyText(address, link);
  clearTimeout(timers.get(box));
  // Empty first, so pressing again is said again.
  status.textContent = '';
  if (copied) {
    box.dataset.state = 'copied';
    label.textContent = button.dataset.copied ?? '';
    setTimeout(() => {
      status.textContent = button.dataset.copiedSay ?? '';
    }, 50);
    timers.set(
      box,
      setTimeout(() => {
        delete box.dataset.state;
        label.textContent = button.dataset.copy ?? '';
        status.textContent = '';
      }, COPIED_MS),
    );
  } else {
    box.dataset.state = 'failed';
    label.textContent = button.dataset.copy ?? '';
    setTimeout(() => {
      status.textContent = button.dataset.failed ?? '';
    }, 50);
  }
}

/** Put text on the clipboard: the clipboard API, else the old select-and-copy. False when neither worked. */
export async function copyText(raw: string, link: HTMLElement): Promise<boolean> {
  // The word joiner that keeps "Wi-Fi" on one line (src/lib/content.ts › keepShortHyphens) stays out of the clipboard.
  const text = raw.replaceAll('\u2060', '');
  try {
    if (window.isSecureContext && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Not allowed here: try the old way.
  }
  const selection = window.getSelection();
  if (!selection) return false;
  const range = document.createRange();
  range.selectNodeContents(link);
  selection.removeAllRanges();
  selection.addRange(range);
  try {
    // Deprecated, but the only way in old browsers; the address is the selection, so it is what goes.
    if (document.execCommand('copy')) {
      selection.removeAllRanges();
      return true;
    }
  } catch {
    // Falls through: the address stays selected for copying by hand.
  }
  return false;
}
