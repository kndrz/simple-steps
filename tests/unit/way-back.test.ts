/**
 * One way back (src/lib/come-back.ts › wayBackLines, docs/LESSONS.md "Doing it on the same device"):
 * which steps say "Back to this lesson: …" is read from the steps' data, the check reports a step it
 * cannot place, and the words of "Show me how" (locales › wayBack.how.<device>) point at the numbers
 * of the drawing they stand beside (lesson 0's way back, one drawing per device). The tab's name of
 * a step page starts with the site's name and the step, so the lesson's tab is found in a list.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { type AwayStep, unplacedSteps, wayBackLines } from '../../src/lib/come-back';
import { loadConfig } from '../../src/lib/config';
import { stepTabTitle } from '../../src/lib/i18n';
import { type CheckContext, checkLesson, drawingNumbers, numberRefs } from '../../src/lib/lesson-check';
import { backFamily, BACK_FAMILIES, BROWSER_WAYS } from '../../src/lib/open-link';
import { questionPlace, variantsOf } from '../../src/lib/progress/devices';
import { type Lesson, lessonSchema } from '../../src/lib/schema';

const config = loadConfig();
const strings = (lang: string) => JSON.parse(readFileSync(`locales/${lang}.json`, 'utf8'));
const at = (o: any, key: string) => key.split('.').reduce((x, k) => x?.[k], o);

const open = (more: Partial<AwayStep> = {}): AwayStep => ({
  kind: 'do',
  text: 'Press **Open gmail.com**.',
  open: 'https://gmail.com',
  ...more,
});
const site = (more: Partial<AwayStep> = {}): AwayStep => ({
  kind: 'do',
  text: 'Press **Next**.',
  image: { src: 'third-party/en/01-email/2.webp' },
  ...more,
});
const here = (more: Partial<AwayStep> = {}): AwayStep => ({
  kind: 'do',
  text: 'Tick it.',
  image: { src: 'media/en/02-save-progress/2.webp' },
  ...more,
});
const read = (more: Partial<AwayStep> = {}): AwayStep => ({
  kind: 'read',
  text: 'An idea.',
  image: { src: 'media/shared/ai/ask-expert.svg' },
  ...more,
});

const tab = { site: 'gmail.com', url: 'https://gmail.com' };

describe('which steps say how to switch to the site and back', () => {
  it("after the Open key, every step to do on another site or app goes on in that tab: the line names the key's site", () => {
    expect(wayBackLines([open(), site(), site({ image: { src: 'media/shared/email/terms-agree.svg' } })])).toEqual([undefined, tab, tab]);
    // The site's name: open: {name:}, else the address on the key.
    expect(wayBackLines([open({ open: { url: 'https://gmail.com', name: 'Google' } }), site()])).toEqual([
      undefined,
      { site: 'Google', url: 'https://gmail.com' },
    ]);
    expect(wayBackLines([open({ open: { url: 'https://lt.wikipedia.org', label: 'wikipedia.org' } }), site()])[1]).toEqual({
      site: 'wikipedia.org',
      url: 'https://lt.wikipedia.org',
    });
  });

  it('none before the Open key, none on its own step (the key has its way back), none on steps to read', () => {
    expect(wayBackLines([site(), open(), read(), site()])).toEqual([undefined, undefined, undefined, tab]);
  });

  it("the site's part ends at a step on this website again (its own picture, a Try it screen)", () => {
    expect(wayBackLines([open(), site(), here(), site()])).toEqual([undefined, tab, undefined, undefined]);
    expect(wayBackLines([open(), { kind: 'do', text: 'Practise here.' }, site()])).toEqual([undefined, undefined, undefined]);
    // The next Open key starts it again, with its own site.
    expect(wayBackLines([open(), here(), open({ open: 'https://chatgpt.com' }), site()])).toEqual([
      undefined,
      undefined,
      undefined,
      { site: 'chatgpt.com', url: 'https://chatgpt.com' },
    ]);
  });

  it('away: true is another app, anywhere: only the way back from an app; the site part goes on after it', () => {
    expect(wayBackLines([here({ away: true }), site()])).toEqual([{ app: true }, undefined]);
    expect(wayBackLines([open(), site(), site({ away: true }), site()])).toEqual([undefined, tab, { app: true }, tab]);
    // The key's own step through another app (lesson 11 step 1 on a phone: copy in the document's app): its way back after the text.
    expect(wayBackLines([open({ away: true }), site()])).toEqual([{ app: true }, tab]);
  });

  it('away: none is done on paper or by hand: no line, and the site part goes on after it', () => {
    const paper = here({ image: { src: 'media/shared/ai/notes.svg' }, away: 'none' });
    expect(wayBackLines([open(), site(), paper, site()])).toEqual([undefined, tab, undefined, tab]);
    expect(unplacedSteps([open(), { kind: 'do', text: 'Write it down.', away: 'none' }])).toEqual([]);
  });

  it("away: browser is the browser's own settings, from any tab: no line, and the site part ends there", () => {
    const settings = site({ away: 'browser' }); // a drawing of a browser's settings page
    expect(wayBackLines([open(), site(), settings, site()])).toEqual([undefined, tab, undefined, undefined]);
    expect(unplacedSteps([open(), settings, { kind: 'do', text: 'Press it.' }])).toEqual([]);
  });

  it("away: notice stays in the site's tab with a notice of another app: both lines (only the app's outside the site's part)", () => {
    expect(wayBackLines([open(), site(), site({ away: 'notice' }), site()])).toEqual([undefined, tab, { ...tab, app: true }, tab]);
    expect(wayBackLines([here({ away: 'notice' })])).toEqual([{ app: true }]);
  });

  it("a tab: link to one of this website's screens starts its part like a key: lesson 2's old steps 3, 4 and 6 had no line (clarity round 4)", () => {
    // Lesson 2 as it was: step 2 opens My progress in a new tab, steps 3, 4 and 6 are done there (the
    // site's own pictures), step 5 in the email app, step 7 is read here.
    const tabStep: AwayStep = {
      kind: 'do',
      text: 'Press [**My progress**](tab:progress). It opens in a new tab.',
      image: { src: 'media/en/02-save-progress/2.webp' },
    };
    const progress = { site: 'My progress' };
    expect(wayBackLines([read(), tabStep, here(), here(), here({ away: true }), here(), read()])).toEqual([
      undefined,
      undefined,
      progress,
      progress,
      { app: true },
      progress,
      undefined,
    ]);
    // Another site's step leaves the screen's tab; the next key starts its own part.
    expect(wayBackLines([tabStep, here(), site()])).toEqual([undefined, progress, undefined]);
    expect(wayBackLines([tabStep, here(), open(), site()])).toEqual([undefined, progress, undefined, tab]);
    // A lesson link is no new tab: no part starts.
    expect(wayBackLines([{ ...tabStep, text: 'See [lesson 0](lesson:00-how-to-use).' }, here()])).toEqual([undefined, undefined]);
  });

  it('a step with inTab: names the tab by the title it shows from then on (outside review of clarity round 4: lesson 2 steps 4 and 6 said My progress on the Save my progress page)', () => {
    const tabStep: AwayStep = {
      kind: 'do',
      text: 'Press [**My progress**](tab:progress).',
      image: { src: 'media/en/02-save-progress/2.webp' },
    };
    const save = { site: 'Save my progress' };
    expect(wayBackLines([read(), tabStep, here(), here({ inTab: 'Save my progress' }), here({ away: true }), here(), read()])).toEqual([
      undefined,
      undefined,
      { site: 'My progress' },
      save,
      { app: true },
      save,
      undefined,
    ]);
  });
  it('inTab: on another site\'s tab names the page the search led to (en lesson 32: "Work in the Google tab" on the booking page)', () => {
    const g = open();
    const lines = wayBackLines([g, site(), site({ inTab: 'booking page' }), site()]);
    expect(lines.slice(2).map((l) => l?.site)).toEqual(['booking page', 'booking page']);
    // "Tab gone? Open Google again" still names the site the key opens.
    expect(lines[2]?.opened).toBe(lines[1]?.site);
    expect(lines[1]?.opened).toBeUndefined();
    expect(lines[1]?.site).not.toBe('booking page');
    // Before any key, inTab: makes no line of its own.
    expect(wayBackLines([read(), site({ inTab: 'booking page' })])[1]?.site).toBeUndefined();
  });
  it('the lesson that teaches the way back shows no line', () => {
    expect(wayBackLines([open(), site(), here({ away: true })], true)).toEqual([undefined, undefined, undefined]);
  });

  it('a step to do after the key with no picture, no address and no away: cannot be placed (unless it is the Try it step)', () => {
    const bare: AwayStep = { kind: 'do', text: 'Do it.' };
    expect(unplacedSteps([open(), site(), bare])).toEqual([3]);
    expect(unplacedSteps([open(), bare], 2)).toEqual([]);
    expect(unplacedSteps([bare, open()])).toEqual([]);
    expect(unplacedSteps([open(), { ...bare, away: true }])).toEqual([]);
    expect(unplacedSteps([open(), { ...bare, away: 'notice' }])).toEqual([]);
    expect(unplacedSteps([open(), here(), bare])).toEqual([]);
  });
});

describe('lessons:check rule way-back', () => {
  const ctx: CheckContext = {
    exists: () => true,
    read: () => '<svg xmlns="http://www.w3.org/2000/svg"><circle r="9" stroke="#FFC53D"/></svg>',
    lessonExists: () => true,
    pageExists: () => true,
  };
  const lesson = (steps: unknown[], more: Record<string, unknown> = {}): Lesson =>
    lessonSchema.parse({
      ...more,
      id: '01-x',
      status: 'published',
      order: 1,
      group: 'start',
      title: 'Open a website',
      summary: 'You open a website.',
      minutes: 5,
      level: 'beginner',
      short: ['Open the browser.', 'Type the address.', 'Press Enter.'],
      steps,
    });
  const found = (l: Lesson) =>
    checkLesson({ lang: 'en', folder: '01-x', lesson: l, body: '', practice: undefined }, ctx).filter((i) => i.rule === 'way-back');
  const key = {
    title: 'Open it',
    kind: 'do',
    open: 'https://gmail.com',
    text: 'Press **Open gmail.com**.',
    image: { src: 'third-party/en/01-x/1.webp', alt: 'A page' },
  };

  it('fails on a step after the key it cannot place, per device', () => {
    const bare = { title: 'Do it', kind: 'do', text: 'Do it.', only: ['android'] };
    const l = lesson([key, bare, { ...bare, only: ['iphone'], image: { src: 'media/shared/a.svg', alt: 'A page' } }], {
      platforms: ['android', 'iphone'],
    });
    expect(found(l)).toMatchObject([{ where: 'step 2', level: 'error' }]);
  });

  it('passes when every step is placed', () => {
    expect(
      found(
        lesson([key, { title: 'Next', kind: 'do', text: 'Press **Next**.', image: { src: 'third-party/en/01-x/2.webp', alt: 'A page' } }]),
      ),
    ).toEqual([]);
  });

  it("names the site's tab: the key's step says the name the line uses (open: name:, else its address)", () => {
    const next = { title: 'Next', kind: 'do', text: 'Press **Next**.', image: { src: 'third-party/en/01-x/2.webp', alt: 'A page' } };
    // The address on the key is in its text: "Open gmail.com".
    expect(found(lesson([key, next]))).toEqual([]);
    // A name the step says, in any case and with or without quotation marks.
    const named = (name: string, text = key.text) => found(lesson([{ ...key, open: { url: 'https://gmail.com', name }, text }, next]));
    expect(named('Google', 'Google’s page opens. Press **Open gmail.com**.')).toEqual([]);
    expect(named('Chrome Web Store', 'The “Chrome” Web Store opens. Press **Open gmail.com**.')).toEqual([]);
    // A name the learner never read: which tab is that?
    expect(named('Inbox')).toMatchObject([
      { where: 'step 1', level: 'error', message: expect.stringMatching(/"Switch to the Inbox tab", but this step never names Inbox/) },
    ]);
    // Once per key, not on every step after it.
    expect(found(lesson([{ ...key, open: { url: 'https://gmail.com', name: 'Inbox' } }, next, next]))).toHaveLength(1);
  });
});

describe('the real lessons', () => {
  for (const lang of config.locales) {
    const dir = `content/${lang}/lessons`;
    if (!existsSync(dir)) continue;
    const lessons = readdirSync(dir)
      .filter((id) => existsSync(`${dir}/${id}/index.md`))
      .map((id) => ({ id, data: parse(readFileSync(`${dir}/${id}/index.md`, 'utf8').match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '') as Lesson }))
      .filter((l) => (l.data.status ?? 'published') === 'published' && !l.data.draft);

    it(`${lang}: every step after an Open key gets its way back (none left that the reading cannot place)`, () => {
      // A fork's own lessons too (its copies start as drafts: then there is nothing to check yet).
      // Which lines lessons 1 and 5 get: the test below.
      const stuck: string[] = [];
      for (const l of lessons) {
        const lists = Object.values(variantsOf({ ...l.data, draft: false }) ?? { all: l.data.steps.map((_, i) => i + 1) });
        for (const list of lists) {
          const steps = list.map((n) => l.data.steps[n - 1]!);
          for (const k of unplacedSteps(steps)) stuck.push(`${l.id} step ${list[k - 1]}`);
        }
      }
      expect(stuck).toEqual([]);
    });

    it(`${lang}: the review's lessons say both ways on every step in the opened tab, and the way back from an app after the text message`, () => {
      const lines = (id: string) => {
        const l = lessons.find((x) => x.id === id);
        return l && wayBackLines(l.data.steps);
      };
      // Owner's real-user feedback (review round 5): after a few pages in the new tab, Back stays
      // there. Review round 6: the learner reads the step here, so the line says how to get there too.
      // Back may close that tab on a phone: each line carries the key's address, for "Tab gone? Open … again".
      // Lesson 1 rewritten 2026-12-24: read, read, the Open key, the tab, the text message (an app).
      const google = { site: lines('01-email')?.[3]?.site, url: lines('01-email')?.[3]?.url };
      expect(lines('01-email') ?? []).toEqual(lines('01-email') ? [undefined, undefined, undefined, google, { ...google, app: true }] : []);
      // Rewritten 2026-12-24: see, ask (a phone's, then a computer's), shorter, your own. Beginner walk
      // round 20: "shorter" and "your own" also come as a phone's and a computer's, and "your own" asks in
      // the same chat (no second Open key), so it gets the way back to the ChatGPT tab too.
      const chat = { site: lines('05-first-ai-question')?.[3]?.site, url: lines('05-first-ai-question')?.[3]?.url };
      expect(lines('05-first-ai-question') ?? []).toEqual(
        lines('05-first-ai-question') ? [undefined, undefined, undefined, chat, chat, chat, chat] : [],
      );
      // The names the learner sees on the tabs (a fork's copy may name them otherwise).
      if (lang === 'lt' || lang === 'en') {
        expect([google, chat]).toEqual(
          lines('01-email')
            ? [
                { site: 'Gmail', url: 'https://gmail.com' },
                { site: 'ChatGPT', url: 'https://chatgpt.com' },
              ]
            : [
                { site: undefined, url: undefined },
                { site: undefined, url: undefined },
              ],
        );
      }
    });

    it(`${lang}: the browser's own settings (lesson 21, switch it off) are not sent to the tab of the site opened earlier`, () => {
      // Review of ss-tryit-2: "Do this step in the Wikipedia tab" stood over the browser's settings.
      const l = lessons.find((x) => x.id === '21-ai-in-browser');
      if (!l) return; // a fork without it
      // Steps to read since the outside review of clarity round 4 (one per browser, Edge and Chrome): found by their drawings.
      const offs = l.data.steps.flatMap((s, i) => (s.image?.src.includes('/ai-off') ? [i] : []));
      expect(offs.length).toBeGreaterThan(0);
      expect(l.data.steps.slice(0, offs[0]).some((s) => s.open !== undefined)).toBe(true);
      for (const off of offs) expect(wayBackLines(l.data.steps)[off], `step ${off + 1}`).toBeUndefined();
    });
  }
});

describe('the words of the way back', () => {
  const home = (lang: string) => {
    const dir = `content/${lang}/lessons`;
    for (const id of existsSync(dir) ? readdirSync(dir) : []) {
      const path = `${dir}/${id}/index.md`;
      if (!existsSync(path)) continue;
      const data = parse(readFileSync(path, 'utf8').match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '') as Lesson;
      if (data.steps.some((s) => s.comeBack)) return data;
    }
    return undefined;
  };

  for (const lang of config.locales) {
    const t = strings(lang);
    it(`${lang}: "Show me how" points at the numbers of the drawing it shows, on each device`, () => {
      const lesson = home(lang);
      expect(lesson, 'lesson 0 teaches the way back').toBeDefined();
      for (const step of lesson!.steps.filter((s) => s.comeBack && s.image)) {
        const family = backFamily(step.only?.[0]);
        const lines = Object.entries(at(t, `wayBack.how.${family}`) ?? {})
          .filter(([k]) => /^\d+$/.test(k))
          .map(([, v]) => v as string);
        const svg = readFileSync(`public/${step.image!.src}`, 'utf8');
        const { pointed } = numberRefs(lines.join('\n'));
        expect([...new Set(pointed)].sort(), `${family}: wayBack.how.${family} and public/${step.image!.src}`).toEqual(
          [...new Set(drawingNumbers(svg))].sort(),
        );
      }
    });

    it(`${lang}: the tabs are the one way back: no line names Back, and the site's line can open the site again`, () => {
      // Back on the first page of a tab a link opened closes that tab on a phone (Chrome, Safari);
      // the steps after the Open key then point at a tab that is gone (docs/LESSONS.md).
      expect(at(t, 'open.shortcut'), 'open.shortcut is gone: Back is no way back').toBeUndefined();
      const back = at(t, 'practice.parts.back') as string;
      const names = new RegExp(`(^|[^\\p{L}])${back}([^\\p{L}]|$)|‹`, 'u');
      const ways: [string, string][] = [];
      const walk = (o: unknown, key: string) => {
        if (typeof o === 'string') ways.push([key, o]);
        else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) walk(v, `${key}.${k}`);
      };
      walk(t.open, 'open');
      for (const kind of ['tab', 'site']) walk(at(t, `wayBack.${kind}`), `wayBack.${kind}`);
      for (const f of BACK_FAMILIES) walk(at(t, `wayBack.how.${f}`), `wayBack.how.${f}`);
      // Labels ("Back to this lesson:") are not the key; `.app` leaves the site's own app, which Back does.
      const named = ways.filter(([key, words]) => !/\.(label|app)$/.test(key) && names.test(words)).map(([key]) => key);
      expect(named, `these name ${back} as a way back`).toEqual([]);
      expect(at(t, 'wayBack.site.reopen'), 'wayBack.site.reopen').toContain('{site}');
    });

    it(`${lang}: the line names the key and where it is; the tabs key is drawn in the words on a phone`, () => {
      for (const kind of ['tab', 'site', 'app']) {
        expect(at(t, `wayBack.${kind}.label`), kind).toBeTruthy();
        for (const f of ['any', ...BACK_FAMILIES]) expect(at(t, `wayBack.${kind}.${f}`), `${kind}.${f}`).toBeTruthy();
      }
      // The site's tab by its name, in the line's first words (the label).
      expect(at(t, 'wayBack.site.label')).toContain('{site}');
      // A computer's tabs are in a row in sight: its short line names the tab only.
      expect(at(t, 'wayBack.site.go.computer'), 'wayBack.site.go.computer').toBeUndefined();
      for (const f of ['android', 'iphone']) {
        expect(at(t, `wayBack.tab.${f}`), f).toContain('{icon}');
        expect(at(t, `wayBack.site.${f}`), f).toContain('{icon}');
        // The short line under a later step's title says the phone's key to the site's tab too (outside review of clarity round 6).
        expect(at(t, `wayBack.site.go.${f}`), `wayBack.site.go.${f}`).toContain('{icon}');
        expect(at(t, `wayBack.icon.${f}`), f).toBeTruthy();
        // The site's own app may open instead of the website (docs/USER-TESTING.md): how to come back from it.
        expect(at(t, `wayBack.how.${f}.app`), f).toBeTruthy();
      }
    });

    it(`${lang}: a browser with its own way has its own "Show me how" and never Safari's words; its line under the Open key is no longer than its device's`, () => {
      // Review 2026-12-20: Chrome on an iPhone was told "All Tabs" and "press Safari".
      const safari = [at(t, 'wayBack.how.iphone.2'), 'Safari'].map((w) => String(w).replace(/^\P{L}+|\P{L}+$/gu, ''));
      for (const [way, family] of Object.entries(BROWSER_WAYS)) {
        const how = at(t, `wayBack.how.${way}`) ?? {};
        expect(how.name, `wayBack.how.${way}.name`).toBeTruthy();
        expect(how['1'], `wayBack.how.${way}.1`).toBeTruthy();
        expect(how.app, `wayBack.how.${way}.app`).toBeTruthy();
        // No drawing for it (lesson 0's show the device's usual browser): no number to point at.
        expect(numberRefs(Object.values(how).join('\n')).pointed, way).toEqual([]);
        const lines: [string, string][] = Object.entries(how).map(([k, v]) => [`how.${k}`, String(v)]);
        for (const kind of ['tab', 'site', 'app']) {
          const own = at(t, `wayBack.${kind}.${way}`);
          if (own === undefined) continue;
          lines.push([kind, own]);
          if (kind !== 'app') expect(own, `wayBack.${kind}.${way}`).toContain('{icon}');
          // The line under the Open key is on the first screen: the fold test measures the device's
          // words on the smallest phones (tests/e2e/fold.spec.ts), so a browser's may not be longer.
          if (kind === 'tab') {
            expect(own.length, `wayBack.tab.${way} is longer than wayBack.tab.${family}`).toBeLessThanOrEqual(
              at(t, `wayBack.tab.${family}`).length,
            );
          }
        }
        if (family === 'iphone') {
          for (const [key, words] of lines) for (const w of safari) expect(words, `wayBack.${way} ${key}`).not.toContain(w);
          expect(at(t, `wayBack.tab.${way}`), 'iPhone browsers but Safari have their own line under the Open key').toBeTruthy();
        }
      }
    });

    it.runIf(lang === 'lt' || lang === 'en')(`${lang}: the site's line says both ways; the app's line starts with its condition`, () => {
      // Review round 6: "Switch to the Google tab: … Come back the same way: choose this lesson."
      const lesson = lang === 'lt' ? /šią pamoką|šios pamokos/ : /this lesson/;
      for (const f of ['any', ...BACK_FAMILIES]) expect(at(t, `wayBack.site.${f}`), f).toMatch(lesson);
      // After the step's own words, never as an order: "If you opened another app: …" (the player puts it after the text).
      expect(at(t, 'wayBack.app.label')).toMatch(lang === 'lt' ? /^Jei atidarėte / : /^If you opened /);
    });

    it(`${lang}: a step page's tab name starts with the site's name and the step, then the lesson`, () => {
      const pattern: string = at(t, 'player.tabTitle');
      expect(pattern.indexOf('{site}')).toBe(0);
      expect(pattern).toMatch(/\{n\}\/\{total\}/);
      expect(pattern.indexOf('{lesson}')).toBeGreaterThan(pattern.indexOf('{total}'));
      const name = config.siteName[lang] ?? config.siteName[config.defaultLocale]!;
      const shown = pattern.replace('{site}', name).replace('{n}', '3').replace('{total}', '8').replace('{lesson}', 'Gmail');
      expect(shown).toMatch(new RegExp(`^${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')} \\S* ?3/8 Gmail$`));
    });
  }

  it('the player uses the tab name, and no " – site" after it', () => {
    const player = readFileSync('src/components/Player.astro', 'utf8');
    expect(player).toContain('stepTabTitle(lang, { n: position, total }');
    expect(player).toMatch(/title=\{tabTitle\}\s+bareTitle/);
  });

  it("the device question on a step's address is named like the step: lesson 0's /8/ is 8 of 8", () => {
    for (const lang of config.locales) {
      const name = config.siteName[lang] ?? config.siteName[config.defaultLocale]!;
      const title = stepTabTitle(lang, { n: 8, total: 8 }, 'Lesson');
      expect(title.startsWith(`${name} `), title).toBe(true);
      expect(title).toMatch(/ 8\/8 Lesson$/);
    }
    // Lesson 0: steps 1 to 7 for every device, then one way back per device (8, 9, 10).
    const variants = { android: [1, 2, 3, 4, 5, 6, 7, 8], iphone: [1, 2, 3, 4, 5, 6, 7, 9], windows: [1, 2, 3, 4, 5, 6, 7, 10] };
    for (const n of [8, 9, 10]) expect(questionPlace(variants, n), String(n)).toEqual({ n: 8, total: 8 });
    // A lesson for some devices asks on every step's address: the count of the device that has the step.
    expect(questionPlace({ android: [1, 2, 3], iphone: [1, 4, 5, 6] }, 2)).toEqual({ n: 2, total: 3 });
    expect(questionPlace({ android: [1, 2, 3], iphone: [1, 4, 5, 6] }, 5)).toEqual({ n: 3, total: 4 });
    const question = readFileSync('src/components/DeviceQuestion.astro', 'utf8');
    expect(question).toContain('stepTabTitle(lang, place, title)');
    expect(question).toMatch(/title=\{tabTitle\} bareTitle noindex/);
    expect(readFileSync('src/pages/[...lang]/lessons/[lesson]/[step].astro', 'utf8')).toContain('place={questionPlace(variants!, n)}');
  });
});
