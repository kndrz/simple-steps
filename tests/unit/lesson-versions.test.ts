/** Which version of a lesson a build shows, and when only its short version (src/lib/lesson-versions.ts). */
import { describe, expect, it } from 'vitest';
import { asShown, pickVersions, shownAs, withCountrySites } from '../../src/lib/lesson-versions';
import { lessonSchema } from '../../src/lib/schema';

const lesson = (patch: Record<string, unknown> = {}) =>
  lessonSchema.parse({
    id: '02-x',
    order: 2,
    group: 'start',
    title: 'Log in',
    summary: 'You log in.',
    minutes: 5,
    level: 'beginner',
    short: ['One.', 'Two.', 'Three.'],
    steps: [{ title: 'Open', kind: 'do', text: 'Press **Open**.' }],
    ...patch,
  });
const on = { progressSync: true, emailCodeLogin: true };
const off = { progressSync: false, emailCodeLogin: false };

describe('a lesson as a build shows it', () => {
  it('keeps its steps by default', () => {
    expect(asShown(lesson(), off).draft).toBe(false);
  });

  it('shows only the short version while a switch it needs is off', () => {
    const login = lesson({ needs: 'emailCodeLogin' });
    expect(asShown(login, off).draft).toBe(true);
    expect(asShown(login, on).draft).toBe(false);
    expect(() => lesson({ needs: 'somethingElse' })).toThrow();
  });

  it('in review, a production build keeps the short version live and leaves the steps out', () => {
    const shown = asShown(lesson({ status: 'review' }), on, true);
    expect(shown).toMatchObject({ draft: true, status: 'published' });
    expect(shown.steps).toHaveLength(1); // still there for the tools; the pages do not show them
  });
});

describe('how much of a lesson a build shows', () => {
  const prod = { showUnpublished: false, allowUnverified: false };
  it('published whole, in review short, a draft not at all; a preview build everything', () => {
    expect(shownAs(lesson(), prod)).toBe('full');
    expect(shownAs(lesson({ status: 'review' }), prod)).toBe('short');
    expect(shownAs(lesson({ status: 'draft' }), prod)).toBe('none');
    expect(shownAs(lesson({ status: 'draft' }), { ...prod, showUnpublished: true })).toBe('full');
  });

  it('unverified: whole only where the site allows it, short elsewhere (a new site still builds)', () => {
    const marked = lesson({ unverified: 'the words come from a help page' });
    expect(shownAs(marked, prod)).toBe('short');
    expect(shownAs(marked, { ...prod, allowUnverified: true })).toBe('full');
    expect(shownAs({ ...marked, status: 'review' }, { ...prod, allowUnverified: true })).toBe('short');
  });
});

describe('which language version is shown', () => {
  const map = (entries: Record<string, string[]>) =>
    new Map(Object.entries(entries).map(([lang, slugs]) => [lang, new Map(slugs.map((s) => [s, `${lang}/${s}`]))]));
  const pick = (order: string[], published: Record<string, string[]>, review: Record<string, string[]> = {}) =>
    Object.fromEntries(pickVersions(order, map(published), map(review)).map((p) => [p.slug, p.version]));

  it("the page's language first, then the default language, then any other", () => {
    expect(pick(['es', 'lt', 'en'], { es: ['a'], lt: ['a', 'b'], en: ['a', 'b', 'c'] })).toEqual({ a: 'es/a', b: 'lt/b', c: 'en/c' });
  });

  it('a translation in review never hides a published lesson', () => {
    expect(pick(['es', 'en'], { en: ['a'] }, { es: ['a'] })).toEqual({ a: 'en/a' });
  });

  it('a lesson no language has published yet is shown from its version in review (short version only)', () => {
    expect(pick(['lt', 'en'], { lt: ['a'] }, { lt: ['b'], en: ['b', 'c'] })).toEqual({ a: 'lt/a', b: 'lt/b', c: 'en/c' });
  });

  it('a draft is in neither list, so it is not shown', () => {
    expect(pick(['lt', 'en'], {}, {})).toEqual({});
  });
});

describe("an Open key that names one of the country's websites (open: {…, site: doctorBooking})", () => {
  const booking = lesson({
    open: { url: 'https://www.google.com', site: 'doctorBooking' },
    steps: [
      {
        title: 'Open',
        kind: 'do',
        text: 'Press **Open**.',
        open: { url: 'https://www.google.com', name: 'Google', site: 'doctorBooking' },
      },
      { title: 'Read', kind: 'do', text: 'Press **Next**.' },
    ],
  });

  it("opens the site's own booking website, with its address and name, where site.config.yaml has it", () => {
    const own = withCountrySites(booking, {
      doctorBooking: { url: 'https://ipr.booking.example', label: 'booking.example', name: 'Booking' },
    });
    expect(own.open).toEqual({ url: 'https://ipr.booking.example', label: 'booking.example', name: 'Booking' });
    expect(own.steps[0]?.open).toEqual({ url: 'https://ipr.booking.example', label: 'booking.example', name: 'Booking' });
    expect(own.steps[1]?.open).toBeUndefined();
  });

  it('keeps the general site where the site has none', () => {
    expect(withCountrySites(booking, {})).toBe(booking);
  });
});
