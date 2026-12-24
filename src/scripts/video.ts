/**
 * Big video keys instead of the browser's small controls: play/pause and "Show me again".
 * Captions are switched on. Nothing ever starts by itself.
 */
export function initVideos() {
  for (const figure of document.querySelectorAll<HTMLElement>('[data-video-player]')) {
    const video = figure.querySelector<HTMLVideoElement>('[data-video]');
    const controls = figure.querySelector<HTMLElement>('[data-video-controls]');
    const toggle = figure.querySelector<HTMLButtonElement>('[data-video-toggle]');
    const replay = figure.querySelector<HTMLButtonElement>('[data-replay]');
    if (!video || !controls || !toggle || !replay) continue;
    const label = toggle.querySelector<HTMLElement>('[data-label]');
    const badge = figure.querySelector<HTMLElement>('[data-video-badge]');
    const progress = figure.querySelector<HTMLProgressElement>('[data-video-progress]');
    const error = figure.querySelector<HTMLElement>('[data-video-error]');

    // Captions on by default (the <track default> covers most browsers; this covers the rest).
    for (const track of video.textTracks) track.mode = 'showing';

    video.controls = false;
    controls.hidden = false;
    if (badge) badge.hidden = false;
    if (progress) progress.hidden = false;

    // A file that failed to load or to decode leaves the video "not paused", so it counts as stopped.
    const playing = () => !video.paused && !video.ended && !video.error;
    const sync = () => {
      figure.classList.toggle('is-playing', playing());
      if (label) label.textContent = (playing() ? toggle.dataset.pause : toggle.dataset.play) ?? '';
    };
    const play = () => {
      // After a failure, "Play" and "Show me again" try the file once more (a dropped connection).
      if (video.error) video.load();
      void video.play().catch(() => sync());
    };
    const flip = () => (playing() ? video.pause() : play());

    toggle.addEventListener('click', flip);
    video.addEventListener('click', flip);
    replay.addEventListener('click', () => {
      if (!video.error) video.currentTime = 0;
      play();
    });
    for (const name of ['play', 'playing', 'pause', 'ended']) video.addEventListener(name, sync);
    video.addEventListener('timeupdate', () => {
      if (progress && video.duration > 0) progress.value = video.currentTime / video.duration;
    });

    // The note "The video did not load" only when no file plays: a format the browser cannot read,
    // or a file that breaks off, first hands over to the other format (mp4, then webm).
    const files = [...video.querySelectorAll('source')].map((s) => s.src);
    const broken = new Set<string>();
    const giveUp = () => {
      if (error) error.hidden = false;
      // No file left: the video is stopped, so the key says Play (a failed source leaves it "not paused").
      video.pause();
      sync();
    };
    video.addEventListener('error', () => {
      if (video.currentSrc) broken.add(video.currentSrc);
      const next = files.find((f) => !broken.has(f));
      if (!next) return giveUp();
      video.src = next;
      void video.play().catch(() => sync());
    });
    // Each <source> the browser cannot use fires its own error; when the last one did, none is left.
    video.querySelector('source:last-of-type')?.addEventListener('error', () => {
      if (video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) giveUp();
    });
    video.addEventListener('playing', () => {
      if (error) error.hidden = true;
    });
    sync();
  }
}
