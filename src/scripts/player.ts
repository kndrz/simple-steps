/** Everything a lesson step needs: progress (synced in the background when logged in), the stones, the "I did it" tick, the way to a lesson the step needs and back, the come-back card, the "Open gmail.com" key and the one way back ("Show me how" over the step), video keys, bigger picture, help, "Explain it simply", "Try it", the picture fitted to a phone's first screen. */
import { must } from '../lib/client/ui';
import { onProgressChange, progressStore, syncInBackground } from '../lib/progress';
import { initComeBack } from './come-back';
import { initDetour } from './detour';
import { initDidIt } from './did-it';
import { initExplain, initWayBackHow } from './explain';
import { initFit } from './fit';
import { initHelp } from './help';
import { updateMarker } from './marker';
import { initMoreBelow } from './more-below';
import { initOpenLink } from './open-link';
import { initPromptCopy } from './prompt-copy';
import { initProof } from './proof';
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
  // Back from the next step (shown again from the browser's memory), or a change in another tab.
  onProgressChange(() => paintStones(progressStore().get().lessons[lesson]));
  initDidIt(progressStore, lesson, step);
  syncInBackground(); // only when logged in with the optional backend; never blocks the lesson
}
initDetour();
initProof();
initComeBack();
initOpenLink();
initVideos();
initZoom();
initHelp();
initPromptCopy();
initExplain();
initWayBackHow();
initTryIt();
// The one amber key, once every key of the step is in place (src/scripts/marker.ts).
if (main) updateMarker();
// Before initFit: its window, text size and layout listeners run first (src/scripts/more-below.ts).
initMoreBelow();
initFit();
