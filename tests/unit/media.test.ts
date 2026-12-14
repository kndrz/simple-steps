/** Size budgets for lesson media (scripts/check-media.mjs). */
import { describe, expect, it } from 'vitest';
import { budgetProblems, IMAGE_BUDGET, mp4Duration, VIDEO_BUDGET, webmDuration } from '../../scripts/lib/media.mjs';

/** A tiny MP4 "mvhd" box (version 0) with a time scale and a duration. */
function mp4(seconds: number, size = 64) {
  const b = Buffer.alloc(size);
  b.write('mvhd', 4, 'latin1');
  b[8] = 0; // version
  b.writeUInt32BE(1000, 20); // timescale
  b.writeUInt32BE(seconds * 1000, 24); // duration
  return b;
}

/** A tiny WebM header part: TimecodeScale 1 ms + Duration as an 8-byte float. */
function webm(seconds: number, size = 64) {
  const b = Buffer.alloc(size);
  Buffer.from([0x2a, 0xd7, 0xb1, 0x83, 0x0f, 0x42, 0x40]).copy(b, 0); // 1 000 000 ns
  Buffer.from([0x44, 0x89, 0x88]).copy(b, 7);
  b.writeDoubleBE(seconds * 1000, 10);
  return b;
}

describe('media durations', () => {
  it('reads an MP4 duration', () => expect(mp4Duration(mp4(28))).toBeCloseTo(28));
  it('reads a WebM duration', () => expect(webmDuration(webm(12.5))).toBeCloseTo(12.5));
  it('unknown files give undefined', () => {
    expect(mp4Duration(Buffer.alloc(40))).toBeUndefined();
    expect(webmDuration(Buffer.alloc(40))).toBeUndefined();
  });
});

describe('media budgets', () => {
  it('pictures: at most 120 KB', () => {
    expect(budgetProblems('a.webp', Buffer.alloc(IMAGE_BUDGET))).toEqual([]);
    expect(budgetProblems('a.webp', Buffer.alloc(IMAGE_BUDGET + 1))).toHaveLength(1);
    expect(budgetProblems('a.svg', Buffer.alloc(IMAGE_BUDGET + 1))).toHaveLength(1);
  });

  it('videos: 2 MB per 30 s, at least 2 MB for short clips', () => {
    expect(budgetProblems('a.mp4', mp4(10, VIDEO_BUDGET))).toEqual([]);
    expect(budgetProblems('a.mp4', mp4(10, VIDEO_BUDGET + 10))).toHaveLength(1);
    expect(budgetProblems('a.webm', webm(60, VIDEO_BUDGET * 2 - 10))).toEqual([]);
  });

  it('other files are not checked', () => expect(budgetProblems('a.vtt', Buffer.alloc(10 ** 7))).toEqual([]));
});
