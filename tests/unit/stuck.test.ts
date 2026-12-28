/**
 * What "Stuck?" offers on a step (src/lib/stuck.ts, walkthrough round 1 finding 7): no screenshot
 * for an AI app where the screen holds a secret, tabs only where a site's tab is open, and a
 * question that fits a step to read.
 */
import { describe, expect, it } from 'vitest';
import { askKey, backWay, isSensitive, unquoted } from '../../src/lib/stuck';

describe('"Stuck?" fits its step', () => {
  it('a secret: the step says so, else the lesson; a step may say false in a sensitive lesson', () => {
    expect(isSensitive({}, {})).toBe(false);
    expect(isSensitive({ sensitive: true }, {})).toBe(true);
    expect(isSensitive({}, { sensitive: true })).toBe(true);
    expect(isSensitive({ sensitive: true }, { sensitive: false })).toBe(false);
  });

  it('the way back: tabs where a site is open, an app where the step is done in one', () => {
    // The "Open …" key's own step, and a step that goes on in its tab.
    expect(backWay({ open: 'https://gmail.com' }, undefined)).toBe('tabs');
    expect(backWay({}, { site: 'Gmail', url: 'https://gmail.com' })).toBe('tabs');
    // A code by text message read in the site's tab: the site's tab is open.
    expect(backWay({ away: 'notice' }, { site: 'Gmail', app: true })).toBe('tabs');
    // The camera, the phone's settings, the bank's app.
    expect(backWay({ away: true }, { app: true })).toBe('app');
    expect(backWay({ away: true }, undefined)).toBe('app');
    // The key's own step through another app (lesson 11 step 1): its site's tab is open.
    expect(backWay({ open: 'https://chatgpt.com', away: true }, { app: true })).toBe('tabs');
    // Any other step that goes away (a site named in its text, no key): tabs.
    expect(backWay({}, undefined)).toBe('tabs');
  });

  it('the ready question: what to press on a step to do, what it means on one to read or to spot', () => {
    expect(askKey('do')).toBe('help.askText');
    expect(askKey('read')).toBe('help.askTextRead');
    expect(askKey('spot')).toBe('help.askTextRead');
  });

  it('a title in the question to an AI app loses its own quotes, not its apostrophes (live review 2026-12-28, finding 23)', () => {
    expect(unquoted('„WhatsApp“ kompiuteryje')).toBe('WhatsApp kompiuteryje');
    expect(unquoted("Your phone's “Wi-Fi” list")).toBe("Your phone's Wi-Fi list");
  });
});
