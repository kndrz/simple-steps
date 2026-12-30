/**
 * The box that shows the learner's own screenshot (src/components/ProofBox.astro): a picture picked
 * from the phone's photos, or pasted on a computer (Ctrl+V anywhere on the page). It is shown from
 * memory and never sent or saved: read as a data: URL, which the page's image policy already allows
 * (astro.config.ts, img-src 'self' data:), so no blob: is added to it.
 */

/** The first picture among pasted or picked files, if any. */
export function firstImage(files: ArrayLike<File> | null | undefined): File | undefined {
  if (!files) return undefined;
  for (let i = 0; i < files.length; i++) {
    const f = files[i];
    if (f?.type.startsWith('image/')) return f;
  }
  return undefined;
}

export function initProof(): void {
  const box = document.querySelector<HTMLElement>('[data-proof]');
  if (!box) return;
  const input = box.querySelector<HTMLInputElement>('[data-proof-input]');
  const shown = box.querySelector<HTMLElement>('[data-proof-shown]');
  const img = box.querySelector<HTMLImageElement>('[data-proof-img]');
  const wrong = box.querySelector<HTMLElement>('[data-proof-wrong]');
  const pick = box.querySelector<HTMLElement>('[data-proof-pick]');
  const label = box.querySelector<HTMLElement>('[data-proof-label]');
  const status = box.querySelector<HTMLElement>('[data-proof-status]');
  if (!input || !shown || !img || !wrong || !pick || !label) return;
  box.hidden = false;
  const show = (file: File | undefined) => {
    if (!file) {
      wrong.hidden = false;
      return;
    }
    wrong.hidden = true;
    const reader = new FileReader();
    reader.addEventListener('load', () => {
      if (typeof reader.result !== 'string') return;
      img.src = reader.result;
      done();
    });
    reader.readAsDataURL(file);
  };

  const done = () => {
    shown.hidden = false;
    box.classList.add('is-shown');
    label.textContent = pick.dataset.again ?? label.textContent;
    pick.classList.add('button-secondary');
    if (status) {
      status.textContent = '';
      setTimeout(() => {
        status.textContent = status.dataset.done ?? '';
      }, 50);
    }
    // The next key turns amber: the step is done.
    document.querySelector('.player-nav [rel="next"]')?.classList.remove('button-secondary');
    const calm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    shown.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' });
  };

  input.addEventListener('change', () => {
    show(firstImage(input.files));
    input.value = '';
  });
  document.addEventListener('paste', (e) => {
    const file = firstImage(e.clipboardData?.files);
    if (file) {
      e.preventDefault();
      show(file);
    } else if (!(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) {
      wrong.hidden = false;
    }
  });
}
