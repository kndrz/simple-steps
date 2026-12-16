/** Everything a lesson step needs: progress (synced in the background when logged in), the "I did it" tick, video keys, bigger picture, help, "Explain it simply", "Try it", the picture fitted to a phone's first screen. */
import { must } from '../lib/client/ui';
import { progressStore, syncInBackground } from '../lib/progress';
import { initDidIt } from './did-it';
import { initExplain } from './explain';
import { initFit } from './fit';
import { initHelp } from './help';
import { initTryIt } from './try-it';
import { initVideos } from './video';
import { initZoom } from './zoom';

const main = document.querySelector<HTMLElement>('main[data-lesson]');
if (main) {
  const store = progressStore();
  const lesson = must(main.dataset.lesson, 'data-lesson');
  const step = Number(main.dataset.step);
  store.markStepSeen(lesson, step);
  initDidIt(progressStore, lesson, step);
  syncInBackground(); // only when logged in with the optional backend; never blocks the lesson
}
initVideos();
initZoom();
initHelp();
initExplain();
initTryIt();
initFit();
