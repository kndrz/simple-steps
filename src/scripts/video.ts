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

    const playing = () => !video.paused && !video.ended;
    const sync = () => {
      figure.classList.toggle('is-playing', playing());
      if (label) label.textContent = (playing() ? toggle.dataset.pause : toggle.dataset.play) ?? '';
    };
    const play = () => void video.play().catch(() => sync());
    const flip = () => (playing() ? video.pause() : play());

    toggle.addEventListener('click', flip);
    video.addEventListener('click', flip);
    replay.addEventListener('click', () => {
      video.currentTime = 0;
      play();
    });
    for (const name of ['play', 'playing', 'pause', 'ended']) video.addEventListener(name, sync);
    video.addEventListener('timeupdate', () => {
      if (progress && video.duration > 0) progress.value = video.currentTime / video.duration;
    });
    const failed = () => {
      if (error) error.hidden = false;
    };
    video.addEventListener('error', failed);
    const sources = video.querySelectorAll('source');
    sources[sources.length - 1]?.addEventListener('error', failed);
    sync();
  }
}
