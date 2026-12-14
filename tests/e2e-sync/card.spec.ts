/** Printable card with the backend on: a word code typed on another device restores progress. */
import { expect, test } from '@playwright/test';
import { backend, deviceLessons, t } from './helpers';

test('word code: print on one device, type the words (without accents) on another', async ({ page, browser }) => {
  await page.goto(`lessons/00-how-to-use/1/`);
  await page.goto(`lessons/00-how-to-use/done/`);
  // Opening the card page sends nothing: the words (a copy on the server) only on a press.
  const toBackend: string[] = [];
  page.on('request', (r) => {
    if (r.url().startsWith(backend)) toBackend.push(`${r.method()} ${r.url()}`);
  });
  await page.goto(`card/`);
  await expect(page.locator('[data-qr] svg')).toBeVisible();
  await page.waitForTimeout(500);
  expect(toBackend).toEqual([]);
  await expect(page.locator('[data-word-code]')).toBeHidden();
  await page.getByRole('button', { name: t('card.wordMake') }).click();
  const words = page.locator('[data-word-code]');
  await expect(words).toHaveAttribute('data-code', /^[a-z]+(-[a-z]+){2}-\d{2}$/);
  const shown = await words.innerText();
  const code = (await words.getAttribute('data-code'))!;

  expect(toBackend).toEqual([`POST ${backend}/api/ss/snapshot`]);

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
  await b.getByLabel(t('restore.wordLabel')).fill(typed);
  await b.getByRole('button', { name: t('restore.find') }).click();
  await expect(b.getByRole('status')).toHaveText(t('restore.found'));
  expect((await deviceLessons(b))['00-how-to-use']?.finishedAt).toBeTruthy();

  await b.getByLabel(t('restore.wordLabel')).fill('nothing here at all 11');
  await b.getByRole('button', { name: t('restore.find') }).click();
  await expect(b.locator('#words-error')).toHaveText(t('restore.notFound'));
  await other.close();
});
