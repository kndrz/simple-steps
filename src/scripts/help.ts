/**
 * "Stuck?": turns the help section at the end of the step into a sheet over the step.
 * Sharing uses the device's own share sheet (messages, email); where there is none, the link is copied.
 * Nothing is sent anywhere by this website.
 */
import { canDialog, closeOnBackdrop, openDialog } from './dialog';
import { shareKey } from './share';

export function initHelp() {
  const section = document.querySelector<HTMLElement>('[data-help]');
  const openers = document.querySelectorAll<HTMLAnchorElement>('[data-help-open]');
  if (!section || openers.length === 0) return;

  initShare(section);

  const dialog = document.createElement('dialog');
  if (!canDialog(dialog)) return; // old browser: the link jumps to the section, which is fine
  dialog.className = 'sheet';
  dialog.setAttribute('aria-labelledby', 'help-title');
  // In the sheet the dialog carries the name: the section inside it, named the same, would be said twice.
  section.removeAttribute('aria-labelledby');
  const inner = document.createElement('div');
  inner.className = 'sheet-inner';
  dialog.append(inner);
  inner.append(section);
  document.body.append(dialog);
  closeOnBackdrop(dialog);

  const closeRow = section.querySelector<HTMLElement>('[data-help-close-row]');
  if (closeRow) closeRow.hidden = false;
  section.querySelector('[data-help-close]')?.addEventListener('click', () => dialog.close());

  for (const opener of openers) {
    // From here on it opens a sheet instead of jumping down the page: say so, and take Space like a button.
    opener.setAttribute('role', 'button');
    opener.setAttribute('aria-haspopup', 'dialog');
    const open = (e: Event) => {
      e.preventDefault();
      openDialog(dialog, opener);
      section.querySelector<HTMLElement>('#help-title')?.focus();
    };
    opener.addEventListener('click', open);
    opener.addEventListener('keydown', (e) => {
      if (e.key === ' ') open(e);
    });
  }
}

function initShare(section: HTMLElement) {
  const item = section.querySelector<HTMLElement>('[data-share-item]');
  const button = section.querySelector<HTMLButtonElement>('[data-share]');
  const status = section.querySelector<HTMLElement>('[data-share-status]');
  if (!item || !button || !status) return;
  // The step's own address, without what follows # (a fragment is this device's, not the helper's).
  // A step whose screen holds something private (`sensitive:`, data-sensitive) writes nothing to the
  // clipboard: a page that fills it is how a fake check robs people (the fake-captcha lesson).
  item.hidden = !shareKey(button, status, () => location.href.split('#')[0] ?? location.href, {
    copy: !section.hasAttribute('data-sensitive'),
  });
}
