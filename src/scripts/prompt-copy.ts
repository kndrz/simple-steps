/**
 * The "Copy" key of the words a step sends to an AI app (src/components/PromptCopy.astro) and of the
 * ready question in the "Stuck?" sheet. The key stays "Copied" once pressed: the learner goes to
 * another tab and comes back, and must still see it worked. Without the clipboard the words are
 * unfolded and selected, and a calm line in sight says how to copy them by hand: on a touch screen
 * hold a finger on them, with a keyboard Ctrl and C. Without JavaScript the key stays hidden.
 *
 * Folded to three lines on every screen (player.css): "Show all the text" unfolds them, a real
 * button (Enter, Space, aria-expanded), in sight only while lines are hidden. Pressing the words
 * themselves still unfolds them for a finger or a mouse.
 */
import { copyText } from './email-copy';
import { showAboveKeys } from './fit';
import { familyOf, pathOf } from './open-link';

export function initPromptCopy(root: ParentNode = document, userAgent = navigator.userAgent) {
  const family = familyOf(userAgent);
  const path = pathOf(userAgent);
  for (const words of root.querySelectorAll<HTMLElement>('[data-device-words]')) words.textContent = `${words.dataset[family] ?? ''} `;
  for (const button of root.querySelectorAll<HTMLButtonElement>('[data-prompt-copy]')) {
    const box = button.closest<HTMLElement>('[data-prompt]');
    const words = box?.querySelector<HTMLElement>('[data-prompt-text]');
    const label = button.querySelector<HTMLElement>('[data-prompt-label]');
    const status = box?.querySelector<HTMLElement>('[data-prompt-status]');
    if (!box || !words || !label || !status) continue;
    button.hidden = false;
    box.dataset.ready = '';
    // A lesson for phones only, read on a computer (review of PR 94; walkthrough round 8, lesson 35
    // step 2): the words are written on the phone, and a copy here can't reach it. No Copy key, the
    // words stay to read; Next takes the amber. An iPad writes them itself, as an iPhone does (pathOf).
    if (path === 'computer' && button.dataset.phonesOnly !== undefined && button.closest('.player-say')) {
      button.hidden = true;
      const next = (root as Document | Element).querySelector<HTMLElement>('.player-nav [data-open-first]');
      if (next && !(root as Document | Element).querySelector('.player-say [data-open]')) {
        next.classList.remove('button-secondary');
        delete next.dataset.openFirst;
      }
    }
    const more = box.querySelector<HTMLButtonElement>('[data-prompt-more]');
    const what = box.querySelector<HTMLElement>('[data-prompt-what]');
    const unfold = (open: boolean) => {
      words.classList.toggle('is-open', open);
      if (more) {
        more.setAttribute('aria-expanded', String(open));
        more.textContent = (open ? more.dataset.less : more.dataset.more) ?? '';
      }
    };
    // The key shows only where the fold hides lines (a phone, long words): measured folded, whatever the state now.
    let foldable = false;
    const measure = () => {
      if (!more) return;
      const open = words.classList.contains('is-open');
      if (open) words.classList.remove('is-open');
      delete box.dataset.folded;
      foldable = words.scrollHeight > words.clientHeight + 1;
      if (open) words.classList.add('is-open');
      more.hidden = !foldable;
      // Folded: two lines and "…", the key on the third line of its own, never over a cut word (walk 320, item 7).
      if (foldable) box.dataset.folded = '';
      if (!foldable && open) unfold(false);
    };
    // Three lines in sight on a phone; pressing the words shows them all (and again folds them).
    words.addEventListener('click', () => {
      if (!foldable) return;
      unfold(!words.classList.contains('is-open'));
    });
    more?.addEventListener('click', () => {
      unfold(!words.classList.contains('is-open'));
      more.scrollIntoView({ block: 'nearest' });
    });
    measure();
    // The box sits in a closed sheet ("Stuck?") or the screen turns: measure again when its size changes.
    if (more && typeof ResizeObserver === 'function') new ResizeObserver(measure).observe(words);
    button.addEventListener('click', async () => {
      const copied = await copyText((words.textContent ?? '').trim(), words);
      box.dataset.state = copied ? 'copied' : 'failed';
      if (copied) {
        label.textContent = button.dataset.copied ?? '';
        // "Copied", not "Copied the text": the name follows the key's visible word.
        if (what) what.textContent = '';
      } else {
        // copyText left the words selected: show all of them, so what is selected is what is seen.
        unfold(true);
        measure();
      }
      // The amber walks on (docs/DESIGN.md, "The marker"): 1 Copy, then 2 Open, then Next. Only for the
      // step's own words, and only once they are really copied: a failed copy keeps Copy amber, so
      // nobody pastes what was in the clipboard before. "Stuck?"'s question leaves the step alone.
      // The Open key turning amber comes into sight with line 3 and the way back under it (live
      // review 2026-12-24, F1: they stood under Back / Next, and learners left without reading them).
      if (copied && button.closest('.player-say') && !button.classList.contains('button-secondary')) {
        button.classList.add('button-secondary');
        const open = root.querySelector<HTMLElement>('.player-say [data-open]');
        const next = root.querySelector<HTMLElement>('.player-nav [data-open-first]');
        if (open) {
          open.classList.remove('button-secondary');
          showAboveKeys(open.closest('[data-open-site]') ?? open);
        } else if (next) {
          next.classList.remove('button-secondary');
          delete next.dataset.openFirst;
        }
      }
      status.textContent = '';
      setTimeout(() => {
        const touch = window.matchMedia?.('(pointer: coarse)').matches;
        status.textContent = (copied ? button.dataset.say : touch ? button.dataset.failedTouch : button.dataset.failed) ?? '';
        // The unfolded words push the line down: bring it above the bottom bar (scroll-padding keeps the bar's room).
        if (!copied) status.scrollIntoView({ block: 'nearest' });
      }, 50);
    });
  }
}
