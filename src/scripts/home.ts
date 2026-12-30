/**
 * Home, in the browser: greet a named learner, ask "Who is learning?" on a shared device,
 * and turn the giant key into "Continue where you stopped" or "Start the next lesson" once there is
 * progress, by the one "next lesson" rule (src/lib/progress/state.ts › nextLessonId).
 */
import { anyLessonProgress, lessonDataText } from '../lib/client/lesson-data';
import { $, must, promoteHeading } from '../lib/client/ui';
import { myDevices, onProgressChange, progressStore } from '../lib/progress';
import type { Variants } from '../lib/progress/devices';
import { notForMine, ownHref, saidDevice } from '../lib/progress/my-device';
import { begun, continueHref, lessonView, nextLessonId, underWay } from '../lib/progress/state';
import { labelOf, nameOf, renderTiles, showPicture, wasAsked } from './learner';
import { initLookBack } from './look-back';

interface LessonInfo {
  id: string;
  title: string;
  steps: number;
  /** A lesson with steps per device: each device's steps (src/lib/progress/devices.ts). */
  variants?: Variants;
  /** The devices it is for, when not every device. */
  platforms?: string[];
  /** Its tasks: the steps with the tick (src/lib/progress/state.ts counts them). */
  ticks: number[];
  /** Questions at the end (practice.yaml `check:`): "Continue" opens them once every step is done. */
  check: boolean;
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
  // Every lesson's facts (src/lib/lesson-data.ts): fetched only once the device holds progress, so a
  // first visit downloads no list and "Start here" stays as built.
  let lessons: LessonInfo[] | undefined;
  const fillText = (text: string | undefined, vars: Record<string, string | number>) =>
    (text ?? '').replace(/\{(\w+)\}/g, (whole, key: string) => (key in vars ? String(vars[key]) : whole));

  const greet = () => {
    const profile = store.activeProfile();
    // Several learners: one without a name goes by their picture's name ("Mokosi: Šuo"), so the
    // page still says who is learning.
    const list = pickerTemplate.content.querySelector<HTMLElement>('[data-who-list]');
    const name = nameOf(profile) ?? (store.listProfiles().length > 1 && list ? labelOf(profile, list) : null);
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
    if (!lessons) {
      if (!anyLessonProgress(progress)) return;
      // The featured link goes at once, before the list arrives, so nothing above the key moves later.
      if (featured) featured.hidden = Object.values(progress).some((p) => begun(p));
      void lessonDataText(root.dataset.lessonsData).then((text) => {
        if (lessons || text === undefined) return;
        try {
          const list: unknown = JSON.parse(text);
          lessons = Array.isArray(list) ? (list as LessonInfo[]) : [];
        } catch {
          return;
        }
        if (!hero.hidden) offerNext();
      });
      return;
    }
    const all = lessons;
    const mine = myDevices().get(store.activeProfile().id);
    // One definition of done (src/lib/progress/state.ts): a lesson with a task skipped is not finished.
    // The device they said they have counts as known, so "Continue" opens the step itself.
    const said = saidDevice(mine);
    const shown = all.map((l) => ({
      ...l,
      ...lessonView(progress[l.id], { steps: l.variants ?? l.steps, ticks: l.ticks, check: l.check }, undefined, said),
    }));
    const walk = shown.filter((l) => !l.draft);
    const byId = new Map(walk.map((l) => [l.id, l]));
    // "Jump straight in" is for the visitor who came for that one lesson. Once any lesson is begun the
    // giant key says where to go on, and a second way above the title would pull the other way.
    if (featured) featured.hidden = walk.some((l) => begun(progress[l.id]));
    // "What you can learn here": a finished lesson says so, as on its card in the lists.
    for (const link of root.querySelectorAll<HTMLElement>('[data-home-lesson]')) {
      const tick = link.parentElement?.querySelector<HTMLElement>('[data-home-done]');
      if (tick) tick.hidden = byId.get(link.dataset.homeLesson ?? '')?.status.state !== 'finished';
    }
    // The one "next lesson" rule, the same as the lesson lists' marker and the end of a lesson.
    // Not for the learner's devices (a phone-only lesson on a laptop): passed over (my-device.ts).
    const skip = (id: string) => notForMine(byId.get(id)?.platforms, mine);
    const nextId = nextLessonId(walk, progress, (id) => byId.get(id)?.status.state === 'finished', undefined, skip);
    const next = nextId === undefined ? undefined : byId.get(nextId);
    if (next && underWay(next.status.state)) {
      // Counted over the learner's device; not known from the steps seen: the lesson asks for it.
      // Every step done: its questions; reached the end with a task skipped: that task.
      // "Continue from step n", the one name the lists and the lesson's cover use (walk 2026-12-26: four names).
      start.textContent =
        next.status.state === 'questions' ? (start.dataset.toCheck ?? '') : fillText(start.dataset.continue, { n: next.view.position });
      start.href = continueHref(next.url, next);
      hint.textContent = next.status.state === 'questions' ? fillText(start.dataset.continueCheck, { title: next.title }) : next.title;
      return;
    }
    if (next) {
      start.textContent = start.dataset.next ?? '';
      start.href = ownHref(next.url, next.variants, mine);
      hint.textContent = next.title;
      return;
    }
    if (!walk.some((l) => begun(progress[l.id]))) return; // nothing begun: "Start here" stays
    // Every lesson that has steps is finished: the big key opens the list (and its twin below goes).
    start.textContent = start.dataset.all ?? '';
    start.href = root.dataset.lessonsUrl ?? start.href;
    hint.textContent = (all.some((l) => l.draft) ? start.dataset.moreHint : start.dataset.allHint) ?? '';
    $<HTMLElement>('[data-all-row]', more).hidden = true;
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
