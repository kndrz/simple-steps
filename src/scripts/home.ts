/**
 * Home, in the browser: greet a named learner, ask "Who is learning?" on a shared device,
 * and turn the giant key into "Continue where you stopped" once there is progress.
 */
import { $, must, promoteHeading } from '../lib/client/ui';
import { onProgressChange, progressStore } from '../lib/progress';
import { type Variants, viewHref } from '../lib/progress/devices';
import { lessonToContinue, lessonView } from '../lib/progress/state';
import { nameOf, renderTiles, showPicture, wasAsked } from './learner';
import { initLookBack } from './look-back';

interface LessonInfo {
  id: string;
  title: string;
  steps: number;
  /** A lesson with steps per device: each device's steps (src/lib/progress/devices.ts). */
  variants?: Variants;
  /** Its tasks: the steps with the tick (src/lib/progress/state.ts counts them). */
  ticks: number[];
  /** Only the short version is written yet: there are no steps to start or to finish. */
  draft: boolean;
  url: string;
}

const root = document.querySelector<HTMLElement>('[data-home]');
if (root) {
  const store = progressStore();
  const hero = $<HTMLElement>('[data-home-hero]', root);
  const pickerTemplate = $<HTMLTemplateElement>('template[data-who-picker]', root);
  const more = $<HTMLElement>('[data-home-more]', root);
  const promises = $<HTMLElement>('[data-home-promises]', root);
  // The featured lesson's link above the title (site.config.yaml › featured:), when there is one.
  const featured = root.querySelector<HTMLElement>('[data-home-featured]');
  const lessons = JSON.parse(document.querySelector('script[data-lessons]')?.textContent || '[]') as LessonInfo[];
  const fillText = (text: string | undefined, vars: Record<string, string | number>) =>
    (text ?? '').replace(/\{(\w+)\}/g, (whole, key: string) => (key in vars ? String(vars[key]) : whole));

  const greet = () => {
    const profile = store.activeProfile();
    const name = nameOf(profile);
    const greeting = $<HTMLElement>('[data-greeting]', hero);
    greeting.hidden = !name;
    if (!name) return;
    showPicture($('[data-learner-picture]', greeting), profile);
    $('[data-name]', greeting).textContent = fillText(greeting.dataset.text, { name });
    const link = more.querySelector<HTMLAnchorElement>('[data-who-link]');
    const words = link?.querySelector<HTMLElement>('[data-who-words]');
    if (link && words && store.listProfiles().length > 1) words.textContent = fillText(link.dataset.change, { name });
  };

  const offerNext = () => {
    const start = $<HTMLAnchorElement>('[data-start]', hero);
    const hint = $<HTMLElement>('[data-start-hint]', hero);
    const progress = store.get().lessons;
    // One definition of done (src/lib/progress/state.ts): a lesson with a task skipped is not finished.
    const shown = lessons.map((l) => ({ ...l, ...lessonView(progress[l.id], { steps: l.variants ?? l.steps, ticks: l.ticks }) }));
    const open = lessonToContinue(
      shown.map((l) => ({ ...l, state: l.status.state })),
      progress,
    );
    if (open) {
      // Counted over the learner's device; not known from the steps seen: the lesson asks for it.
      // Reached the end with a task skipped: it leads to that task.
      start.textContent = start.dataset.continue ?? '';
      start.href = viewHref(open.url, open.view);
      hint.textContent = fillText(start.dataset.continueHint, { title: open.title, n: open.view.position, total: open.view.total });
      return;
    }
    if (!shown.some((l) => l.status.state === 'finished')) return; // nothing started: "Start here" stays
    const next = shown.find((l) => !l.draft && l.status.state !== 'finished');
    if (next) {
      start.textContent = start.dataset.next ?? '';
      start.href = next.url;
      hint.textContent = next.title;
    } else {
      // Every lesson that has steps is finished: the big key opens the list (and its twin below goes).
      start.textContent = start.dataset.all ?? '';
      start.href = root.dataset.lessonsUrl ?? start.href;
      hint.textContent = (lessons.some((l) => l.draft) ? start.dataset.moreHint : start.dataset.allHint) ?? '';
      $<HTMLElement>('[data-all-row]', more).hidden = true;
    }
  };

  // Another tab moved on: the giant key follows (a deletion there reloads this page instead).
  onProgressChange(() => {
    if (!hero.hidden) offerNext();
  });
  // The quick look back under the giant key, when one is due; not while "Who is learning?" asks.
  const lookBackBox = root.querySelector<HTMLElement>('[data-look-back]');
  const lookBack = lookBackBox ? initLookBack(lookBackBox, () => !hero.hidden) : undefined;

  const show = () => {
    hero.hidden = false;
    more.hidden = false;
    promises.hidden = false;
    if (featured) featured.hidden = false;
    greet();
    offerNext();
    lookBack?.();
  };

  if (store.listProfiles().length > 1 && !wasAsked()) {
    // The question takes the place of the hero: one h1 on the page at any time.
    hero.hidden = true;
    more.hidden = true;
    promises.hidden = true;
    if (featured) featured.hidden = true;
    const picker = must(pickerTemplate.content.firstElementChild, 'the question in its template').cloneNode(true) as HTMLElement;
    promoteHeading(picker);
    root.prepend(picker);
    const picked = () => {
      picker.remove();
      show();
      hero.querySelector<HTMLElement>('h1')?.focus();
    };
    renderTiles($<HTMLElement>('[data-who-list]', picker), store, picked, false);
  } else {
    show();
  }
}
