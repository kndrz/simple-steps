/**
 * "Do it for real, then come back" (src/lib/come-back.ts): the first step of a lesson that sends the
 * learner to another website or app shows a card once, under its title, "Keep this lesson open", with a key that
 * opens the way back on the learner's device over the step (lesson 0's drawing, src/components/WayBackHow.astro):
 * the lesson's address stays. "Got it" closes it on this device for good; the lesson that teaches
 * the way back never shows it. On a "Try it" step the card follows the practice, before the step's
 * words (src/components/ComeBack.astro): the practice never leaves the page, the real task does.
 */
import { readFileSync } from 'node:fs';
import { type Browser, expect, test } from '@playwright/test';
import { agents, builtPages, comeBackPages, devicePathComeBackPages, guide, guideUrl, phoneTaskComeBackPages, t } from './helpers';

/** A built page's HTML, by its path. */
const html = (path: string) => readFileSync(`dist/${path}index.html`, 'utf8');
/** A Mac's name for itself. An iPad says the same: its touch screen tells it apart (src/scripts/open-link.ts › pathOf). */
const mac = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.2 Safari/605.1.15';
/** A browser that names itself `userAgent`, with `touchPoints` on its screen (an iPad: 5). */
async function readerOn(browser: Browser, userAgent: string, touchPoints?: number) {
  const context = await browser.newContext({ userAgent });
  if (touchPoints)
    await context.addInitScript((n) => Object.defineProperty(Navigator.prototype, 'maxTouchPoints', { get: () => n }), touchPoints);
  return context;
}
/** Who does a phone's task on the device in hand: a phone and an iPad ("iPhone or iPad"), not a computer. */
const phoneTaskReaders = [
  { name: 'Windows', userAgent: agents.computer, phone: false },
  { name: 'Mac', userAgent: mac, phone: false },
  { name: 'Android', userAgent: agents.android, phone: true },
  { name: 'iPhone', userAgent: agents.iphone, phone: true },
  { name: 'iPad', userAgent: mac, touchPoints: 5, phone: true },
];

test('come-back card: once on the step that sends the learner away, closed for good with "Got it"', async ({ page }, info) => {
  // The steps every device shares, then those of the browser's own path (Pixel 7: Android; Desktop
  // Chrome on Linux: a computer). Most lessons that send the learner away have steps per device by
  // now, and a phone task's card is not a computer's: the shared steps alone left one page here.
  const own = info.project.name === 'phone' ? 'android' : 'computer';
  const pages = [
    ...comeBackPages(),
    ...devicePathComeBackPages()
      .filter((p) => p.path === own)
      .map((p) => p.page),
  ];
  test.skip(pages.length < 2, 'this site has fewer than two lessons that send the learner away');
  expect(
    pages.filter((p) => p.startsWith(guideUrl)),
    'lesson 0 teaches the way back: no card there',
  ).toEqual([]);
  // One card per lesson, on each device's steps: on its first step that goes away.
  const places = pages.map((p) => p.split('/').slice(1, -2).join('/'));
  expect(new Set(places).size).toBe(places.length);

  const [first, second] = pages as [string, string];
  await page.goto(first);
  const card = page.locator('[data-come-back]');
  await expect(card).toBeVisible();
  await expect(card).toContainText(t('comeBack.text'));
  await expect(card.getByRole('button', { name: t('comeBack.how') })).toBeVisible();
  // Under the title, above the picture and the step text: read before "type gmail.com in the
  // address bar", so the address does not go into this lesson's own address bar.
  const box = (await card.boundingBox())!;
  expect(box.y).toBeGreaterThanOrEqual((await page.locator('.player-head h1').boundingBox())!.y);
  expect(box.y + box.height).toBeLessThanOrEqual((await page.locator('.step-text').boundingBox())!.y);
  // One column (a phone): the picture comes after it. Wide screens have the picture beside it. A
  // Try it step has its practice first, the card after it (the next test).
  const pictures = page.locator('.player-media:not(.player-try)');
  const media = (await pictures.count()) ? await pictures.first().boundingBox() : null;
  if (media && media.x < box.x + box.width && box.x < media.x + media.width) expect(box.y + box.height).toBeLessThanOrEqual(media.y);

  const close = card.getByRole('button', { name: t('comeBack.close') });
  await close.scrollIntoViewIfNeeded();
  const before = await page.evaluate(() => window.scrollY);
  await close.click();
  await expect(card).toBeHidden();
  // The focus goes to what followed the card (the picture's key; on a Try it step the step's
  // words), not down past the text.
  const focused = page.locator(':focus');
  await expect(focused).toHaveCount(1);
  expect(await focused.evaluate((el) => !!el.closest('.player-media, .player-say, .player-body, .player-nav'))).toBe(true);
  await expect(focused).toBeInViewport();
  // The page does not move down to it, past the start of the step text.
  expect(await page.evaluate(() => window.scrollY)).toBeLessThanOrEqual(before + 1);
  await page.reload();
  await expect(page.locator('[data-come-back]')).toBeHidden();
  await page.goto(second);
  await expect(page.locator('[data-come-back]')).toBeHidden();
});

/**
 * Look round 6: the first time a phone opened a Try it step that sends the learner to another app
 * (lessons 4, 6, 10 and 12: the Phone app, the camera, the messages), the card stood first and only
 * the empty top of the practice showed above Back / Next. Now the practice comes first, as after
 * "Start here", and the card goes with the real task: after the practice, before the step's words.
 * The first visit, the card not closed, on phones from 320 to 412px in every language: the task and
 * what it asks to press are whole above Back / Next; "Got it" leaves the practice where it is and
 * gives the focus to the step's words.
 */
test('come-back card on a Try it step: the practice first, the card after it, at 320 to 412px without closing it', async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'phone', 'the sizes are set by the test');
  const paths = builtPages().filter(
    (p) => /lessons\/[^/]+\/\d+\/$/.test(p) && html(p).includes('data-come-back') && html(p).includes('data-try-data'),
  );
  test.skip(!paths.length, 'no Try it step sends the learner away');
  test.setTimeout(60_000 + paths.length * 4 * 4_000);
  const wrong: string[] = [];
  for (const size of [
    { width: 320, height: 568 },
    { width: 360, height: 740 },
    { width: 393, height: 727 },
    { width: 412, height: 915 },
  ]) {
    await page.setViewportSize(size);
    for (const path of paths) {
      await page.goto(path);
      await page.evaluate(async () => {
        await document.fonts.ready;
        await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
      });
      const where = `/${path} at ${size.width} × ${size.height}`;
      await expect(page.locator('[data-come-back]'), where).toBeVisible();
      const miss = await page.evaluate(() => {
        const box = (sel: string) => document.querySelector(sel)!.getBoundingClientRect();
        const keys = Math.min(box('.player-nav').top, window.innerHeight);
        const card = box('[data-come-back]');
        const out: string[] = [];
        if (window.scrollY !== 0) out.push(`opens scrolled to ${window.scrollY}`);
        if (card.top < box('.player-try').bottom - 0.5)
          out.push(`the card starts at ${Math.round(card.top)}, before the end of the practice`);
        if (card.bottom > box('.step-text').top + 0.5) out.push("the card ends after the start of the step's words");
        const ask = box('[data-try-ask]');
        if (ask.top < 0 || ask.bottom > keys + 0.5)
          out.push(`the task at ${Math.round(ask.top)}-${Math.round(ask.bottom)} (keys at ${Math.round(keys)})`);
        type Task = { do: string; target: string | string[] };
        const task = (JSON.parse(document.querySelector('[data-try-data]')!.textContent ?? '{}').tasks as Task[])[0]!;
        const shown = (el: Element) =>
          el.getClientRects().length > 0 && !el.closest('[hidden]') && el.checkVisibility({ opacityProperty: true });
        const of = (sel: string) => [...document.querySelectorAll<HTMLElement>(sel)].filter(shown);
        const parts =
          task.do === 'tap'
            ? [task.target].flat().flatMap((id) => of(`[data-try-screen] [data-part="${CSS.escape(id)}"]`))
            : task.do === 'type'
              ? of('form[data-try-type] :is(input, button)')
              : of('[data-try-options]:not([hidden]) [data-right]');
        const whole = (el: HTMLElement) => {
          const r = el.getBoundingClientRect();
          const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
          return r.top >= -0.5 && r.bottom <= keys + 0.5 && !!hit && el.contains(hit);
        };
        if (!(task.do === 'type' ? parts.length > 0 && parts.every(whole) : parts.some(whole)))
          out.push(`what the first task asks to press (${[task.target].flat().join(' or ')}) is not whole above Back / Next`);
        return out.join('; ');
      });
      if (miss) wrong.push(`${where}: ${miss}`);
    }
  }
  expect(wrong).toEqual([]);
  // "Got it" there: the practice stays where it was, the focus goes to the step's words.
  await page.goto(paths[0]!);
  const top = await page.locator('[data-try-ask]').evaluate((el) => el.getBoundingClientRect().top);
  const close = page.locator('[data-come-back-close]');
  await close.scrollIntoViewIfNeeded();
  const scrolled = await page.evaluate(() => window.scrollY);
  await close.click();
  await expect(page.locator('[data-come-back]')).toBeHidden();
  await expect(page.locator('.player-say > .step-text')).toBeFocused();
  expect(await page.evaluate(() => window.scrollY), 'the page does not jump down past the words').toBeLessThanOrEqual(scrolled + 1);
  expect(await page.locator('[data-try-ask]').evaluate((el) => el.getBoundingClientRect().top + window.scrollY)).toBeCloseTo(top, 0);
});

test("come-back card: its key opens the way back over the step, drawn for the learner's device; the address stays", async ({
  browser,
}, info) => {
  test.skip(info.project.name !== 'phone', 'one run: each device has its own browser here');
  // A step that goes to a website (a step in another app has the way from an app: the next test).
  const first = comeBackPages().find((p) => !html(p).includes(t('wayBack.how.titleApp')));
  test.skip(!first, 'no lesson sends the learner to a website');
  const drawings = new Set<string>();
  for (const [family, userAgent] of Object.entries(agents)) {
    const context = await browser.newContext({ userAgent, viewport: { width: 375, height: 667 } });
    const page = await context.newPage();
    await page.goto(first!);
    const lesson = page.url();
    const key = page.locator('[data-come-back]').getByRole('button', { name: t('comeBack.how') });
    await key.click();
    const panel = page.getByRole('dialog', { name: t('wayBack.how.title') });
    await expect(panel, family).toBeVisible();
    expect(page.url(), 'the panel opens in place: the lesson stays where it is').toBe(lesson);
    // The learner's device only: its drawing (lesson 0's) and its numbered lines.
    const ways = panel.locator('.way-back-device:visible');
    await expect(ways, family).toHaveCount(1);
    await expect(ways).toHaveAttribute('data-for', family);
    const drawing = ways.locator('img.way-back-drawing');
    await expect(drawing).toBeVisible();
    await expect(drawing).toHaveJSProperty('complete', true);
    drawings.add((await drawing.getAttribute('src')) ?? '');
    await expect(ways.locator('.way-back-lines li').first()).toHaveText(t(`wayBack.how.${family}.1`));
    await panel.getByRole('button', { name: t('wayBack.how.close') }).click();
    await expect(panel).toBeHidden();
    await expect(key, 'the focus comes back to the key that opened it').toBeFocused();
    expect(page.url()).toBe(lesson);
    await context.close();
  }
  // One drawing for Android, one for an iPhone, one for a computer.
  expect(drawings.size).toBe(Object.keys(agents).length);
});

/**
 * A step done in another app (the camera, the phone's contacts: `away: true`, src/lib/stuck.ts ›
 * backWay) has no tabs to switch (walkthrough round 1, lessons 24, 27 and 29): the card's key opens
 * the way from another app back to the browser on the learner's device, no drawing of tabs.
 */
test("come-back card on a step in another app: its key opens the way back from an app, for the learner's device", async ({
  browser,
}, info) => {
  test.skip(info.project.name !== 'phone', 'one run: each device has its own browser here');
  const app = comeBackPages().find((p) => html(p).includes(t('wayBack.how.titleApp')));
  test.skip(!app, 'no lesson sends the learner to another app first');
  for (const [family, userAgent] of Object.entries(agents)) {
    const context = await browser.newContext({ userAgent, viewport: { width: 375, height: 667 } });
    const page = await context.newPage();
    await page.goto(app!);
    await page
      .locator('[data-come-back]')
      .getByRole('button', { name: t('comeBack.how') })
      .click();
    const panel = page.getByRole('dialog', { name: t('wayBack.how.titleApp') });
    await expect(panel, family).toBeVisible();
    const ways = panel.locator('.way-back-device:visible');
    await expect(ways, family).toHaveCount(1);
    await expect(ways).toHaveAttribute('data-for', family);
    await expect(ways.locator('img')).toHaveCount(0);
    await expect(ways.locator('.way-back-lines li').first()).toHaveText(t(`wayBack.how.away.${family}.1`));
    await context.close();
  }
});

test('lesson 0, a lesson for every device: its first page asks; an old link to its first steps plays them, and the step that differs asks', async ({
  page,
}) => {
  // The cover asks for the device, like any lesson with steps per device (a question between two
  // steps broke a task in two); a link to its shared first steps still plays them without a device.
  await page.goto(guideUrl);
  await expect(page.locator('[data-device-pick] a').first()).toBeVisible();
  await page.goto(`${guideUrl}1/`);
  const total = Number((await page.locator('.step-count').innerText()).match(/(\d+)\D*$/)![1]);
  let n = 1;
  for (; n <= total; n++) {
    await expect(page.locator('main')).toHaveAttribute('data-step', String(n));
    await expect(page.locator('main')).not.toHaveAttribute('data-device', /./);
    const next = page.locator('.player-nav a[rel="next"]');
    await next.click();
    await page.waitForLoadState();
    if (await page.locator('[data-device-question]').count()) break;
  }
  test.skip(n > total, 'every step of the guide lesson is the same on every device');
  const asked = n + 1;
  await expect(page).toHaveURL(new RegExp(`${guideUrl}${asked}/$`));
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(t('devices.title'));
  const choices = page.locator('[data-device-question] a');
  expect(await choices.count()).toBeGreaterThan(1);
  // Each device: its own version of the step, counted as the same place in the lesson; Back goes to
  // the step before, now on that device's own address.
  for (const href of await choices.evaluateAll((a) => a.map((l) => (l as HTMLAnchorElement).href))) {
    await page.goto(href);
    const device = href.match(new RegExp(`${guide}/([a-z]+)/\\d+/$`))?.[1];
    expect(device, href).toBeTruthy();
    await expect(page.locator('main')).toHaveAttribute('data-device', device!);
    await expect(page.locator('.step-count')).toHaveText(t('player.stepOf', { n: asked, total }));
    await page.locator('.player-nav a[rel="prev"]').click();
    await expect(page).toHaveURL(new RegExp(`${guideUrl}${device}/${n}/$`));
  }
});

test('a task done on a phone, read on a computer: no come-back card and no tab help, "Do this on your phone" instead (walkthrough round 10, lesson 4 step 4; a phone lesson\'s shared steps, 24 and 44 step 2); an iPad does it as an iPhone does', async ({
  browser,
}, info) => {
  test.skip(info.project.name !== 'phone', 'one run: each device has its own browser here');
  const steps = phoneTaskComeBackPages();
  test.skip(steps.length === 0, 'no phone task with a come-back card');
  for (const { name, userAgent, touchPoints, phone } of phoneTaskReaders) {
    const context = await readerOn(browser, userAgent, touchPoints);
    const page = await context.newPage();
    for (const step of steps) {
      await page.goto(step);
      const on = `${step} read on ${name}`;
      // "Show me how to switch tabs" in Stuck? is there (a key opening a sheet by now, or still its <details>).
      const how = page.locator('.way-back-how[data-phone-task]');
      await expect(how, on).toHaveCount(1);
      if (!phone) {
        await expect(page.locator('.player-say > .way-back-phone'), on).toBeVisible();
        await expect(page.locator('[data-come-back]'), on).toBeHidden();
        await expect(how, on).toBeHidden();
      } else {
        // The iPad too (review of PR 161, S1): it follows the iPhone's steps, "iPhone or iPad".
        await expect(page.locator('[data-come-back]'), on).toBeVisible();
        await expect(page.locator('.player-say > .way-back-phone'), on).toBeHidden();
        expect(await how.evaluate((el) => (el as HTMLElement).hidden), on).toBe(false);
      }
      // Lesson 44's code to practise on (`practiceCode`): on a computer, for the phone in hand; a phone
      // or an iPad does the task with its own camera, which cannot read its own screen.
      const code = page.locator('.practice-code');
      if ((await code.count()) > 0) {
        if (phone) await expect(code, on).toBeHidden();
        else await expect(code, on).toBeVisible();
      }
    }
    await context.close();
  }
});

test("a phone lesson's words to copy: the Copy key on a phone and an iPad, none on a computer, where a copy can't reach the phone (walkthrough round 8, lesson 35 step 2)", async ({
  browser,
}, info) => {
  test.skip(info.project.name !== 'phone', 'one run: each device has its own browser here');
  const step = builtPages().find(
    (p) => /^lessons\/[^/]+\/(?:[a-z]+\/)?\d+\/$/.test(p) && /class="player-say"[\s\S]*data-prompt-copy[^>]*data-phones-only/.test(html(p)),
  );
  test.skip(!step, 'no phone lesson has words to copy');
  for (const { name, userAgent, touchPoints, phone } of phoneTaskReaders) {
    const context = await readerOn(browser, userAgent, touchPoints);
    const page = await context.newPage();
    await page.goto(step!);
    const copy = page.locator('.player-say [data-prompt-copy]');
    if (phone) await expect(copy, `${step} read on ${name}`).toBeVisible();
    else await expect(copy, `${step} read on ${name}`).toBeHidden();
    await context.close();
  }
});

test("a step of one device's own path: the come-back card on that device only, an iPad's on the iPhone's steps (2026-12-25 walk, lessons 23 and 25)", async ({
  browser,
}, info) => {
  test.skip(info.project.name !== 'phone', 'one run: each device has its own browser here');
  const pages = devicePathComeBackPages();
  const steps = (['android', 'iphone', 'computer'] as const).map((path) => ({ path, page: pages.find((p) => p.path === path)?.page }));
  test.skip(
    steps.some((s) => !s.page),
    'no lesson with a come-back card on the steps of each device',
  );
  // An iPad says it is a Mac: its touch screen tells it apart, and it follows the iPhone's steps ("iPhone or iPad").
  const readers = [
    { name: 'Android', userAgent: agents.android, own: 'android' },
    { name: 'iPhone', userAgent: agents.iphone, own: 'iphone' },
    { name: 'iPad', userAgent: mac, own: 'iphone', touchPoints: 5 },
    { name: 'Mac', userAgent: mac, own: 'computer' },
    { name: 'Windows', userAgent: agents.computer, own: 'computer' },
  ];
  for (const { name, userAgent, own, touchPoints } of readers) {
    const context = await readerOn(browser, userAgent, touchPoints);
    const page = await context.newPage();
    for (const { path, page: step } of steps) {
      await page.goto(step!);
      const card = page.locator('[data-come-back]');
      if (path === own) await expect(card, `${step} read on ${name}`).toBeVisible();
      else await expect(card, `${step} read on ${name}`).toBeHidden();
      // Hidden from the first paint too, not shown and then taken away: <html> says whose steps this browser follows.
      expect(await page.evaluate(() => document.documentElement.dataset.ownPath), name).toBe(own);
    }
    await context.close();
  }
});

/**
 * The first step done away from the lesson, on a 360 × 640 phone (PR 292 follow-up): the come-back
 * card over the step's words never leaves their first sentence (the instruction, not its first
 * words) under Back / Next. fit.ts makes the card tight first (`is-card-tight`, as on a 320px phone),
 * then shrinks the picture down to its smallest; still under them, "More below" is on. Every built
 * step with a card, in every language and on each device's path, read on that device (a computer's
 * path on a phone shows its card too, a phone's path on another phone does not); lessons 34 and 45
 * step 2 on Android among them.
 */
test("360 × 640: the come-back card never leaves the step's first sentence under Back / Next", async ({ browser }, info) => {
  test.skip(info.project.name !== 'phone', 'a phone size');
  const steps = builtPages().filter((p) => /lessons\/[^/]+\/(?:[a-z]+\/)?\d+\/$/.test(p) && html(p).includes('data-come-back'));
  test.skip(!steps.length, 'no step has a come-back card');
  expect(steps).toEqual(
    expect.arrayContaining([expect.stringMatching(/45-set-alarm\/android\/2\/$/), expect.stringMatching(/34-install-app\/android\/2\/$/)]),
  );
  test.setTimeout(60_000 + steps.length * 3_000);
  const misses: string[] = [];
  for (const [family, userAgent] of [
    ['android', agents.android],
    ['iphone', agents.iphone],
  ] as const) {
    // A fresh profile (a new context: empty localStorage), so the card shows as before "Got it";
    // a Pixel 5's screen at 1x (the follow-up's lessons 34 and 45 step 2 on Android).
    const context = await browser.newContext({
      userAgent,
      viewport: { width: 360, height: 640 },
      isMobile: true,
      hasTouch: true,
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();
    for (const p of steps.filter((s) => (family === 'iphone') === s.includes('/iphone/'))) {
      await page.goto(p);
      const found = await page.evaluate(async () => {
        await document.fonts.ready;
        await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
        if (![...document.querySelectorAll<HTMLElement>('.come-back')].some((card) => card.checkVisibility())) return null;
        const nav = document.querySelector<HTMLElement>('.player-nav')!;
        const edge = nav.getBoundingClientRect().top;
        const text = [...document.querySelectorAll<HTMLElement>('.step-text')].find((el) => el.checkVisibility());
        if (!text) return null;
        // The first sentence's end: its first . ! ? … or : before a space or the end of a text.
        let end: number | null = null;
        const walker = document.createTreeWalker(text, NodeFilter.SHOW_TEXT);
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
          const words = node.textContent ?? '';
          if (!words.trim() || !node.parentElement?.checkVisibility()) continue;
          const range = document.createRange();
          range.selectNodeContents(node);
          const rects = [...range.getClientRects()].filter((r) => r.height > 0);
          if (!rects.length) continue;
          end = rects[rects.length - 1]!.bottom;
          const mark = /[.!?…:](?=\s|$)/.exec(words);
          if (!mark) continue;
          range.setStart(node, mark.index);
          range.setEnd(node, mark.index + 1);
          const dot = [...range.getClientRects()].filter((r) => r.height > 0);
          if (dot.length) end = dot[dot.length - 1]!.bottom;
          break;
        }
        const pictures = [...document.querySelectorAll<HTMLElement>('[data-fit-media]')].filter((el) => el.checkVisibility());
        return {
          end: end === null ? null : Math.round(end),
          edge: Math.round(edge),
          more: nav.hasAttribute('data-more-below'),
          smallest: pictures.every((el) => el.hasAttribute('data-fit-smallest')),
        };
      });
      if (found?.end && found.end > found.edge + 0.5 && !(found.smallest && found.more))
        misses.push(
          `${family} ${p}: the first sentence ends at ${found.end} (keys at ${found.edge}), picture ${found.smallest ? 'smallest' : 'not at its smallest'}, "More below" ${found.more ? 'on' : 'off'}`,
        );
    }
    await context.close();
  }
  expect(misses).toEqual([]);
});
