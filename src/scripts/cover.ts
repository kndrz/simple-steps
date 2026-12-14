/** A lesson's cover: when the learner already began, the giant key says "Continue from step n"; the "Explain it simply" key opens its dialog. */
import { progressStore, resumeStep } from '../lib/progress';
import { initExplain } from './explain';

const cover = document.querySelector<HTMLElement>('[data-cover]');
const go = cover?.querySelector<HTMLAnchorElement>('[data-go]');
if (cover && go) {
  const p = progressStore().get().lessons[cover.dataset.cover!];
  const n = p && !p.finishedAt ? resumeStep(p, Number(cover.dataset.steps)) : null;
  if (n && n > 1) {
    go.href = `${go.dataset.base}${n}/`;
    go.textContent = (go.dataset.continue ?? '').replace('{n}', String(n));
  }
}
initExplain();
