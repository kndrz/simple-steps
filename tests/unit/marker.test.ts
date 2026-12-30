/**
 * The marker on a step (src/lib/marker.ts): one amber key, the next thing to press. A practice or a
 * box comes first, then Copy, then Open, then Next (design council 2026-12-30, player finding 1).
 */
import { describe, expect, it } from 'vitest';
import { markerKey } from '../../src/lib/marker';

describe('the amber key of a step', () => {
  it('is Next on a step with nothing to do first', () => {
    expect(markerKey({})).toBe('next');
  });
  it('is none while a practice is not finished, then Next', () => {
    expect(markerKey({ practice: false })).toBe('none');
    expect(markerKey({ practice: true })).toBe('next');
  });
  it('is none while a box is not used, then Next', () => {
    expect(markerKey({ box: false })).toBe('none');
    expect(markerKey({ box: true })).toBe('next');
  });
  it('walks Copy, then Open, then Next', () => {
    expect(markerKey({ copy: false, open: false })).toBe('copy');
    expect(markerKey({ copy: true, open: false })).toBe('open');
    expect(markerKey({ copy: true, open: true })).toBe('next');
    // Open pressed before the words were copied: Copy still leads, nothing is pasted from before.
    expect(markerKey({ copy: false, open: true })).toBe('copy');
  });
  it('keeps the walk behind an unfinished practice (lesson 0, last step: practice, then Open, then Next)', () => {
    expect(markerKey({ practice: false, open: false })).toBe('none');
    expect(markerKey({ practice: true, open: false })).toBe('open');
    expect(markerKey({ practice: true, open: true })).toBe('next');
    // Open pressed before the practice ended: Next turns amber when it ends.
    expect(markerKey({ practice: false, open: true })).toBe('none');
    expect(markerKey({ practice: true, copy: false, open: false })).toBe('copy');
  });
  it('waits for the screenshot and the box after Copy and Open', () => {
    expect(markerKey({ open: true, proof: false })).toBe('none');
    expect(markerKey({ open: true, proof: true })).toBe('next');
    expect(markerKey({ copy: true, box: false })).toBe('none');
    expect(markerKey({ copy: false, box: false })).toBe('copy');
  });
});
