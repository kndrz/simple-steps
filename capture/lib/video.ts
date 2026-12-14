/**
 * Short clips: the browser's own screencast gives sharp frames (at the 1.5× pixel ratio of the
 * pictures), ffmpeg makes MP4 (H.264) + WebM (VP9) within the budget (2 MB per 30 s), and the
 * captions are written as WebVTT from the scene texts.
 * ffmpeg is needed only here: `ffmpeg` on PATH, or FFMPEG=/path/to/ffmpeg.
 */
import { spawnSync } from 'node:child_process';
import { statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { CDPSession, Page } from '@playwright/test';

export const CLIP_MAX_SECONDS = 30;
/** Leave room under the 2 MB gate budget (scripts/lib/media.mjs). */
export const CLIP_BUDGET = 1.8 * 1024 * 1024;

export function ffmpegPath(): string {
  const bin = process.env.FFMPEG || 'ffmpeg';
  const probe = spawnSync(bin, ['-hide_banner', '-encoders'], { encoding: 'utf8' });
  if (probe.error || probe.status !== 0) {
    throw new Error(
      `capture: ffmpeg not found ("${bin}"). Install it (apt install ffmpeg / brew install ffmpeg / winget install ffmpeg) ` +
        'or set FFMPEG=/path/to/ffmpeg. Pictures work without it: add --no-video. See docs/CAPTURE.md.',
    );
  }
  for (const codec of ['libx264', 'libvpx-vp9']) {
    if (!probe.stdout.includes(codec)) throw new Error(`capture: this ffmpeg has no ${codec} encoder`);
  }
  return bin;
}

function run(bin: string, args: string[]) {
  const r = spawnSync(bin, ['-hide_banner', '-loglevel', 'error', '-y', ...args], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`capture: ffmpeg failed: ${r.stderr || r.error}`);
}

/** Frames of a page as JPEG files with their times (seconds since 1970), via the DevTools screencast. */
export class Screencast {
  readonly frames: { file: string; t: number }[] = [];
  private session?: CDPSession;
  private pending: Promise<unknown>[] = [];
  private dir: string;

  constructor(dir: string) {
    this.dir = dir;
  }

  async start(page: Page, size: { width: number; height: number }): Promise<void> {
    this.session = await page.context().newCDPSession(page);
    this.session.on('Page.screencastFrame', ({ data, metadata, sessionId }) => {
      const file = join(this.dir, `f${String(this.frames.length).padStart(5, '0')}.jpg`);
      writeFileSync(file, Buffer.from(data, 'base64'));
      this.frames.push({ file, t: metadata.timestamp ?? Date.now() / 1000 });
      this.pending.push(this.session!.send('Page.screencastFrameAck', { sessionId }).catch(() => {}));
    });
    await this.session.send('Page.startScreencast', {
      format: 'jpeg',
      quality: 92,
      maxWidth: size.width,
      maxHeight: size.height,
      everyNthFrame: 1,
    });
  }

  async stop(): Promise<void> {
    await this.session?.send('Page.stopScreencast').catch(() => {});
    await Promise.all(this.pending);
  }

  /** An ffconcat list of the frames between two times (each frame shown until the next one). */
  concat(from: number, to: number): string {
    const before = this.frames.filter((f) => f.t <= from).at(-1);
    const inside = this.frames.filter((f) => f.t > from && f.t < to);
    const shown = [...(before ? [{ ...before, t: from }] : []), ...inside];
    if (!shown.length) throw new Error('capture: the screencast recorded no frames');
    const lines = ['ffconcat version 1.0'];
    shown.forEach((f, i) => {
      const until = shown[i + 1]?.t ?? to;
      lines.push(`file '${f.file}'`, `duration ${Math.max(0.001, until - f.t).toFixed(3)}`);
    });
    lines.push(`file '${shown.at(-1)!.file}'`); // ffmpeg needs the last file once more
    return `${lines.join('\n')}\n`;
  }
}

/**
 * Encode a frame list (ffconcat file) twice. Raises the CRF (smaller, softer) until each file
 * fits the budget. Returns the final sizes in bytes.
 */
export function encodeClip(
  list: string,
  { mp4, webm, width }: { mp4: string; webm: string; width: number },
): { mp4: number; webm: number } {
  const bin = ffmpegPath();
  const input = ['-f', 'concat', '-safe', '0', '-i', list, '-an'];
  const vf = ['-vf', `fps=25,scale=${width}:-2:flags=lanczos,format=yuv420p`];
  for (let crf = 26; ; crf += 3) {
    run(bin, [...input, ...vf, '-c:v', 'libx264', '-preset', 'slow', '-crf', String(crf), '-movflags', '+faststart', mp4]);
    if (statSync(mp4).size <= CLIP_BUDGET || crf > 40) break;
  }
  for (let crf = 38; ; crf += 3) {
    run(bin, [
      ...input,
      ...vf,
      '-c:v',
      'libvpx-vp9',
      '-b:v',
      '0',
      '-crf',
      String(crf),
      '-row-mt',
      '1',
      '-deadline',
      'good',
      '-cpu-used',
      '4',
      webm,
    ]);
    if (statSync(webm).size <= CLIP_BUDGET || crf > 55) break;
  }
  return { mp4: statSync(mp4).size, webm: statSync(webm).size };
}
