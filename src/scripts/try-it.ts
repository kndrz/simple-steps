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
 * A part to press and hold (`hold: true`, the messages screen: a message to copy, the box to paste
 * into) wants a finger that stays on it, as a phone does: on a touch screen a short tap says to hold
 * it longer. A mouse click and Enter count as they are (a keyboard cannot hold).
 *
 * The task the learner works on stays in sight: on each new task its words are scrolled into
 * view (the task above the screen, or for typing the same words as the label over our field), clear
 * of the Back / Next keys at the bottom and of a phone's keyboard (the visual viewport).
 *
 * And so does what the task asks to press (tests/e2e/fold.spec.ts presses it only once it is whole
 * and on top, above Back / Next, with nothing scrolled by hand):
 * - a part of the screen: on a phone, when it would be under the keys, the screen shows the part
 *   of its page around it, as a phone shows a page scrolled down (the bar above it stays; a dashed
 *   line at the top of the page says there is more above; on the smallest phone the bar goes too).
 *   On a new task the page is scrolled as little as needed to show the task's words and the part,
 *   the part first when both do not fit;
 * - the answers of a question: on a phone they stand right under the question, above the screen.
 *
 * A task missed on its first go (a wrong answer, or the hint) comes back once after the last one
 * (src/lib/practice-run.ts), under a line that says why ("This task comes back once, so it
 * sticks.") and with "Once more: 1 of 2" over it; the screen is as it was when the task was first
 * asked, or the variant's own. "Practice finished." and the Open key come after it. Kept in memory
 * only: a reload starts the practice clean.
 */
import { addressPieces } from '../lib/address-breaks';
import { judge } from '../lib/practice-match';
import { countNow, missTurn, passTurn, type Run, startRun, turnNow } from '../lib/practice-run';
import { LAYOUT_CHANGED } from './come-back';
import { wayOf } from './open-link';

interface TaskData {
  do: 'tap' | 'type' | 'choose';
  show?: string;
  target: string[];
  accept: string[];
  typos: boolean;
  wrong: string[];
  /** Press and hold: a touch must stay HOLD_MS on the part. */
  hold?: boolean;
  /** What the field holds as the task starts (words with a mistake to fix). */
  start?: string;
}
interface TryData {
  lang: string;
  states: string[];
  tasks: TaskData[];
  /** Per task: its variant (`screen`: drawn on a screen of its own, data-try-variant), or null. */
  variants: ((TaskData & { screen: boolean }) | null)[];
  done: { show?: string };
}
/** The screen as it is at a moment: what a task coming back starts from. */
interface Scene {
  state: string;
  picked?: string;
  typed: Map<string, string>;
  switches: Map<HTMLElement, string | undefined>;
}

export function initTryIt() {
  // A step with a Try it of its own for this browser (practice.yaml `browser:`, lesson 0's iPhone
  // step for Chrome, Firefox and Edge): it takes the place of the step's own, as the step's words do.
  const way = wayOf(navigator.userAgent);
  for (const tpl of document.querySelectorAll<HTMLTemplateElement>('template[data-try-way]')) {
    const own = tpl.parentElement?.querySelector(':scope > [data-try]');
    if (tpl.dataset.tryWay === way && own) {
      const copy = tpl.content.cloneNode(true) as DocumentFragment;
      // A script put in by script breaks Trusted Types (`require-trusted-types-for 'script'`, a
      // console error on every iPhone Chrome visit): its data goes in a hidden element instead.
      for (const script of copy.querySelectorAll('script[data-try-data]')) {
        const data = document.createElement('div');
        data.hidden = true;
        data.setAttribute('data-try-data', '');
        data.textContent = script.textContent;
        script.replaceWith(data);
      }
      own.replaceWith(copy);
    }
    tpl.remove();
  }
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
  const panel = root.querySelector<HTMLElement>('[data-try-panel]');
  if (!data || !screen || !texts || !count || !feedback || !ask || !form || !input || !typeAsk || !hintKey || !restartKey || !panel) return;
  /**
   * The step's "Open chatgpt.com" key (src/components/OpenKey.astro) waits under the step's text.
   * When the practice is finished it moves under "Practice finished." (`[data-try-open]`), in sight
   * above Back / Next and with the focus: the done text says to press it. "Practise again" puts it back.
   * Until then it is a plain key (the practice comes first); finished, it is the amber one, unless
   * the learner has pressed it already (src/scripts/open-link.ts swaps it with "Continue").
   */
  const openSite = document.querySelector<HTMLElement>('.player-say [data-open-site]');
  const openSpot = root.querySelector<HTMLElement>('[data-try-open]');
  /**
   * A Try it on a later step of an app tour or a stay-safe lesson (decision 009) goes on in the tab
   * an earlier key opened: "Do this step in the ChatGPT tab." stands under the title
   * (src/components/WayBack.astro). Read there, it sends the learner away before the practice; it
   * belongs to the real task, so it moves to the top of the step's words (`.player-say`), after the
   * practice. It keeps its "Tab gone? Open … again", so the copy after the text for the shortest
   * phones (`.reopen-after`, player.css) goes: one of the two, never both. Without JavaScript the
   * practice is hidden and the line stays under the title.
   */
  const siteLine = document.querySelector<HTMLElement>('.player-head > [data-way-back="site"]');
  const stepWords = document.querySelector<HTMLElement>('.player-say');
  if (siteLine && stepWords) {
    stepWords.prepend(siteLine);
    document.querySelector('.player-body > .reopen-after')?.remove();
  }
  const openHome = document.createComment('open key');
  openSite?.before(openHome);
  const openKey = openSite?.querySelector<HTMLElement>('[data-open][data-after-practice]');
  /** Amber (the next thing to press) once the practice is finished, while it has not been pressed. */
  const leadOpen = (lead: boolean) => {
    const pressed = !document.querySelector('.player-nav [data-open-first]');
    openKey?.classList.toggle('button-secondary', !lead || pressed);
  };

  const parts = () => [...screen.querySelectorAll<HTMLElement>('[data-part]')];
  /** Switch and tick box rows (settings): on or off now, and as practice.yaml set them. */
  const switches = new Map(parts().map((p) => [p, p.dataset.switch]));
  const initial = new Map(switches);
  /** The tasks in the order they are asked: the first go, then the ones coming back (practice-run.ts). */
  let run: Run = startRun(data.tasks.length);
  const hasVariant = (i: number) => Boolean(data.variants?.[i]);
  /** The task asked now (its variant's data when it comes back as its variant), or undefined at the end. */
  const now = (): TaskData | undefined => {
    const turn = turnNow(run);
    if (!turn) return undefined;
    return (turn.variant ? data.variants[turn.task] : undefined) ?? data.tasks[turn.task];
  };
  /** Where the words of the task asked now are in the <template>: `2` (task 3), `v2` (its variant). */
  const key = () => {
    const turn = turnNow(run);
    return turn ? `${turn.variant ? 'v' : ''}${turn.task}` : '';
  };
  /** A wrong answer or the hint: the task comes back once, after the last (a first go only). */
  const missed = () => {
    run = missTurn(run);
  };
  /** The screen as each task's first go began, and as the first go ended. */
  const scenes = new Map<number, Scene>();
  let ended: Scene | undefined;
  let state = data.states[0] ?? '';
  let picked: string | undefined;
  const typed = new Map<string, string>();
  /** A finger on a part to hold (`hold: true`): the part and the timer that makes it count. */
  let held: { part: HTMLElement; timer: number } | undefined;
  /** A finger came down on a part to hold and is still there; when the last such finger came up. */
  let fingerDown = false;
  let liftedAt = 0;
  /** The click a browser may send after that finger (none after a long press): answered already. */
  let swallowClick = false;

  const clone = (name: string) => texts.querySelector(`[data-text="${CSS.escape(name)}"]`)?.cloneNode(true) as HTMLElement | undefined;
  const say = (name: string) => {
    const node = clone(name);
    feedback.replaceChildren(...(node ? [node] : []));
  };
  /**
   * The answer to a try that was not right, in view above the Back / Next keys (and a phone's
   * keyboard), with `near` (what the learner may press next: the answers, our field, the part
   * pressed) when both fit; else the answer whole. No animation.
   */
  const sayWhy = (name: string, near?: HTMLElement) => {
    say(name);
    const first = near && near.getBoundingClientRect().top < feedback.getBoundingClientRect().top;
    if (!near) reveal(feedback, feedback);
    else if (first) reveal(near, feedback, true);
    else reveal(feedback, near);
    clearAfterPress();
  };
  const visible = (el: HTMLElement) => !el.closest('[hidden]');

  const keep = (): Scene => ({ state, picked, typed: new Map(typed), switches: new Map(switches) });
  const restore = (scene: Scene) => {
    state = scene.state;
    picked = scene.picked;
    typed.clear();
    for (const [field, words] of scene.typed) typed.set(field, words);
    for (const [part, on] of scene.switches) switches.set(part, on);
  };
  /** `base` with what changed from `from` to `to`: the item picked, words typed, switches. */
  const carried = (base: Scene, from: Scene, to: Scene): Scene => {
    const typedNow = new Map(base.typed);
    for (const [field, words] of to.typed) if (from.typed.get(field) !== words) typedNow.set(field, words);
    const switchesNow = new Map(base.switches);
    for (const [part, on] of to.switches) if (from.switches.get(part) !== on) switchesNow.set(part, on);
    return { state: base.state, picked: to.picked !== from.picked ? to.picked : base.picked, typed: typedNow, switches: switchesNow };
  };
  /**
   * The screen on view: the practice's own, or the one of a variant that changes its words
   * (`data-try-variant`, task by task); the others hidden.
   */
  function showScreen() {
    const turn = turnNow(run);
    const own = turn?.variant && data!.variants[turn.task]?.screen ? String(turn.task) : '';
    for (const el of screen!.children) if (el instanceof HTMLElement) el.hidden = (el.dataset.tryVariant ?? '') !== own;
  }

  /** The parts of the screen as they are now: the state on view, the item picked, typed words, switches. */
  function draw() {
    const current = now();
    for (const el of screen!.querySelectorAll<HTMLElement>('[data-try-state]')) el.hidden = el.dataset.tryState !== state;
    // A computer's tabs (the tabs screen): the tab of the page on view looks open.
    for (const tab of screen!.querySelectorAll<HTMLElement>('[data-tab]')) tab.classList.toggle('is-open', tab.dataset.tab === state);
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
    // It may wrap after a dot or a slash (practice.css, .try-address): a <wbr> between the pieces.
    if (address !== undefined)
      for (const bar of screen!.querySelectorAll<HTMLElement>('[data-address-bar]'))
        bar.replaceChildren(...addressPieces(address).flatMap((piece, i) => (i ? [document.createElement('wbr'), piece] : [piece])));
    for (const ph of screen!.querySelectorAll<HTMLElement>('[data-placeholder-of]')) ph.hidden = Boolean(typedIn(ph.dataset.placeholderOf));
    for (const p of parts()) {
      p.classList.toggle('is-typing', p.dataset.part === typing);
      p.classList.remove('is-hinted');
      const on = switches.get(p);
      if (on !== undefined) {
        p.dataset.switch = on;
        const word = p.querySelector<HTMLElement>('[data-switch-word]');
        if (word) word.textContent = (on === 'true' ? word.dataset.on : word.dataset.off) ?? '';
        // A tick box: the ticked or the empty box.
        for (const box of p.querySelectorAll<HTMLElement>('[data-tick]')) box.hidden = box.dataset.tick !== on;
      }
    }
  }

  /** What the task asks to press, as it is on view now: a part of the screen, or the list of answers. */
  function targetOf(current: TaskData | undefined): HTMLElement | undefined {
    if (current?.do === 'tap') return parts().find((p) => current.target.includes(p.dataset.part ?? '') && visible(p));
    if (current?.do === 'choose') return root.querySelector<HTMLElement>(`[data-try-options="${key()}"]`) ?? undefined;
    return undefined;
  }

  /**
   * The page of the screen as a phone shows it, scrolled down just enough for `target` to end above
   * `bottom`, never further than its own top: the part stays whole under the bar. On a phone too
   * short for that (the first iPhone SE), the frame scrolls on past its bar too, so the screen is
   * a window around the part, as a picture is around its marks. Nothing when `target` is no part
   * of the screen, or already in place.
   */
  /**
   * What must stand whole above the keys with the part a task asks to press: a chat's send key brings its
   * box with it, as the question written in it (`draft:`, lesson 5) is what the task sends (review of PR
   * 506: at 320 × 568 the box ran under Back / Next and was hidden, only the send key showed).
   */
  function wholeOf(target: HTMLElement): HTMLElement {
    return target.closest<HTMLElement>('.try-compose') ?? target;
  }

  function showPart(target: HTMLElement | undefined, bottom: number, frameToo = true, keep: HTMLElement | null = null) {
    uncut();
    const page = target && screen!.contains(target) ? target.closest<HTMLElement>('[data-try-state]') : null;
    if (!target || !page) return;
    const frame = frameToo ? page.closest<HTMLElement>('.try-window, .try-phone') : null;
    for (const box of frame ? [page, frame] : [page]) {
      // Measured as cut: the dashed line on top (practice.css) pushes the parts down; measured
      // before it, the part would end that much under the page's bottom edge.
      box.classList.add('is-cut');
      const part = wholeOf(target).getBoundingClientRect();
      const edge = box.getBoundingClientRect();
      const inner = edge.top + box.clientTop; // under its border
      // Never past the top of the row that holds the part: a key row (settings, `key: true`) has
      // more air over its key than AIR, and the line ran 2px inside that row (lesson 29 at 320 × 568,
      // the first lesson whose first task asks for such a key).
      const rowTop = target.closest('li')?.getBoundingClientRect().top ?? part.top;
      // Nor past the top of the row the task names (`keep`, contextOf): the page keeps it in sight.
      const most = Math.min(part.top - AIR, rowTop, keep ? keep.getBoundingClientRect().top - AIR : Number.POSITIVE_INFINITY) - inner;
      const by = betweenRows(box, inner, Math.ceil(Math.min(part.bottom - bottom, most)), part, bottom);
      if (by < 1) {
        box.classList.remove('is-cut');
        continue;
      }
      box.style.setProperty('max-height', `${Math.floor(edge.height - by)}px`);
      box.scrollTop = by;
    }
  }

  /**
   * Where a cut page starts: between two of its rows, never through one (look round 4: half a
   * row's words peeked over the dashed line). The rows the line would cut go out whole while the
   * part to press keeps its air under the line (or at least stays whole); else they stay whole
   * while that part still ends above `bottom`; else the cut stays where it was.
   */
  function betweenRows(box: HTMLElement, inner: number, by: number, part: DOMRect, bottom: number) {
    const rows = [...box.querySelectorAll<HTMLElement>('li, p, [data-part], .try-settings-head, .try-statusbar, .try-bar')];
    let at = by;
    for (let round = 0; round < 3; round++) {
      const line = inner + at;
      const cut = rows
        .filter((row) => {
          // A row its own page already scrolled out of sight (the frame is cut after its page).
          const page = row.parentElement?.closest<HTMLElement>('.is-cut');
          const top = page && page !== box ? page.getBoundingClientRect().top + page.clientTop : Number.NEGATIVE_INFINITY;
          const r = row.getBoundingClientRect();
          return r.height > 0 && r.top < line - 0.5 && r.bottom > line + 0.5 && r.bottom > top + 0.5;
        })
        .map((row) => row.getBoundingClientRect());
      if (!cut.length) return at;
      const top = Math.min(...cut.map((r) => r.top));
      const end = Math.max(...cut.map((r) => r.bottom));
      if (end <= part.top - AIR) at = Math.ceil(end - inner);
      else if (part.bottom - (top - inner) <= bottom) at = Math.floor(top - inner);
      else if (end <= part.top) at = Math.ceil(end - inner);
      else return by;
    }
    return at;
  }

  /** The screen as it is drawn: its page not scrolled, every part shown. */
  function uncut() {
    for (const box of screen!.querySelectorAll<HTMLElement>('.is-cut')) {
      box.classList.remove('is-cut');
      box.style.removeProperty('max-height');
      box.scrollTop = 0;
    }
    for (const part of screen!.querySelectorAll<HTMLElement>('.is-out')) part.classList.remove('is-out');
  }

  /**
   * As the step opens on a phone, the parts of the screen under the Back / Next keys are hidden:
   * none waits half under them, where a finger meant for it would press Next (axe, target-size).
   * Nothing moves; unseen, they take no finger (practice.css), and Tab still reaches them. They are back
   * as soon as the page scrolls or a key of the practice gets the focus, or with the next task.
   * What the task asks to press is whole above the keys (fitTarget): nothing stands above the
   * practice but the step's head. The come-back card waits after it (src/components/ComeBack.astro):
   * its keys too wait unseen while they stand under Back / Next (Try it round 4: at the end of the
   * practice its **Got it** stood half under them).
   */
  function hideUnderKeys() {
    const nav = document.querySelector<HTMLElement>('.player-nav');
    if (!nav) return;
    const keys = nav.getBoundingClientRect();
    const card = document.querySelector<HTMLElement>('.player-say > [data-come-back]:not([hidden])');
    // Only what stands under them: on a laptop they stand beside the screen (look round 4). Less than
    // half a pixel over their edge is not under them (as keepInView measures): with the one-row head
    // (2026-12-23) a window 44px lower left the next target 0.2px over it, hidden, not brought back.
    const under = [...parts(), ...(card?.querySelectorAll<HTMLElement>('button') ?? [])].filter((part) => {
      const r = part.getBoundingClientRect();
      return r.height > 0 && r.bottom > keys.top + 0.5 && r.top < keys.bottom - 0.5 && r.right > keys.left && r.left < keys.right;
    });
    if (!under.length) return;
    for (const part of under) part.classList.add('is-out');
    const back = new AbortController();
    const show = () => {
      for (const part of under) part.classList.remove('is-out');
      back.abort();
    };
    window.addEventListener('scroll', show, { passive: true, signal: back.signal });
    root.addEventListener('focusin', show, { signal: back.signal });
    card?.addEventListener('focusin', show, { signal: back.signal });
  }

  /**
   * The answers of a question stand under the screen, after the answer to the task before. On a
   * phone where they would not be on view there (under the Back / Next keys, `opening`: with
   * nothing scrolled; else: not on view together with the question), they move right under the
   * question, above the screen; the answer to the task before follows them.
   */
  function arrange(current: TaskData | undefined, opening: boolean) {
    const lists = [...panel!.querySelectorAll<HTMLElement>('[data-try-options]')];
    hintKey!.parentElement!.style.removeProperty('padding-top');
    if (screen!.nextElementSibling !== panel) screen!.after(panel!);
    hintKey!.parentElement!.before(...lists);
    const room = roomOnView();
    // One column (a phone, a tablet, a laptop with very big text); two columns keep the screen first, whatever the height.
    const phone = room.phone && oneColumn(root);
    const list = current?.do === 'choose' && phone ? targetOf(current) : undefined;
    if (!list) return;
    const end = list.getBoundingClientRect().bottom;
    if (opening ? end <= room.bottom : end - ask!.getBoundingClientRect().top <= room.bottom - room.top) return;
    screen!.before(panel!);
    panel!.prepend(...lists);
    // Room src/scripts/fit.ts gave the panel under the screen (a key cut by Back / Next) is not
    // needed here: the answers are placed here; fit.ts measures again after a change.
    panel!.style.removeProperty('margin-top');
  }

  /**
   * The page as it opened (or after a turn, or with the come-back card closed): the target whole
   * above the keys, nothing scrolled. When it still does not fit, the step's head gives way as on
   * a short phone (player.css, `.is-tight`): "Step 2 of 7" is left to the stones (screen readers
   * still hear it), the title and the stones get smaller. Then the frame's bar goes; last
   * (`.is-tighter`, the first iPhone SE) the lesson's name and "Task 1 of 2" are left to screen
   * readers too and the question with its answers takes the smallest text.
   */
  /**
   * The row a task about a part names besides it: the message just over a chat's box to type in ("Tap
   * the box under Ana's message"; the 320 × 568 walk: lesson 23 step 1 and lesson 26 step 2 scrolled
   * it out of sight over the box). Kept in sight when the part still fits (fitTarget).
   */
  function contextOf(target: HTMLElement | undefined): HTMLElement | null {
    if (!target?.closest('.try-compose')) return null;
    return target.closest('[data-try-state]')?.querySelector<HTMLElement>('.try-bubbles > li:last-child') ?? null;
  }

  function fitTarget() {
    const current = now();
    const player = root.closest<HTMLElement>('.player');
    player?.classList.remove('is-tight', 'is-tighter');
    // One column: the screen places its own parts (the target in view, the ones under the
    // keys unseen), so src/scripts/fit.ts leaves it where it stands (is-placed) and the room it may
    // have given it below goes back.
    const placed = roomOnView().phone && oneColumn(root);
    screen!.classList.toggle('is-placed', placed);
    if (placed) screen!.style.removeProperty('margin-top');
    uncut();
    arrange(current, true);
    const room = roomOnView();
    const target = targetOf(current);
    const fits = () => !target || wholeOf(target).getBoundingClientRect().bottom <= roomOnView().bottom;
    // The page of the screen first, then the step's head, the frame's bar last. With the row the
    // task names kept in sight first (contextOf); when even the tightest head leaves the part under
    // the keys that way, without it.
    const place = (keep: HTMLElement | null) => {
      player?.classList.remove('is-tight', 'is-tighter');
      showPart(target, room.phone ? room.bottom : Number.POSITIVE_INFINITY, false, keep);
      if (player && target && room.phone && !fits()) {
        player.classList.add('is-tight');
        showPart(target, roomOnView().bottom, false, keep);
        if (!fits()) showPart(target, roomOnView().bottom, true, keep);
        if (!fits()) {
          player.classList.add('is-tighter');
          showPart(target, roomOnView().bottom, true, keep);
        }
      }
    };
    const keep = room.phone ? contextOf(target) : null;
    place(keep);
    if (keep && !fits()) place(null);
    if (room.phone) {
      clearKeysRow();
      hideUnderKeys();
    }
  }

  /**
   * The answers placed above the screen (arrange), or the practice finished: **Show me a hint** or
   * **Start again** never waits half under Back / Next. Cut by them, its row moves down whole, just
   * below their top edge, as src/scripts/fit.ts moves a block (padding: a margin would fold into the
   * one above it).
   */
  function clearKeysRow(finished = false) {
    const nav = document.querySelector<HTMLElement>('.player-nav');
    if (!nav || (!finished && screen!.previousElementSibling !== panel)) return;
    const edge = nav.getBoundingClientRect().top;
    const key = (hintKey!.hidden ? restartKey! : hintKey!).getBoundingClientRect();
    if (key.height > 0 && key.top < edge - 0.5 && key.bottom > edge + 0.5) {
      hintKey!.parentElement!.style.setProperty('padding-top', `${Math.ceil(edge - key.top)}px`);
    }
  }

  /**
   * After a press on a phone the step has moved (bringIntoView) and the screen may have grown:
   * nothing of the practice waits half under Back / Next (look round 5: a row of the screen, or
   * **Show me a hint**, cut in two by them). The key's row moves down whole (clearKeysRow); the
   * parts of the screen under the keys wait unseen until the page scrolls, as when the step opened
   * (hideUnderKeys, once the move's own scroll has been told).
   */
  function clearAfterPress() {
    if (!roomOnView().phone) return;
    hintKey!.parentElement!.style.removeProperty('padding-top');
    clearKeysRow(true);
    requestAnimationFrame(() => hideUnderKeys());
  }

  /** After the learner acted: the task's words and what it asks to press on view, the target first. */
  function bringIntoView(current: TaskData) {
    const target = targetOf(current);
    const room = roomOnView();
    if (!target || !room.phone) {
      reveal(ask!, ask!);
      return;
    }
    // A question whose answers do not fit under it (a later task, a long language): the step gives
    // way as when it opened (fitTarget), the head first, then the smallest text. Once given, it
    // stays for the rest of the practice: nothing grows back under the learner's eyes.
    const player = root.closest<HTMLElement>('.player');
    const tall = () => target.getBoundingClientRect().bottom - ask!.getBoundingClientRect().top > roomOnView().bottom - roomOnView().top;
    if (player && current.do === 'choose' && oneColumn(root)) {
      if (tall()) player.classList.add('is-tight');
      if (tall()) player.classList.add('is-tighter');
    }
    // Room for both, as far as the screen's page may be scrolled: then the window scrolls the rest.
    const span = target.getBoundingClientRect().bottom - ask!.getBoundingClientRect().top;
    const over = span - (room.bottom - room.top);
    showPart(target, over > 0 ? target.getBoundingClientRect().bottom - over : Number.POSITIVE_INFINITY);
    reveal(ask!, target, true);
  }

  function addressOnView(): string | undefined {
    const shown = [...screen!.querySelectorAll<HTMLElement>('[data-address]')].filter(visible);
    return shown.at(-1)?.dataset.address;
  }

  /** Ask the task now (or say it is finished), and put focus where the learner acts next. */
  function present(focus: boolean) {
    const turn = turnNow(run);
    const current = now();
    // A first go starts from the screen as it is; a task coming back from the screen as its first
    // go began (the first go's end kept for "Practice finished."); the end from the first go's end.
    if (turn && !turn.back) scenes.set(turn.task, keep());
    else if (turn) {
      ended ??= keep();
      const scene = scenes.get(turn.task);
      if (scene) restore(scene);
    } else if (ended) restore(ended);
    showScreen();
    root.dataset.tryTurn = key();
    for (const list of root.querySelectorAll<HTMLElement>('[data-try-options]')) list.hidden = list.dataset.tryOptions !== key();
    form!.hidden = current?.do !== 'type';
    hintKey!.hidden = !current;
    restartKey!.hidden = Boolean(current);
    const n = countNow(run);
    if (current && n) {
      if (current.show) state = current.show;
      const template = (n.back ? count!.dataset.backTemplate : count!.dataset.template) ?? '';
      count!.textContent = template.replace('{n}', String(n.n)).replace('{total}', String(n.total));
      const words = clone(`ask-${key()}`);
      // Over a task coming back, one line why it is here (never how often it was missed).
      const why = turn?.back ? clone(turn.variant ? 'back-other' : 'back') : undefined;
      ask!.replaceChildren(...[why, words].filter((x): x is HTMLElement => Boolean(x)));
      if (current.do === 'type') {
        if (current.start !== undefined) typed.set(current.target[0] ?? '', current.start);
        input!.value = typed.get(current.target[0] ?? '') ?? '';
        // The label over our field: the task's words again (phrasing only: the <p>'s children).
        typeAsk!.replaceChildren(...[...(clone(`ask-${key()}`)?.childNodes ?? [])]);
        typeAsk!.lang = data!.lang;
      }
    } else {
      if (data!.done.show) state = data!.done.show;
      count!.textContent = '';
      ask!.replaceChildren();
    }
    draw();
    if (!focus) {
      fitTarget();
      return;
    }
    uncut();
    arrange(current, false);
    if (current?.do === 'type') {
      // Typing after typing: the field keeps the focus, so nothing announces the new task. Its words
      // go into the status line after the verdict, for a screen reader only (they stand above already).
      if (document.activeElement === input) {
        const next = document.createElement('span');
        next.className = 'visually-hidden';
        next.lang = data!.lang;
        next.textContent = ` ${clone(`ask-${key()}`)?.textContent ?? ''}`;
        feedback!.append(next);
      }
      typeHere();
    } else if (current) {
      ask!.focus({ preventScroll: true });
      bringIntoView(current);
      clearAfterPress();
    } else if (openSite && openSpot) {
      openSpot.append(openSite);
      openSpot.hidden = false;
      leadOpen(true);
      openSite.querySelector<HTMLElement>('[data-open]')?.focus({ preventScroll: true });
      reveal(feedback!, openSpot);
      // The Open key in view above Back / Next; Start again after it waits whole under them.
      if (roomOnView().phone) clearKeysRow(true);
    } else {
      // A chat with an answer written in advance (AI's, lesson 5): the answer is what the task was for, so it
      // stands in view with the verdict under it and takes the focus (screen readers read it), not **Practise
      // again** further down (review of PR 506).
      const reply = screen!.querySelector<HTMLElement>('[data-try-state]:not([hidden]) .try-reply');
      if (reply) {
        reply.tabIndex = -1;
        reply.focus({ preventScroll: true });
        // From the note over the chat ("only an example, written in advance") when the note and the answer
        // fit (with the verdict's first line where it does), so the scroll never hides it (walk of lesson 5);
        // otherwise from the answer.
        const note = screen!.querySelector<HTMLElement>('[data-try-state]:not([hidden]) .try-chat-note');
        const verdict = (feedback!.firstElementChild as HTMLElement | null) ?? feedback!;
        const { top, bottom } = roomOnView();
        // A longer answer on a phone: the note and the whole answer still, the verdict just under them.
        const fits = (end: Element) => note && end.getBoundingClientRect().bottom - note.getBoundingClientRect().top <= bottom - top;
        reveal(fits(verdict) || fits(reply) ? note! : reply, feedback!);
        // A key never half under Back / Next (too small to press, WCAG 2.5.8): Practise again, cut by
        // their top edge or by the window's bottom, goes wholly under them; the note and the verdict stay
        // in view (Back / Next are taller than the key).
        let key = restartKey!.getBoundingClientRect();
        if (key.top < bottom && key.bottom > bottom) window.scrollBy({ top: key.top - bottom, behavior: 'instant' });
        key = restartKey!.getBoundingClientRect();
        const past = key.bottom - window.innerHeight;
        if (key.top >= bottom - 0.5 && past > 0 && key.top - past >= bottom - 0.5) window.scrollBy({ top: past, behavior: 'instant' });
      } else restartKey!.focus();
      clearAfterPress();
    }
  }

  /** Into our field, with the words to type over it and its Enter key in sight. */
  function typeHere() {
    input!.focus({ preventScroll: true });
    // The line where letters go stands after the words already there (a mistake at the end to fix).
    input!.setSelectionRange(input!.value.length, input!.value.length);
    reveal(typeAsk!, form!);
    clearAfterPress();
  }

  function right() {
    const done = key();
    // A task coming back, done right: what it changed (the recipe opened, words typed, a switch)
    // stays for the end, which otherwise shows the first go's end (the recipe picked the first time).
    const turn = turnNow(run);
    const start = turn?.back ? scenes.get(turn.task) : undefined;
    if (ended && start) ended = carried(ended, start, keep());
    run = passTurn(run, hasVariant);
    const finished = !turnNow(run);
    // Done right to the end: the step's "Continue" may tick it (did-it.ts). Kept after "Practise again".
    if (finished) {
      root.dataset.tryFinished = '';
      remember();
    }
    // The answer first: it stands over our field, so the next task is brought into view after it.
    feedback!.replaceChildren(
      ...[clone(`right-${done}`), finished ? clone('done') : undefined].filter((x): x is HTMLElement => Boolean(x)),
    );
    present(true);
  }

  screen.addEventListener('click', (event) => {
    const part = (event.target as Element).closest<HTMLElement>('[data-part]');
    if (!part) {
      // A tap beside every part (a browser's page or address, a store's heading, the gap between two
      // keys) is where a beginner often taps first (round 10, lesson 0): say where to look rather than
      // nothing, on every screen. Not a miss: the task does not come back.
      const current = now();
      if (current?.do !== 'tap') return;
      const target = targetOf(current);
      sayWhy(`again-${key()}`, target);
      // A screen taller than the room (lesson 26 on a phone): the words win there, and the part they
      // point at went out of sight above them. It comes back whole, the words' first lines under it
      // (review of the tap beside a part: "the button is above", and nothing was).
      if (target && target.getBoundingClientRect().top < roomOnView().top - 0.5) reveal(target, feedback!);
      return;
    }
    // A finger on a part to hold was answered by the pointer events below; the click a browser may
    // send after it (a phone sends none after a long press) lands on what the next state shows.
    const answered = fingerDown || (swallowClick && Date.now() - liftedAt < TOUCH_CLICK_MS);
    swallowClick = false;
    if (!answered) pressPart(part);
  });

  /** The learner pressed (or held) this part: right, or where to look. */
  function pressPart(part: HTMLElement) {
    const current = now();
    if (!current) return; // finished: the screen just sits there
    const id = part.dataset.part ?? '';
    if (current.do === 'type') {
      // Pressing the field again: the typing happens in our own field under the screen.
      if (current.target.includes(id)) typeHere();
      else if (judge(input!.value, current.accept, { typos: current.typos, lang: data!.lang }) === 'right') {
        // The words are right and the learner went on without Enter (the send arrow, as in a real
        // chat): the words count, and the press counts too when it is the next task's (live review
        // 2026-12-28, finding 2: "Not here" on the send arrow, because a second Enter was needed).
        right();
        const next = now();
        if (next?.do === 'tap' && next.target.includes(id)) pressPart(part);
      } else {
        missed();
        sayWhy(`again-${key()}`, form!);
      }
      return;
    }
    if (current.do === 'choose') {
      missed();
      sayWhy(`again-${key()}`, targetOf(current));
      return;
    }
    if (current.target.includes(id)) {
      // What the part brings up next: the part itself (a result, an app, a message).
      if (screen!.querySelector(`[data-try-item="${CSS.escape(id)}"]`)) picked = id;
      if (switches.get(part) !== undefined) {
        const flipped = switches.get(part) === 'true' ? 'false' : 'true';
        for (const p of parts()) if (p.dataset.part === id) switches.set(p, flipped);
      }
      right();
    } else {
      missed();
      sayWhy(current.wrong.includes(id) ? `wrong-${key()}-${id}` : `again-${key()}`, part);
    }
  }

  /**
   * Press and hold with a finger: the part counts once the finger has stayed on it HOLD_MS (the
   * menu of a phone opens then too); a finger lifted sooner from the part to hold says to hold it
   * longer, from another part says where to look, as a press does. A finger that moves away (the
   * page scrolls) is no press at all. A finger lifted too soon is a miss: the task comes back once. The phone's own menu for a held button stays shut.
   */
  const letGo = () => {
    if (!held) return;
    window.clearTimeout(held.timer);
    held.part.classList.remove('is-pressed');
    const part = held.part;
    held = undefined;
    return part;
  };
  screen.addEventListener('pointerdown', (event) => {
    swallowClick = false; // a new press: its click is its own
    const part = (event.target as Element).closest<HTMLElement>('[data-part]');
    if (event.pointerType === 'mouse' || !part || !now()?.hold) return;
    letGo();
    fingerDown = true;
    part.classList.add('is-pressed');
    const timer = window.setTimeout(() => {
      if (letGo()) pressPart(part);
    }, HOLD_MS);
    held = { part, timer };
  });
  screen.addEventListener('pointerup', () => {
    if (!fingerDown) return;
    fingerDown = false;
    liftedAt = Date.now();
    swallowClick = true;
    const part = letGo();
    if (!part) return; // it counted already, while the finger was on it
    const current = now();
    // The right part, let go too soon: how to press it. Holding is the skill taught, so the task
    // comes back once, as after any other miss (decision 010).
    if (current?.do === 'tap' && current.target.includes(part.dataset.part ?? '')) {
      missed();
      sayWhy(`hold-${key()}`, part);
    } else pressPart(part);
  });
  screen.addEventListener('pointercancel', () => {
    fingerDown = false;
    letGo();
  });
  screen.addEventListener('contextmenu', (event) => {
    if (now()?.hold && (event.target as Element).closest('[data-part]')) event.preventDefault();
  });

  input.addEventListener('input', () => {
    const current = now();
    if (current?.do !== 'type') return;
    typed.set(current.target[0] ?? '', input!.value);
    draw();
  });

  // Enter held down answers once: its repeats fell on the next task's empty field, each one a miss.
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && event.repeat) event.preventDefault();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const current = now();
    if (current?.do !== 'type') return;
    const verdict = judge(input!.value, current.accept, { typos: current.typos, lang: data!.lang });
    if (verdict === 'right') right();
    else {
      missed();
      sayWhy(verdict === 'close' && clone(`close-${key()}`) ? `close-${key()}` : `again-${key()}`, form!);
    }
  });

  root.addEventListener('click', (event) => {
    const option = (event.target as Element).closest<HTMLElement>('[data-option]');
    if (!option) return;
    if (option.hasAttribute('data-right')) right();
    else {
      missed();
      sayWhy(`again-${key()}`, targetOf(now()));
    }
  });

  hintKey.addEventListener('click', () => {
    const current = now();
    if (!current) return;
    missed();
    say(`hint-${key()}`);
    for (const p of parts()) if (current.target.includes(p.dataset.part ?? '') && visible(p)) p.classList.add('is-hinted');
  });

  restartKey.addEventListener('click', () => {
    run = startRun(data!.tasks.length);
    // Practised again: Back no longer brings the end back.
    const { [memory]: _done, ...rest } = (history.state ?? {}) as Record<string, unknown>;
    history.replaceState(rest, '');
    scenes.clear();
    ended = undefined;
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
    ask!.focus({ preventScroll: true });
    uncut();
    arrange(data!.tasks[0], false);
    bringIntoView(data!.tasks[0]!);
  });

  // A phone's keyboard opens over the page after the field takes the focus: keep the task over it.
  window.visualViewport?.addEventListener('resize', () => {
    if (document.activeElement === input && !form.hidden) reveal(typeAsk, form);
  });

  /**
   * Finished, then Next and Back: the practice shows its end again, not its first task with the
   * mistake back in the field (live review 2026-12-28, finding 18). Kept in this page's own entry of
   * the browser's history only, nothing stored: a new visit starts afresh.
   */
  const memory = `try:${[...document.querySelectorAll('[data-try]')].indexOf(root)}`;
  function remember() {
    const all = parts();
    const end = ended ?? keep();
    const saved = {
      state: end.state,
      picked: end.picked,
      typed: [...end.typed],
      switches: [...end.switches].map(([p, on]) => [all.indexOf(p), on]),
    };
    history.replaceState({ ...(history.state ?? {}), [memory]: saved }, '');
  }
  // Only coming Back or Forward to the page brings its end again: a reload, or the same link opened again
  // (the browser keeps the entry and its state then), starts afresh, as docs/LESSONS.md says.
  const cameBack = (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined)?.type === 'back_forward';
  const back = (cameBack ? (history.state as Record<string, unknown> | null)?.[memory] : undefined) as
    | { state: string; picked?: string; typed: [string, string][]; switches: [number, string | undefined][] }
    | undefined;
  if (back) {
    const all = parts();
    while (turnNow(run)) run = passTurn(run, hasVariant);
    ended = {
      state: back.state,
      picked: back.picked,
      typed: new Map(back.typed),
      switches: new Map(back.switches.flatMap(([i, on]) => (all[i] ? [[all[i]!, on]] : []))),
    };
    feedback.replaceChildren(...[clone('done')].filter((x): x is HTMLElement => Boolean(x)));
    root.dataset.tryFinished = '';
  }

  root.hidden = false;
  // The screen is there: its "this browser can't show the practice" line goes (base.css).
  // All of them: a chat's question and answer for no JavaScript stands there too (lesson 5), and showed
  // the answer before Send once its 4 s were up.
  for (const late of root.parentElement?.querySelectorAll(':scope > [data-needs-js]') ?? []) late.remove();
  present(false);
  // The rows above settle after this (src/scripts/fit.ts, the fonts), the come-back card may close,
  // the phone may turn: the target finds its place again, nothing scrolled.
  requestAnimationFrame(fitTarget);
  void document.fonts?.ready.then(fitTarget);
  document.addEventListener(LAYOUT_CHANGED, () => {
    if (window.scrollY === 0) fitTarget();
  });
  /**
   * The page scrolled (a task brought into view, bringIntoView), then the window got lower (a
   * browser's bar shown, a window made smaller): what the task asks to press, now cut by Back / Next,
   * comes whole into view again (look round 5, the outside review: it stayed half under them). One
   * the learner scrolled out of sight themselves, or still whole, stays where it is. Then, as after
   * a press, nothing else of the practice waits half under the keys (clearAfterPress).
   */
  function keepInView() {
    const current = now();
    const target = current && (targetOf(current) ?? (current.do === 'type' && !form!.hidden ? form! : undefined));
    const room = roomOnView();
    const edge = room.bottom + AIR;
    const r = target?.getBoundingClientRect();
    if (current && r && r.height > 0 && r.bottom > edge + 0.5 && r.top < edge - 0.5) {
      if (target === form) reveal(typeAsk!, form!, true);
      else bringIntoView(current);
    }
    clearAfterPress();
  }
  let width = window.innerWidth;
  let height = window.innerHeight;
  let settle = 0;
  const again = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    if (window.scrollY === 0) fitTarget();
    else keepInView();
  };
  window.addEventListener('resize', () => {
    window.clearTimeout(settle);
    if (Math.abs(window.innerWidth - width) >= 1 || Math.abs(window.innerHeight - height) >= 60) return again();
    if (Math.abs(window.innerHeight - height) < 1) return;
    // A small change of height (a window a little lower, a browser's bar shown or hidden; outside
    // review of look round 3, as src/scripts/fit.ts): once it settles, the page at its top. Not
    // while the learner types (a phone's keyboard opening): nothing moves under their fingers; only
    // **Show me a hint** under the field moves down whole if the keys cut it (look round 5). The new
    // height counts there too: the window back at the old one is a change again (look round 6: a
    // bar hidden, then shown, left the hint half under the keys).
    settle = window.setTimeout(() => {
      if (!document.activeElement?.matches('input, textarea')) return again();
      height = window.innerHeight;
      clearAfterPress();
    }, 150);
  });
}

/** px kept between what is brought into view and the edges of the room (the keys, the top). */
const AIR = 8;
/** How long a finger stays on a part to hold before it counts (a phone opens its menu after about as long). */
const HOLD_MS = 500;
/** A click this soon after a finger on a part to hold is that finger's, already answered. */
const TOUCH_CLICK_MS = 1000;
/**
 * The step in one column, the practice above the step's words and the keys at the foot: a phone, a
 * tablet, or a laptop with the text twice as big (player.css decides by the step's room in rem, so
 * a media query in em, blind to the text size, would miss that laptop: look round 4, its task half
 * under Back / Next and what it asks to press under them).
 */
function oneColumn(root: HTMLElement) {
  const practice = root.closest('.player-try')?.getBoundingClientRect();
  const body = document.querySelector('.player-body')?.getBoundingClientRect();
  return !!practice && !!body && body.left < practice.right - 1 && body.right > practice.left + 1;
}

/**
 * Where things can be seen now, in the window's coordinates: inside the visual viewport (a phone's
 * keyboard makes it smaller) and above the Back / Next keys while they are stuck to the bottom of
 * a phone's screen, over the page (`phone`).
 */
function roomOnView() {
  const vv = window.visualViewport;
  const top = (vv?.offsetTop ?? 0) + AIR;
  let bottom = (vv ? vv.offsetTop + vv.height : window.innerHeight) - AIR;
  const nav = document.querySelector<HTMLElement>('.player-nav');
  const style = nav ? getComputedStyle(nav) : undefined;
  // Stuck: sticky with its bottom at 0. A screen under 24 lines (a phone's keyboard open) sets a
  // far-away bottom instead (player.css): the keys wait at the end of the step, nothing is under them.
  const phone = !!style && ['sticky', 'fixed'].includes(style.position) && Number.parseFloat(style.bottom) > -1;
  if (nav && phone) {
    const keys = nav.getBoundingClientRect();
    if (keys.top < bottom) bottom = keys.top - AIR;
  }
  return { top, bottom, phone };
}

/**
 * Scroll as little as needed so that everything from the top of `first` to the bottom of `last` is
 * on view (roomOnView). When it is taller than the room, its top wins, or its end with `lastWins`
 * (what is to be pressed is whole; the words above it go as far up as they must).
 */
function reveal(first: HTMLElement, last: HTMLElement, lastWins = false) {
  const { top, bottom } = roomOnView();
  const from = first.getBoundingClientRect().top;
  const to = last.getBoundingClientRect().bottom;
  let by = 0;
  if (to - from > bottom - top) by = lastWins ? to - bottom : from - top;
  else if (from < top) by = from - top;
  else if (to > bottom) by = to - bottom;
  if (Math.abs(by) >= 1) window.scrollBy({ top: by, behavior: 'instant' });
}
