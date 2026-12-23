/**
 * The "Copy" key of the words a step sends to an AI app (src/components/PromptCopy.astro) and of the
 * ready question in the "Stuck?" sheet. The key stays "Copied" once pressed: the learner goes to
 * another tab and comes back, and must still see it worked. Without the clipboard the words are
 * selected and a line says to copy them by hand; without JavaScript the key stays hidden.
 */
import { copyText } from './email-copy';
import { familyOf } from './open-link';

export function initPromptCopy(root: ParentNode = document, userAgent = navigator.userAgent) {
  const family = familyOf(userAgent);
  for (const words of root.querySelectorAll<HTMLElement>('[data-device-words]')) words.textContent = `${words.dataset[family] ?? ''} `;
  for (const button of root.querySelectorAll<HTMLButtonElement>('[data-prompt-copy]')) {
    const box = button.closest<HTMLElement>('[data-prompt]');
    const words = box?.querySelector<HTMLElement>('[data-prompt-text]');
    const label = button.querySelector<HTMLElement>('[data-prompt-label]');
    const status = box?.querySelector<HTMLElement>('[data-prompt-status]');
    if (!box || !words || !label || !status) continue;
    button.hidden = false;
    button.addEventListener('click', async () => {
      const copied = await copyText((words.textContent ?? '').trim(), words);
      box.dataset.state = copied ? 'copied' : 'failed';
      if (copied) label.textContent = button.dataset.copied ?? '';
      // The amber walks on (docs/DESIGN.md, "The marker"): 1 Copy, then 2 Open, then Next.
      if (!button.classList.contains('button-secondary')) {
        button.classList.add('button-secondary');
        const open = root.querySelector<HTMLElement>('.player-say [data-open]');
        const next = root.querySelector<HTMLElement>('.player-nav [data-open-first]');
        if (open) open.classList.remove('button-secondary');
        else if (next) {
          next.classList.remove('button-secondary');
          delete next.dataset.openFirst;
        }
      }
      status.textContent = '';
      setTimeout(() => {
        status.textContent = (copied ? button.dataset.say : button.dataset.failed) ?? '';
      }, 50);
    });
  }
}
