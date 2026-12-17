/** Everything a lesson step needs: progress (synced in the background when logged in), the stones, the "I did it" tick, the come-back card, the "Open gmail.com" key and the one way back ("Show me how" over the step), video keys, bigger picture, help, "Explain it simply", "Try it", the picture fitted to a phone's first screen. */
import { must } from '../lib/client/ui';
import { progressStore, syncInBackground } from '../lib/progress';
import { initComeBack } from './come-back';
import { initDidIt } from './did-it';
import { initExplain, initWayBackHow } from './explain';
import { initFit } from './fit';
import { initHelp } from './help';
import { initOpenLink } from './open-link';
import { paintStones } from './stones';
import { initTryIt } from './try-it';
import { initVideos } from './video';
import { initZoom } from './zoom';

const main = document.querySelector<HTMLElement>('main[data-lesson]');
if (main) {
  const store = progressStore();
  const lesson = must(main.dataset.lesson, 'data-lesson');
  const step = Number(main.dataset.step);
  store.markStepSeen(lesson, step);
  paintStones(store.get().lessons[lesson]);
  // Back from the next step: shown again from the browser's memory, with the stones of then.
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) paintStones(progressStore().get().lessons[lesson]);
  });
  initDidIt(progressStore, lesson, step);
  syncInBackground(); // only when logged in with the optional backend; never blocks the lesson
}
initComeBack();
initOpenLink();
initVideos();
initZoom();
initHelp();
initExplain();
initWayBackHow();
initTryIt();
initFit();
