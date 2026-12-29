/**
 * Accessibility on every built page: axe (WCAG 2.0-2.2 A/AA) must find nothing serious or critical,
 * in the light and the dark theme and with dialogs open, plus this site's own rules that axe does
 * not know: text ≥ 20px, targets ≥ 48px, no sideways scrolling, layouts that survive bigger text.
 */
import { readFileSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import {
  builtPages,
  config,
  DO_BLOCK,
  draftLesson,
  explainPages,
  finishGuide,
  guide,
  guideStepWith,
  guideUrl,
  inScope,
  openStuck,
  scrollsSideways,
  switchedOffLessons,
  t,
} from './helpers';

const pages = builtPages();
const draft = draftLesson();
/** A lesson whose switch is off here: its page has the short version and a note, like a draft. */
const off = switchedOffLessons()[0];
const explain = explainPages();
/** A lesson's first page with "Good to know first", and one level's page (the first that has one). */
const learnFirst = pages.find(
  (p) => /^lessons\/[^/]+\/$/.test(p) && readFileSync(`dist/${p}index.html`, 'utf8').includes('data-learn-first'),
);
const level = pages.find((p) => /^levels\/[^/]+\/$/.test(p));
/**
 * A step that goes on in the tab an Open key opened (src/components/WayBack.astro, `site`): "Do this
 * step in the Google tab." under its title, "Show me how to switch tabs" in "Stuck?" (In this step).
 * (It looked for the `tab` line under an Open key with a class that changed: no page matched, and
 * the tests that use it skipped; outside review of look round 3.)
 */
const wayBack = pages.find(
  (p) => /^lessons\/[^/]+\/\d+\/$/.test(p) && readFileSync(`dist/${p}index.html`, 'utf8').includes('data-way-back="site"'),
);
/**
 * A step with words to send to an AI app (`prompt:`, src/components/PromptCopy.astro): the box in the
 * step's words, not the one in "Stuck?". Not a phone task's: its Copy key stays hidden on a computer
 * (PromptCopy.astro › phonesOnly; lesson 6 step 2 since lessons 6 and 8 are for phones only).
 */
const promptStep = pages.find((p) => {
  if (!/^lessons\/[^/]+\/\d+\/$/.test(p)) return false;
  const html = readFileSync(`dist/${p}index.html`, 'utf8');
  return (
    /class="player-say"[\s\S]*data-prompt-copy[\s\S]*class="player-body"/.test(html) && !/data-prompt-copy[^>]*data-phones-only/.test(html)
  );
});

/**
 * The screens a learner really uses; the long tail of pages shares their templates. A set, because
 * one page can be two of these at once (the guide lesson has an "Explain it simply" key too).
 */
const mainScreens = [
  ...new Set([
    ``,
    ...(config.start ? [`start/`] : []),
    `lessons/`,
    `lessons/topics/`,
    `levels/`,
    ...(level ? [level] : []),
    // "Where do I start?": the first question (with its intro) and one after it.
    ...pages.filter((p) => p === 'where/' || p === 'where/2/'),
    guideUrl,
    ...(learnFirst ? [learnFirst] : []),
    ...(draft ? [`lessons/${draft}/`] : []),
    ...(off ? [`lessons/${off}/`] : []),
    `${guideUrl}${guideStepWith('data-zoom')}/`,
    `${guideUrl}${guideStepWith('<video')}/`,
    `${guideUrl}done/`,
    `${guideUrl}print/`,
    // A lesson with an "Explain it simply" key under its short version, a step with one, and a
    // page whose explanation is a diagram of the kit.
    ...(explain.cover ? [explain.cover] : []),
    ...(explain.step ? [explain.step] : []),
    ...(explain.diagram ? [explain.diagram] : []),
    ...(wayBack ? [wayBack] : []),
    `start/`,
    `start/phone/`,
    `start/phone/start/`,
    `start/phone/start/any/`,
    `who/`,
    `progress/`,
    `card/`,
    `restore/`,
    `privacy/`,
  ]),
];

/**
 * A check that walks every page runs once, in the desktop run: the phone project leaves out tests with
 * this tag (tests/config/playwright.config.ts), so the phone run checks the main screens only. Left out
 * rather than skipped: a skipped test still opens a page first, and there was one for every page.
 */
const everyPage = { tag: '@every-page' };

async function axe(page: Page) {
  // Let opening motion end first: a sheet still sliding up (`sheet-up`) can put its text over the
  // dimmed page for an instant, and axe then reads a contrast nobody sees (a flaky help-sheet run).
  await page.evaluate(() =>
    Promise.all(
      document
        .getAnimations()
        .filter((a) => Number.isFinite(Number(a.effect?.getComputedTiming().endTime)))
        .map((a) => a.finished.catch(() => undefined)),
    ),
  );
  const result = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
    .analyze();
  const bad = result.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
  return bad.map((v) => `${v.id}: ${v.help} (${v.nodes.map((n) => n.target.join(' ')).join(', ')})`);
}

test.describe('axe', () => {
  // A lesson's pull request walks its own pages and every page that is no lesson's (helpers.ts, inScope).
  for (const path of pages.filter((p) => mainScreens.includes(p) || inScope(p))) {
    // Phone run: the main screens are enough (the layout is the same template).
    test(`no serious issues: /${path}`, mainScreens.includes(path) ? {} : everyPage, async ({ page }) => {
      await page.goto(path);
      expect(await axe(page)).toEqual([]);
      // One page, one main heading: a screen reader's "jump to the heading" lands on the right one.
      expect(await page.locator('h1').count(), 'h1 elements').toBe(1);
    });
  }
});

test('the HTML of every page has one h1, templates included (tools that read the HTML see one main heading)', () => {
  const wrong = pages
    .map((path) => ({
      path,
      count: readFileSync(`dist/${path}${path.endsWith('.html') ? '' : 'index.html'}`, 'utf8').match(/<h1[\s>]/g)?.length ?? 0,
    }))
    .filter(({ count }) => count !== 1)
    .map(({ path, count }) => `/${path}: ${count}`);
  expect(wrong).toEqual([]);
});

test.describe('axe, dark theme', () => {
  test.use({ colorScheme: 'dark' });
  for (const path of mainScreens) {
    test(`no serious issues: /${path}`, async ({ page }) => {
      await page.goto(path);
      expect(await page.evaluate(() => matchMedia('(prefers-color-scheme: dark)').matches)).toBe(true);
      expect(await axe(page)).toEqual([]);
    });
  }
});

for (const colorScheme of ['light', 'dark'] as const) {
  test.describe(`axe, open states (${colorScheme})`, () => {
    test.use({ colorScheme });

    test('help sheet', async ({ page }) => {
      await page.goto(`${guideUrl}2/`);
      await page.getByRole('button', { name: t('help.open') }).click();
      await expect(page.getByRole('dialog')).toBeVisible();
      expect(await axe(page)).toEqual([]);
    });

    test('bigger picture', async ({ page }) => {
      await page.goto(`${guideUrl}${guideStepWith('data-zoom')}/`);
      await page.locator('a[data-zoom]').click();
      await expect(page.getByRole('dialog')).toBeVisible();
      expect(await axe(page)).toEqual([]);
    });

    for (const [where, path] of Object.entries(explain)) {
      test(`"Explain it simply" open (${where})`, async ({ page }) => {
        test.skip(!path, 'no lesson of this site has an explanation');
        await page.goto(path!);
        await page.getByRole('button', { name: t('explain.open') }).click();
        await expect(page.getByRole('dialog', { name: t('explain.title') })).toBeVisible();
        expect(await axe(page)).toEqual([]);
      });
    }

    test('"Stuck?" with the step\'s own help first (the ways between the tabs, the tip)', async ({ page }) => {
      test.skip(!wayBack, 'no step goes on in an opened tab');
      await page.goto(wayBack!);
      await openStuck(page);
      await expect(page.locator('.help-step')).toBeVisible();
      expect(await axe(page)).toEqual([]);
    });

    test('"Show me how to switch tabs" open', async ({ page }) => {
      test.skip(!wayBack, 'no step goes on in an opened tab');
      await page.goto(wayBack!);
      await openStuck(page);
      await page.getByRole('button', { name: t('wayBack.how.open') }).click();
      await expect(page.getByRole('dialog', { name: t('wayBack.how.title') })).toBeVisible();
      expect(await axe(page)).toEqual([]);
    });

    test('words to copy, copied (the amber on to Open)', async ({ page }) => {
      test.skip(!promptStep, 'no step has words to copy');
      await page.goto(promptStep!);
      await page.locator('.player-say [data-prompt-copy]').click();
      await expect(page.locator('.player-say [data-prompt]')).toHaveAttribute('data-state', /copied|failed/);
      expect(await axe(page)).toEqual([]);
    });

    test('new learner form and two learners', async ({ page }) => {
      await page.goto(`who/`);
      await page.getByRole('button', { name: t('who.add') }).click();
      expect(await axe(page)).toEqual([]);
      await page.getByRole('button', { name: t('who.save'), exact: true }).click();
      await page.goto(`who/`);
      await page.locator('[data-who-manage] summary').click();
      await page.locator('[data-remove]').first().click();
      expect(await axe(page)).toEqual([]);
    });

    test('restore asks before adding a card', async ({ page }) => {
      await page.goto(`restore/#p=v1~${guide}=1-2`);
      await expect(page.getByRole('button', { name: t('restore.askYes') })).toBeVisible();
      expect(await axe(page)).toEqual([]);
    });

    test('lessons list with a finished and a started lesson', async ({ page }) => {
      await finishGuide(page);
      await page.goto(`lessons/`);
      await expect(page.locator('.lesson-card.is-done')).toHaveCount(1);
      expect(await axe(page)).toEqual([]);
    });

    test('my progress with a finished lesson, "delete?" open; the card with it', async ({ page }) => {
      await page.goto(`${guideUrl}done/`);
      await page.goto(`progress/`);
      await page.getByRole('button', { name: t('progress.deleteDevice') }).click();
      await expect(page.getByText(t('progress.deleteDeviceAsk'))).toBeVisible();
      expect(await axe(page)).toEqual([]);
      await page.goto(`card/`);
      await expect(page.locator('[data-qr] svg')).toBeVisible();
      expect(await axe(page)).toEqual([]);
    });
  });
}

test('text is at least 20px on every main screen', async ({ page }) => {
  for (const path of mainScreens.filter((p) => !p.endsWith('print/'))) {
    await page.goto(path);
    const small = await page.evaluate(() => {
      const out: string[] = [];
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const el = node.parentElement!;
        if (!node.textContent?.trim() || !el.getClientRects().length || el.closest('script, style, template')) continue;
        const px = parseFloat(getComputedStyle(el).fontSize);
        if (px < 20) out.push(`${px}px: ${node.textContent.trim().slice(0, 40)}`);
      }
      return out;
    });
    expect(small, path).toEqual([]);
  }
});

test('everything pressable is at least 48px tall and wide', async ({ page }) => {
  // About 30 pages and four dialogs: on a busy machine that alone took the default 30 s.
  test.setTimeout(60_000 + (mainScreens.length + 4) * 3_000);
  const pressable =
    '.button, .reopen, .nav-list a, .footer-links a, .lang-switch a, .brand, .choice, .cover-group a, .cover-level a, .level-title a, .zoom-link, .tick, .link-list a, .lesson-card, .who-tile, .picture-option, summary';
  let seen = 0;
  const measure = async (where: string) => {
    const boxes = await page.evaluate(
      (selector) =>
        [...document.querySelectorAll<HTMLElement>(selector)]
          .filter((el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden')
          .map((el) => {
            const r = el.getBoundingClientRect();
            return { name: el.innerText.trim().slice(0, 30), width: r.width, height: r.height };
          }),
      pressable,
    );
    for (const box of boxes) {
      expect(box.height, `${where}: ${box.name}`).toBeGreaterThanOrEqual(48);
      expect(box.width, `${where}: ${box.name}`).toBeGreaterThanOrEqual(48);
    }
    seen += boxes.length;
  };
  for (const path of mainScreens) {
    await page.goto(path);
    await measure(path);
  }
  await page.goto(`who/`);
  await page.getByRole('button', { name: t('who.add') }).click();
  await measure('who form');
  await page.goto(`${guideUrl}2/`);
  await page.getByRole('button', { name: t('help.open') }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await measure('help sheet');
  if (explain.cover) {
    await page.goto(explain.cover);
    await page.getByRole('button', { name: t('explain.open') }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await measure('explanation');
  }
  if (explain.diagram) {
    await page.goto(explain.diagram);
    await page.getByRole('button', { name: t('explain.open') }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await measure('explanation with a diagram');
  }
  expect(seen).toBeGreaterThan(40);
});

test('no screen scrolls sideways', async ({ page }) => {
  for (const path of mainScreens) {
    await page.goto(path);
    expect(await scrollsSideways(page), path).toBe(false);
  }
});

/**
 * One page of every kind the site has, for the tap-target check: the main screens, plus a "Try it"
 * step, a "Check yourself" page, an info page and the page for a wrong address.
 */
const pageKinds = [
  ...new Set([
    ...mainScreens,
    ...pages.filter((p) => /^lessons\/[^/]+\/check\/$/.test(p)).slice(0, 1),
    ...pages
      .filter((p) => /^lessons\/[^/]+\/\d+\/$/.test(p) && readFileSync(`dist/${p}index.html`, 'utf8').includes('data-try'))
      .slice(0, 1),
    ...pages.filter((p) => p === 'accessibility/' || p === 'save/'),
    'no-such-page-x404/',
  ]),
];

test.describe('tap targets (360px phone)', () => {
  test.use({ viewport: { width: 360, height: 740 } });
  test('every link and key on every kind of page is at least 44 x 44 (links inside a sentence excepted)', async ({ page }) => {
    for (const path of pageKinds) {
      await page.goto(path);
      const small = await page.evaluate(() => {
        const out: string[] = [];
        const pressable = 'a[href], button, summary, input:not([type="hidden"]), select, textarea, [role="button"]';
        for (const el of document.querySelectorAll<HTMLElement>(pressable)) {
          if (!el.getClientRects().length || getComputedStyle(el).visibility === 'hidden') continue;
          if (el.closest('.skip-link, .visually-hidden, dialog:not([open])')) continue;
          const words = (x: Element | null) => (x as HTMLElement | null)?.innerText.replace(/\s+/g, ' ').trim() ?? '';
          if (el.tagName === 'A' && getComputedStyle(el).display === 'inline') {
            // A link inside a sentence: its block has words besides the link's own.
            let block = el.parentElement;
            while (block && getComputedStyle(block).display === 'inline') block = block.parentElement;
            if (words(block).length > words(el).length) continue;
          }
          // A link stretched over its card (a ::after layer over the whole card) is as big as the card.
          const after = getComputedStyle(el, '::after');
          const stretched = after.content !== 'none' && after.position === 'absolute' && el.offsetParent;
          const box = (stretched ? el.offsetParent! : el).getBoundingClientRect();
          if (box.width < 44 || box.height < 44) {
            const name = words(el) || el.getAttribute('aria-label') || el.getAttribute('name') || el.tagName;
            out.push(`${el.tagName.toLowerCase()} "${name.slice(0, 30)}": ${Math.round(box.width)} x ${Math.round(box.height)}`);
          }
        }
        return out;
      });
      expect(small, `/${path}`).toEqual([]);
    }
  });
});

test.describe('phone header (360px)', () => {
  test.use({ viewport: { width: 360, height: 740 } });
  test('the site name, then the menu in one row, in every language', async ({ page }) => {
    for (const l of config.locales as string[]) {
      for (const path of ['', 'lessons/', 'progress/']) {
        const at = `${l === config.defaultLocale ? '' : `${l}/`}${path}`;
        await page.goto(at);
        const rows = await page.locator('.site-header').evaluate((header) => {
          const tops = [header.querySelector('.brand'), ...header.querySelectorAll('.nav-list a')].map((el) =>
            Math.round(el!.getBoundingClientRect().top),
          );
          return new Set(tops).size;
        });
        expect(rows, `/${at}: rows in the header`).toBeLessThanOrEqual(2);
        expect(await scrollsSideways(page), `/${at}`).toBe(false);
      }
    }
  });
});

test.describe('small screen (320px wide, the WCAG reflow size)', () => {
  test.use({ viewport: { width: 320, height: 568 } });
  // Every page, not only the main screens: a table on the privacy page was 20px too wide once.
  const others = config.locales.filter((l: string) => l !== config.defaultLocale);
  for (const l of config.locales as string[]) {
    const ofLocale = pages
      .filter((p) => (l === config.defaultLocale ? !others.some((o: string) => p.startsWith(`${o}/`)) : p.startsWith(`${l}/`)))
      .filter(inScope);
    // In parts of 50 pages: each part has its own time, and the two workers share them.
    const parts = Array.from({ length: Math.ceil(ofLocale.length / 50) }, (_, i) => ofLocale.slice(i * 50, (i + 1) * 50));
    // The desktop run only (everyPage): the screen size is the same in both runs.
    for (const [i, part] of parts.entries()) {
      test(
        `nothing on any page scrolls sideways, not even a part of it (${l}, pages ${i * 50 + 1} to ${i * 50 + part.length})`,
        everyPage,
        async ({ page }) => {
          test.setTimeout(300_000);
          const wrong: string[] = [];
          for (const path of part) {
            await page.goto(path);
            if (await scrollsSideways(page)) wrong.push(`/${path}: the page`);
            // A part that scrolls sideways on its own (a table in a box with overflow: auto).
            const boxes = await page.evaluate(() =>
              [...document.querySelectorAll<HTMLElement>('main *, header *, footer *')]
                .filter((el) => ['auto', 'scroll'].includes(getComputedStyle(el).overflowX) && el.scrollWidth > el.clientWidth + 1)
                .map((el) => el.tagName.toLowerCase() + (el.className ? `.${String(el.className).split(' ')[0]}` : '')),
            );
            wrong.push(...boxes.map((box) => `/${path}: ${box}`));
          }
          expect(wrong).toEqual([]);
        },
      );
    }
  }

  test('Next stays reachable', async ({ page }) => {
    await page.goto(`${guideUrl}2/`);
    await expect(page.locator('.player-nav a[rel="next"]')).toBeInViewport({ ratio: 1 });
  });

  test('"Explain it simply": the open explanation fits, its Close key stays in sight', async ({ page }) => {
    test.skip(!explain.cover, 'no lesson of this site has an explanation');
    await page.goto(explain.cover!);
    await page.getByRole('button', { name: t('explain.open') }).click();
    const dialog = page.getByRole('dialog', { name: t('explain.title') });
    await expect(dialog).toBeVisible();
    expect(await dialog.evaluate((el) => el.scrollWidth > el.clientWidth + 1)).toBe(false);
    expect(await scrollsSideways(page)).toBe(false);
    await expect(dialog.getByRole('button', { name: t('explain.close') })).toBeInViewport({ ratio: 1 });
  });
});

test('text twice as big: nothing is cut off or scrolls sideways', async ({ page }, info) => {
  // Desktop: browser zoom 200% (half the window in CSS pixels). Phone: a doubled text size on a page sized in rem.
  const phone = info.project.name === 'phone';
  if (!phone) await page.setViewportSize({ width: 640, height: 450 });
  for (const path of mainScreens) {
    await page.goto(path);
    if (phone) await page.evaluate(() => (document.documentElement.style.fontSize = '250%'));
    expect(await scrollsSideways(page), path).toBe(false);
    const cut = await page.evaluate(() => {
      const edge = document.documentElement.clientWidth + 1;
      return (
        [
          ...document.querySelectorAll<HTMLElement>(
            'main .button, main .choice, main .who-tile, main h1, main h2, main h3, main p, main li, .stone',
          ),
        ]
          .filter((el) => el.getClientRects().length > 0)
          // Words left to screen readers on purpose (a 1px box: "Step 3 of 8" on a short screen) are not cut off.
          .filter((el) => el.clientWidth > 1 || el.clientHeight > 1)
          .filter((el) => el.scrollWidth > el.clientWidth + 1 || el.getBoundingClientRect().right > edge)
          .map((el) => el.innerText.trim().slice(0, 30))
      );
    });
    expect(cut, path).toEqual([]);
  }
});

/**
 * The text size doubled (the browser's text size, not its zoom) on a phone, a tablet and a laptop:
 * layouts with columns (footer, legal pages, a lesson's first page) give up their columns before
 * the words lose room (review of look round 2: Privacy over Terms at 768px, the legal side column
 * one letter wide at 1280px, a lesson name on Progress cut by its list's edge at 320px). Every kind
 * of page (look round 3): a step in one column on a laptop too, the top keys in one row, nothing
 * cut in two by Back / Next.
 */
test('text twice as big at 320 to 1280px, every kind of page: nothing cut off, nothing past the page, no two links over each other, no word of a key broken in two, nothing cut by Back / Next', async ({
  page,
}, info) => {
  test.skip(info.project.name === 'phone', 'the sizes are set here');
  const at = (p: string) => (pages.includes(p) ? [p] : []);
  const others = config.locales.filter((l: string) => l !== config.defaultLocale).map((l: string) => `${l}/`);
  /**
   * The first step page whose HTML has the first marker and none of the others, so each kind of step
   * is a page of its own (outside review of look round 3: the Open key and Try it both picked lesson
   * 1's first step, which has both).
   */
  const stepWith = (marker: string, ...not: string[]) =>
    pages
      .filter((p) => /^lessons\/[^/]+\/\d+\/$/.test(p))
      .find((p) => {
        const html = readFileSync(`dist/${p}index.html`, 'utf8');
        return html.includes(marker) && !not.some((other) => html.includes(other));
      });
  const steps = {
    'an Open key': stepWith('data-open-site', 'data-try-data', 'data-come-back'),
    'a step after the Open key': wayBack,
    'Try it': stepWith('data-try-data', 'data-open-site', 'data-come-back'),
    'the come-back card': stepWith('data-come-back', 'data-open-site'),
  };
  // Each kind of step has its example in this build, each a page of its own.
  expect(
    Object.entries(steps).filter(([, path]) => !path),
    'a kind of step without an example',
  ).toEqual([]);
  expect(new Set(Object.values(steps)).size, 'each kind of step on a page of its own').toBe(Object.keys(steps).length);
  // An example whose sender is one long word (a web address): it has to break inside the card.
  const longSender = pages
    .filter((p) => /^lessons\/[^/]+\/(?:[a-z]+\/)?\d+\/$/.test(p))
    .find((p) => /class="example-from">(?:<svg[\s\S]*?<\/svg>)?[^<\s]{12,}<\/p>/.test(readFileSync(`dist/${p}index.html`, 'utf8')));
  const paths = [
    ...new Set([
      '',
      ...others,
      'start/',
      'start/phone/start/',
      'start/computer/start/any/',
      ...at('where/'),
      'levels/',
      ...(level ? [level] : []),
      'lessons/',
      'lessons/topics/',
      ...at('practice/'),
      'who/',
      guideUrl,
      // A lesson's first page whose level has a long name ("Lygis: Pažengusiems" ran past a 320px phone).
      ...pages
        .filter((p) => /^lessons\/[^/]+\/$/.test(p) && readFileSync(`dist/${p}index.html`, 'utf8').includes('/levels/advanced/'))
        .slice(0, 1),
      ...(learnFirst ? [learnFirst] : []),
      `${guideUrl}${guideStepWith('data-zoom')}/`,
      ...Object.values(steps).filter((p) => p !== undefined),
      ...(longSender ? [longSender] : []),
      // A compare list (the first lesson that has one, once one does): long web addresses in it.
      ...[stepWith('class="compare"', 'data-open-site', 'data-try-data')].filter((p) => p !== undefined),
      `${guideUrl}done/`,
      ...pages.filter((p) => /^lessons\/[^/]+\/check\/$/.test(p)).slice(0, 1),
      `${guideUrl}print/`,
      'progress/',
      'card/',
      'restore/',
      'privacy/',
      ...at('imprint/'),
      ...at('accessibility/'),
      'no-such-page-x404/',
    ]),
  ];
  test.setTimeout(60_000 + paths.length * 5 * 4_000);
  const wrong: string[] = [];
  for (const width of [320, 360, 768, 1024, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    for (const path of paths) {
      await page.goto(path);
      // Twice the site's 20px root (base.css): 250%, not 200% (that is 1.6 times).
      await page.evaluate(() => (document.documentElement.style.fontSize = '250%'));
      // The step fits itself again to the new text size (src/scripts/fit.ts).
      await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
      const found = await page.evaluate((doBlock) => {
        const out: string[] = [];
        const edge = document.documentElement.clientWidth + 1;
        if (document.documentElement.scrollWidth > edge) out.push(`the page is ${document.documentElement.scrollWidth}px wide`);
        const name = (el: Element) => `${el.tagName.toLowerCase()} "${(el.textContent ?? '').trim().slice(0, 24)}"`;
        // Shown: not inside a closed fold either (Chromium still gives boxes to what a closed
        // <details> hides: a link in a step's Help sat "over" the keys under it).
        const shown = (el: Element) => el.getClientRects().length > 0 && el.checkVisibility();
        for (const el of [...document.querySelectorAll<HTMLElement>('main :is(h1, h2, h3, p, li, a), footer :is(p, li, a)')].filter(
          shown,
        )) {
          if (el.getBoundingClientRect().right > edge) out.push(`${name(el)} runs past the page`);
          // A word longer than its line sticks out of its own box (a step more and a box clips it).
          if (el.tagName !== 'A' && (el.clientWidth > 1 || el.clientHeight > 1) && el.scrollWidth > el.clientWidth + 1)
            out.push(`${name(el)}: its words stick out of it`);
          // Its words cut by a box around it that hides what sticks out.
          let box: HTMLElement | null = el.parentElement;
          while (
            box &&
            box !== document.body &&
            getComputedStyle(box).overflowX === 'visible' &&
            getComputedStyle(box).overflowY === 'visible'
          )
            box = box.parentElement;
          // Try it's screen scrolled to the part to press on a phone shows a window of it on purpose
          // (src/scripts/try-it.ts › showPart, .is-cut; tests/e2e/fold.spec.ts walks it).
          if (!box || box === document.body || box.matches('.is-cut')) continue;
          const room = box.getBoundingClientRect();
          const range = document.createRange();
          range.selectNodeContents(el);
          if (
            [...range.getClientRects()].some(
              (r) => r.width > 0 && (r.right > room.right + 1 || r.left < room.left - 1 || r.bottom > room.bottom + 1),
            )
          )
            out.push(`${name(el)} cut off by ${name(box)}`);
        }
        // Back / Next stay over the step while it scrolls: they are checked below, not as links over links.
        const links = [...document.querySelectorAll('main a, footer a')].filter(shown).filter((a) => !a.closest('.player-nav'));
        for (const [i, a] of links.entries())
          for (const b of links.slice(i + 1)) {
            if (a.contains(b) || b.contains(a)) continue;
            const over = [...a.getClientRects()].some((x) =>
              [...b.getClientRects()].some(
                (y) =>
                  Math.min(x.right, y.right) - Math.max(x.left, y.left) > 2 && Math.min(x.bottom, y.bottom) - Math.max(x.top, y.top) > 2,
              ),
            );
            if (over) out.push(`${name(a)} over ${name(b)}`);
          }
        // A key's words: one that fits a line of the key never breaks in two (look round 4: beside an
        // icon "Atidaryt" and "i", "Pagalb" and "a" stood on two lines). A word longer than the line may.
        for (const key of [...document.querySelectorAll<HTMLElement>('main :is(.button, .choice, .featured-link)')].filter(shown)) {
          const style = getComputedStyle(key);
          const room = key.clientWidth - Number.parseFloat(style.paddingLeft) - Number.parseFloat(style.paddingRight);
          const walk = document.createTreeWalker(key, NodeFilter.SHOW_TEXT);
          for (let node = walk.nextNode(); node; node = walk.nextNode())
            for (const word of (node.textContent ?? '').matchAll(/\S+/g)) {
              const range = document.createRange();
              range.setStart(node, word.index ?? 0);
              range.setEnd(node, (word.index ?? 0) + word[0].length);
              const parts = [...range.getClientRects()].filter((r) => r.width > 0);
              const width = parts.reduce((sum, r) => sum + r.width, 0);
              if (new Set(parts.map((r) => Math.round(r.top))).size > 1 && width < room - 1)
                out.push(`${name(key)}: "${word[0]}" broken in two`);
            }
        }
        // A step, the page at its top: Back / Next stuck to the bottom never cut a control in two
        // (a link of the text line by line, the tick, the zoom key; the picture itself may run under them).
        // A part of a Try it screen under them waits unseen until the page scrolls (try-it.ts › hideUnderKeys).
        // The Do block is never moved: it may stand cut (live review 2026-12-24, F2; fold.spec.ts).
        const nav = document.querySelector('.player-nav');
        const keys = nav?.getBoundingClientRect().top ?? 0;
        if (nav && Math.abs(nav.getBoundingClientRect().bottom - window.innerHeight) < 2) {
          const controls = [
            ...document.querySelectorAll(
              '.player :is(a[href], button, input, select, textarea, summary):not(.zoom-link, [data-did-it] input), .player :is(.zoom-hint, [data-did-it])',
            ),
          ].filter(
            (el) => shown(el) && !el.closest('.player-nav, .player-bar, dialog, [hidden], template, .is-out') && !el.closest(doBlock),
          );
          for (const el of controls)
            if ([...el.getClientRects()].some((r) => r.top < keys - 0.5 && r.bottom > keys + 0.5))
              out.push(`${name(el)} cut in two by Back / Next`);
        }
        return [...new Set(out)];
      }, DO_BLOCK);
      wrong.push(...found.map((w) => `/${path} at ${width}px: ${w}`));
    }
  }
  expect(wrong).toEqual([]);
});

test('text twice as big: the open explanation and "Show me how" are not cut off', async ({ page }, info) => {
  test.skip(!explain.cover && !wayBack, 'no lesson of this site has an explanation or a way back');
  const phone = info.project.name === 'phone';
  if (!phone) await page.setViewportSize({ width: 640, height: 450 });
  const sheets = [
    ...[explain.cover, explain.step, explain.diagram].map((path) => ({ path, key: 'explain' })),
    { path: wayBack, key: 'wayBack.how' },
  ];
  for (const { path, key } of sheets) {
    if (!path) continue;
    await page.goto(path);
    if (phone) await page.evaluate(() => (document.documentElement.style.fontSize = '250%'));
    if (key === 'wayBack.how') await openStuck(page);
    await page.getByRole('button', { name: t(`${key}.open`) }).click();
    const dialog = page.getByRole('dialog', { name: t(`${key}.title`) });
    await expect(dialog).toBeVisible();
    const cut = await dialog.evaluate((el) => {
      const edge = document.documentElement.clientWidth + 1;
      const wide = el.scrollWidth > el.clientWidth + 1 ? ['the dialog scrolls sideways'] : [];
      return [
        ...wide,
        ...[...el.querySelectorAll<HTMLElement>('h2, h3, p, li, .button, img, svg.explain-drawing')]
          .filter((x) => x.getClientRects().length > 0)
          .filter((x) => x.scrollWidth > x.clientWidth + 1 || x.getBoundingClientRect().right > edge)
          .map((x) => x.innerText?.trim().slice(0, 30) || x.tagName),
      ];
    });
    expect(cut, path).toEqual([]);
    // The Close key is reached by scrolling the sheet, never lost.
    const close = dialog.getByRole('button', { name: t(`${key}.close`) });
    await close.scrollIntoViewIfNeeded();
    await expect(close).toBeInViewport({ ratio: 1 });
  }
});

test('reduced motion: nothing moves for longer than a blink', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto(`${guideUrl}done/`);
  const longest = await page.evaluate(() =>
    Math.max(0, ...document.getAnimations().map((a) => Number(a.effect?.getComputedTiming().endTime ?? 0))),
  );
  expect(longest).toBeLessThanOrEqual(200);
  // The explanation sheet, and a diagram in it that would otherwise build up part by part.
  for (const path of [explain.cover, explain.diagram]) {
    if (!path) continue;
    await page.goto(path);
    await page.getByRole('button', { name: t('explain.open') }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    const sheet = await page.evaluate(() =>
      Math.max(0, ...document.getAnimations().map((a) => Number(a.effect?.getComputedTiming().endTime ?? 0))),
    );
    expect(sheet, path).toBeLessThanOrEqual(200);
  }
  await context.close();
});
