/**
 * Printable card with the backend on: a word code typed on another device restores progress. The
 * server keeps the card's QR text without the steps only opened (the ticks and finished lessons),
 * so the words work however many lessons the learner has.
 */
import { expect, type Page, test } from '@playwright/test';
import { backend, config, deviceLessons, t, tasksOf, tick, tickFirstTask } from './helpers';

/** Three words of any alphabet (as normalizeWordCode keeps them) and a number: "obuolys-kate-saule-42", "μηλο-γατα-ηλιοσ-42". */
const WORD_CODE = /^[\p{L}\p{M}]+(-[\p{L}\p{M}]+){2}-\d{2}$/u;

/** Add made-up lessons (numbers 100 and on, not on this site) to the learner's progress on this device. */
async function addLessons(page: Page, count: number, steps: number) {
  await page.evaluate(
    ({ key, count, steps }) => {
      const state = JSON.parse(localStorage.getItem(key) ?? 'null');
      const lessons = state.progress[state.activeProfileId].lessons;
      for (let i = 0; i < count; i++) {
        // Every step seen and ticked: a word code keeps the ticks (never the steps only opened).
        const all = Array.from({ length: steps }, (_, n) => n + 1);
        // Numbers from 1000 up: the card keeps lessons by number, and the site's own lessons now pass 100.
        lessons[`${1000 + i}-made-up-lesson`] = { seenSteps: all, doneSteps: all, updatedAt: new Date().toISOString() };
      }
      localStorage.setItem(key, JSON.stringify(state));
    },
    { key: `${config.siteId}:progress:v1`, count, steps },
  );
}

/** Type the words on the restore page and answer the question before anything is added. */
async function typeWords(page: Page, words: string, lessons: number) {
  await page.getByLabel(t('restore.wordLabel')).fill(words);
  await page.getByRole('button', { name: t('restore.find') }).click();
  await expect(page.getByRole('heading', { name: t('restore.askQr') })).toBeFocused();
  await expect(page.getByText(t('restore.askQrText', { n: lessons }))).toBeVisible();
  expect(await deviceLessons(page)).toEqual({}); // nothing yet: the learner says yes first
  await page.getByRole('button', { name: t('restore.askYes') }).click();
  await expect(page.getByRole('status')).toHaveText(t('restore.found'));
}

test('word code: print on one device, type the words (without accents) on another; the ticks come too', async ({ page, browser }) => {
  const [task] = await tasksOf(page, 'lessons/00-how-to-use/', 1);
  await page.goto(`lessons/00-how-to-use/1/`);
  await tick(page, `lessons/00-how-to-use/${task}/`);
  await page.goto(`lessons/00-how-to-use/done/`);
  // Opening the card page sends nothing: the words (a copy on the server) only on a press.
  const toBackend: string[] = [];
  const sent: string[] = [];
  page.on('request', (r) => {
    if (!r.url().startsWith(backend)) return;
    toBackend.push(`${r.method()} ${r.url()}`);
    if (r.method() === 'POST') sent.push(r.postDataJSON()?.card);
  });
  await page.goto(`card/`);
  await expect(page.locator('[data-qr] svg')).toBeVisible();
  // "Sends nothing" needs a window to watch, not a fixed pause: Playwright's network idle (no
  // request open for half a second after the page loaded) waits as long as the page's scripts keep
  // fetching, so a request they start while loading or drawing the card is counted, however slow
  // the machine. One page only, with its own time limit (it can hang under heavy load:
  // tests/e2e/privacy.spec.ts counts requests itself for many pages).
  await page.waitForLoadState('networkidle', { timeout: 15_000 });
  expect(toBackend).toEqual([]);
  await expect(page.locator('[data-word-code]')).toBeHidden();
  await page.getByRole('button', { name: t('card.wordMake') }).click();
  const words = page.locator('[data-word-code]');
  await expect(words).toHaveAttribute('data-code', WORD_CODE);
  const shown = await words.innerText();
  const code = (await words.getAttribute('data-code'))!;

  expect(toBackend).toEqual([`POST ${backend}/api/ss/snapshot`]);
  // Only the tick goes to the server: not the steps opened, not the end reached with tasks left
  // (finding 14 of the 2026-12-20 review, the 2026-12-21 recheck). The square code keeps them
  // (step 1, the task and the step its Continue key went on to: "1,4-5").
  expect(sent).toEqual([expect.stringMatching(new RegExp(`^v4~m\\d+~0=\\.${task}$`))]);
  expect(await page.locator('[data-card]').getAttribute('data-restore')).toMatch(new RegExp(`~0=1(-\\d+)?(,\\d+(-\\d+)?)*\\.${task}!$`));

  // Reload: same progress → same words, shown at once (no new copy on the server).
  await page.reload();
  await expect(words).toHaveAttribute('data-code', code);
  await expect(page.getByRole('button', { name: t('card.wordMake') })).toBeHidden();
  expect(toBackend).toHaveLength(1);

  const other = await browser.newContext();
  const b = await other.newPage();
  await b.goto(`restore/`);
  // Typed loosely: capitals, no accents, extra spaces.
  const typed = shown.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/ /g, '  ');
  await typeWords(b, typed, 1);
  // The tick comes; the end with tasks left and the steps opened stayed on the first device.
  expect((await deviceLessons(b))['00-how-to-use']).toMatchObject({ seenSteps: [], doneSteps: [task] });
  expect((await deviceLessons(b))['00-how-to-use']?.finishedAt).toBeUndefined();

  await b.getByLabel(t('restore.wordLabel')).fill('nothing here at all 11');
  await b.getByRole('button', { name: t('restore.find') }).click();
  await expect(b.locator('#words-error')).toHaveText(t('restore.notFound'));
  await other.close();
});

test('word code in Greek letters: made, kept by the server and found again, typed in capitals without accents', async ({ browser }) => {
  // A Greek fork's word list (content/el/words.txt), in place of this site's: the page's own data.
  const greek = ['μήλο', 'γάτα', 'ήλιος', 'θάλασσα', 'βουνό', 'ψωμί', 'δέντρο', 'φεγγάρι'];
  // Swapped in the page before its script reads it (a response made up by page.route would count
  // as a public page, and Chrome then blocks its calls to the backend on 127.0.0.1). The site's
  // Trusted Types rule refuses the swap itself, so this one device skips the page's CSP.
  const maker = await browser.newContext({ bypassCSP: true });
  const page = await maker.newPage();
  await page.addInitScript((words) => {
    new MutationObserver((_, observer) => {
      const data = document.getElementById('card-data');
      try {
        data!.textContent = JSON.stringify({ ...JSON.parse(data!.textContent!), words });
        observer.disconnect();
      } catch {
        // not there yet, or not all of it yet
      }
    }).observe(document, { childList: true, subtree: true, characterData: true });
  }, greek);
  const task = await tickFirstTask(page, 'lessons/00-how-to-use/');
  await page.goto(`card/`);
  await page.getByRole('button', { name: t('card.wordMake') }).click();
  const words = page.locator('[data-word-code]');
  await expect(words).toHaveAttribute('data-code', WORD_CODE);
  const code = (await words.getAttribute('data-code'))!;
  const folded = greek.map((w) =>
    w
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/ς/g, 'σ'),
  );
  expect(
    code
      .split('-')
      .slice(0, 3)
      .every((w) => folded.includes(w)),
    code,
  ).toBe(true);
  const shown = await words.innerText(); // with the language's own letters: "μήλο γάτα ήλιος 42"
  expect(
    shown
      .split(' ')
      .slice(0, 3)
      .every((w) => greek.includes(w)),
    shown,
  ).toBe(true);

  const other = await browser.newContext();
  const b = await other.newPage();
  await b.goto(`restore/`);
  await typeWords(
    b,
    shown
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toUpperCase(),
    1,
  );
  expect((await deviceLessons(b))['00-how-to-use']?.doneSteps).toEqual([task]);
  await other.close();
  await maker.close();
});

test('word code for a learner with many lessons: 70 lessons of 8 steps fit (the QR text, not a copy of everything)', async ({
  page,
  browser,
}) => {
  const first = await tickFirstTask(page, 'lessons/00-how-to-use/');
  const second = await tickFirstTask(page, 'lessons/01-email/');
  await addLessons(page, 70, 8); // as JSON about 9 KB: more than a word code once held
  await page.goto(`card/`);
  await page.getByRole('button', { name: t('card.wordMake') }).click();
  const words = page.locator('[data-word-code]');
  await expect(words).toHaveAttribute('data-code', WORD_CODE);
  const shown = await words.innerText();

  const other = await browser.newContext();
  const b = await other.newPage();
  await b.goto(`restore/`);
  await typeWords(b, shown, 2); // the lessons of this site on the card
  const lessons = await deviceLessons(b);
  expect(lessons['00-how-to-use']?.doneSteps).toEqual([first]);
  expect(lessons['01-email']?.doneSteps).toEqual([second]);
  await other.close();
});

test('words kept before the server kept the card text still restore', async ({ browser }) => {
  const other = await browser.newContext();
  const b = await other.newPage();
  // What an older backend stored: the progress itself, every date the day the card was made.
  const day = '2026-12-01T00:00:00.000Z';
  const kept = {
    version: 1,
    updatedAt: day,
    lessons: { '00-how-to-use': { seenSteps: [1, 2], finishedAt: day, updatedAt: day }, '01-email': { seenSteps: [1], updatedAt: day } },
  };
  await b.route(`${backend}/api/ss/snapshot/find`, async (route) => {
    const response = await route.fetch(); // the real answer (404: no such words), for its headers
    await route.fulfill({ response, status: 200, contentType: 'application/json', body: JSON.stringify(kept) });
  });
  await b.goto(`restore/`);
  await typeWords(b, 'obuolys kate saule 42', 2);
  const lessons = await deviceLessons(b);
  expect(lessons['00-how-to-use']?.finishedAt).toBeTruthy();
  expect(lessons['01-email']?.seenSteps).toEqual([1]);
  await other.close();
});

test('a backend from before the card text: the words fail with the plain message, the square code stays', async ({ page }) => {
  await tickFirstTask(page, 'lessons/00-how-to-use/');
  // An older backend answers a card text with 400 "progress" (it wants the progress itself).
  await page.route(`${backend}/api/ss/snapshot`, async (route) => {
    if (route.request().method() !== 'POST') return route.continue();
    const response = await route.fetch({ postData: JSON.stringify({ code: 'not a code' }) }); // stores nothing
    await route.fulfill({ response, status: 400, contentType: 'application/json', body: JSON.stringify({ reason: 'progress' }) });
  });
  await page.goto(`card/`);
  await page.getByRole('button', { name: t('card.wordMake') }).click();
  await expect(page.locator('[data-word-code]')).toHaveText(t('card.wordFailed'));
  await expect(page.locator('[data-qr] svg')).toBeVisible();
  await expect(page.getByRole('button', { name: t('card.wordMake') })).toBeEnabled();
});
