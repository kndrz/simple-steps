/**
 * "Try it" (src/components/TryIt.astro): the look-alike screen answers the learner. One task at a
 * time: a press on the right part, the right words typed into our field, or the right answer
 * picked moves on to the next task with a plain "Right."; anything else says where to look, and
 * the hint names it and rings the part. Nothing is stored, counted or sent, and nothing happens
 * by itself: the screen changes only when the learner presses or types.
 *
 * Every word is already in the page (a <template>); this only clones, shows and hides, so it
 * needs no HTML from strings (Trusted Types stay happy).
 *
 * The task the learner works on stays in sight: on each new task its words are scrolled into
 * view (the task above the screen, or for typing the same words as the label over our field), clear
 * of the Back / Next keys at the bottom and of a phone's keyboard (the visual viewport).
 */
import { judge } from '../lib/practice-match';

interface TaskData {
  do: 'tap' | 'type' | 'choose';
  show?: string;
  target: string[];
  accept: string[];
  typos: boolean;
  wrong: string[];
}
interface TryData {
  lang: string;
  states: string[];
  tasks: TaskData[];
  done: { show?: string };
}

export function initTryIt() {
  for (const root of document.querySelectorAll<HTMLElement>('[data-try]')) setUp(root);
}

function setUp(root: HTMLElement) {
  const data = JSON.parse(root.querySelector('[data-try-data]')?.textContent || 'null') as TryData | null;
  const screen = root.querySelector<HTMLElement>('[data-try-screen]');
  const texts = root.querySelector<HTMLTemplateElement>('template[data-try-texts]')?.content;
  const count = root.querySelector<HTMLElement>('[data-try-count]');
  const feedback = root.querySelector<HTMLElement>('[data-try-feedback]');
  const ask = root.querySelector<HTMLElement>('[data-try-ask]');
  const form = root.querySelector<HTMLFormElement>('form[data-try-type]');
  const input = form?.querySelector<HTMLInputElement>('input');
  const typeAsk = form?.querySelector<HTMLElement>('[data-try-type-ask]');
  const hintKey = root.querySelector<HTMLButtonElement>('[data-try-hint]');
  const restartKey = root.querySelector<HTMLButtonElement>('[data-try-restart]');
  if (!data || !screen || !texts || !count || !feedback || !ask || !form || !input || !typeAsk || !hintKey || !restartKey) return;
  /**
   * The step's "Open chatgpt.com" key (src/components/OpenKey.astro) waits under the step's text.
   * When the practice is finished it moves under "Practice finished." (`[data-try-open]`), in sight
   * above Back / Next and with the focus: the done text says to press it. "Practise again" puts it back.
   * Until then it is a plain key (the practice comes first); finished, it is the amber one, unless
   * the learner has pressed it already (src/scripts/open-link.ts swaps it with "I did it, next").
   */
  const openSite = document.querySelector<HTMLElement>('.player-body [data-open-site]');
  const openSpot = root.querySelector<HTMLElement>('[data-try-open]');
  const openHome = document.createComment('open key');
  openSite?.before(openHome);
  const openKey = openSite?.querySelector<HTMLElement>('[data-open][data-after-practice]');
  /** Amber (the next thing to press) once the practice is finished, while it has not been pressed. */
  const leadOpen = (lead: boolean) => {
    const pressed = !document.querySelector('.player-nav [data-open-first]');
    openKey?.classList.toggle('button-secondary', !lead || pressed);
  };

  const parts = () => [...screen.querySelectorAll<HTMLElement>('[data-part]')];
  /** Switch rows (settings): on or off now, and as practice.yaml set them. */
  const switches = new Map(parts().map((p) => [p, p.dataset.switch]));
  const initial = new Map(switches);
  let task = 0;
  let state = data.states[0] ?? '';
  let picked: string | undefined;
  const typed = new Map<string, string>();

  const clone = (key: string) => texts.querySelector(`[data-text="${CSS.escape(key)}"]`)?.cloneNode(true) as HTMLElement | undefined;
  const say = (key: string) => {
    const node = clone(key);
    feedback.replaceChildren(...(node ? [node] : []));
  };
  /** The answer to a press on the screen sits under it: bring it into view if the screen is tall (no animation). */
  const sayUnder = (key: string) => {
    say(key);
    feedback.scrollIntoView({ block: 'nearest' });
  };
  const visible = (el: HTMLElement) => !el.closest('[hidden]');

  /** The parts of the screen as they are now: the state on view, the item picked, typed words, switches. */
  function draw() {
    const current = data!.tasks[task];
    for (const el of screen!.querySelectorAll<HTMLElement>('[data-try-state]')) el.hidden = el.dataset.tryState !== state;
    for (const el of screen!.querySelectorAll<HTMLElement>('[data-try-item]')) {
      const items = [...(el.parentElement?.querySelectorAll<HTMLElement>(':scope > [data-try-item]') ?? [])];
      const chosen = items.find((x) => x.dataset.tryItem === picked) ?? items[0];
      el.hidden = el !== chosen;
    }
    const typing = current?.do === 'type' ? current.target[0] : undefined;
    // A field shows what was typed into it; a results page's box shows what was searched for,
    // from its own box or the address bar (data-mirror="search-box address": the first typed).
    const typedIn = (ids: string | undefined) =>
      (ids ?? '')
        .split(' ')
        .map((id) => typed.get(id))
        .find(Boolean);
    for (const field of screen!.querySelectorAll<HTMLElement>('[data-mirror]')) field.textContent = typedIn(field.dataset.mirror) ?? '';
    // The address bar: what is typed into it, else the address of what is on view.
    const address = typing === 'address' ? (typed.get('address') ?? '') : addressOnView();
    if (address !== undefined) for (const bar of screen!.querySelectorAll<HTMLElement>('[data-address-bar]')) bar.textContent = address;
    for (const ph of screen!.querySelectorAll<HTMLElement>('[data-placeholder-of]')) ph.hidden = Boolean(typedIn(ph.dataset.placeholderOf));
    for (const p of parts()) {
      p.classList.toggle('is-typing', p.dataset.part === typing);
      p.classList.remove('is-hinted');
      const on = switches.get(p);
      if (on !== undefined) {
        p.dataset.switch = on;
        const word = p.querySelector<HTMLElement>('[data-switch-word]');
        if (word) word.textContent = (on === 'true' ? word.dataset.on : word.dataset.off) ?? '';
      }
    }
  }

  function addressOnView(): string | undefined {
    const shown = [...screen!.querySelectorAll<HTMLElement>('[data-address]')].filter(visible);
    return shown.at(-1)?.dataset.address;
  }

  /** Ask task n (or say it is finished), and put focus where the learner acts next. */
  function present(focus: boolean) {
    const current = data!.tasks[task];
    for (const list of root.querySelectorAll<HTMLElement>('[data-try-options]')) list.hidden = list.dataset.tryOptions !== String(task);
    form!.hidden = current?.do !== 'type';
    hintKey!.hidden = !current;
    restartKey!.hidden = Boolean(current);
    if (current) {
      if (current.show) state = current.show;
      count!.textContent = (count!.dataset.template ?? '').replace('{n}', String(task + 1)).replace('{total}', String(data!.tasks.length));
      const words = clone(`ask-${task}`);
      ask!.replaceChildren(...(words ? [words] : []));
      if (current.do === 'type') {
        input!.value = typed.get(current.target[0] ?? '') ?? '';
        // The label over our field: the task's words again (phrasing only: the <p>'s children).
        typeAsk!.replaceChildren(...[...(clone(`ask-${task}`)?.childNodes ?? [])]);
        typeAsk!.lang = data!.lang;
      }
    } else {
      if (data!.done.show) state = data!.done.show;
      count!.textContent = '';
      ask!.replaceChildren();
    }
    draw();
    if (!focus) return;
    if (current?.do === 'type') typeHere();
    else if (current) {
      ask!.focus({ preventScroll: true });
      reveal(ask!, ask!);
    } else if (openSite && openSpot) {
      openSpot.append(openSite);
      openSpot.hidden = false;
      leadOpen(true);
      openSite.querySelector<HTMLElement>('[data-open]')?.focus({ preventScroll: true });
      reveal(feedback!, openSpot);
    } else restartKey!.focus();
  }

  /** Into our field, with the words to type over it in sight. */
  function typeHere() {
    input!.focus({ preventScroll: true });
    reveal(typeAsk!, input!);
  }

  function right() {
    const done = task;
    task++;
    const finished = task === data!.tasks.length;
    // The answer first: it stands over our field, so the next task is brought into view after it.
    feedback!.replaceChildren(
      ...[clone(`right-${done}`), finished ? clone('done') : undefined].filter((x): x is HTMLElement => Boolean(x)),
    );
    present(true);
  }

  screen.addEventListener('click', (event) => {
    const part = (event.target as Element).closest<HTMLElement>('[data-part]');
    if (!part) return;
    const current = data!.tasks[task];
    if (!current) return; // finished: the screen just sits there
    const id = part.dataset.part ?? '';
    if (current.do === 'type') {
      // Pressing the field again: the typing happens in our own field under the screen.
      if (current.target.includes(id)) typeHere();
      else sayUnder(`again-${task}`);
      return;
    }
    if (current.do === 'choose') {
      sayUnder(`again-${task}`);
      return;
    }
    if (current.target.includes(id)) {
      if (screen!.querySelector(`[data-try-item="${CSS.escape(id)}"]`)) picked = id;
      if (switches.get(part) !== undefined) {
        const flipped = switches.get(part) === 'true' ? 'false' : 'true';
        for (const p of parts()) if (p.dataset.part === id) switches.set(p, flipped);
      }
      right();
    } else {
      sayUnder(current.wrong.includes(id) ? `wrong-${task}-${id}` : `again-${task}`);
    }
  });

  input.addEventListener('input', () => {
    const current = data!.tasks[task];
    if (current?.do !== 'type') return;
    typed.set(current.target[0] ?? '', input!.value);
    draw();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const current = data!.tasks[task];
    if (current?.do !== 'type') return;
    const verdict = judge(input!.value, current.accept, { typos: current.typos, lang: data!.lang });
    if (verdict === 'right') right();
    else say(verdict === 'close' && clone(`close-${task}`) ? `close-${task}` : `again-${task}`);
  });

  root.addEventListener('click', (event) => {
    const option = (event.target as Element).closest<HTMLElement>('[data-option]');
    if (!option) return;
    if (option.hasAttribute('data-right')) right();
    else say(`again-${task}`);
  });

  hintKey.addEventListener('click', () => {
    const current = data!.tasks[task];
    if (!current) return;
    say(`hint-${task}`);
    for (const p of parts()) if (current.target.includes(p.dataset.part ?? '') && visible(p)) p.classList.add('is-hinted');
  });

  restartKey.addEventListener('click', () => {
    task = 0;
    state = data!.states[0] ?? '';
    picked = undefined;
    typed.clear();
    for (const [p, on] of initial) switches.set(p, on);
    feedback!.replaceChildren();
    if (openSite && openSpot && !openSpot.hidden) {
      openHome.after(openSite);
      openSpot.hidden = true;
      leadOpen(false);
    }
    present(false);
    ask!.focus();
  });

  // A phone's keyboard opens over the page after the field takes the focus: keep the task over it.
  window.visualViewport?.addEventListener('resize', () => {
    if (document.activeElement === input && !form.hidden) reveal(typeAsk, input);
  });

  root.hidden = false;
  present(false);
}

/**
 * Scroll as little as needed so that everything from the top of `first` to the bottom of `last` is
 * on view: inside the visual viewport (a phone's keyboard makes it smaller) and above the Back /
 * Next keys stuck to the bottom of a phone's screen. When it is taller than the room, its top wins.
 */
function reveal(first: HTMLElement, last: HTMLElement) {
  const vv = window.visualViewport;
  const room = 8;
  const top = (vv?.offsetTop ?? 0) + room;
  let bottom = (vv ? vv.offsetTop + vv.height : window.innerHeight) - room;
  const nav = document.querySelector<HTMLElement>('.player-nav');
  // The keys count only where they are stuck to the bottom of the screen (a phone), over the page.
  if (nav && ['sticky', 'fixed'].includes(getComputedStyle(nav).position)) {
    const keys = nav.getBoundingClientRect();
    if (keys.top < bottom) bottom = keys.top - room;
  }
  const from = first.getBoundingClientRect().top;
  const to = last.getBoundingClientRect().bottom;
  let by = 0;
  if (to - from > bottom - top || from < top) by = from - top;
  else if (to > bottom) by = to - bottom;
  if (Math.abs(by) >= 1) window.scrollBy({ top: by, behavior: 'instant' });
}
