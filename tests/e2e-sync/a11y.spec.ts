/** axe + the site's own size rules on the pages that only exist with the backend on, in each of their states. */
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { codeFor, newEmail, t, tickFirstTask } from './helpers';

async function axe(page: Page) {
  const result = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
    .analyze();
  const bad = result.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
  expect(bad.map((v) => `${v.id}: ${v.help} (${v.nodes.map((n) => n.target.join(' ')).join(', ')})`)).toEqual([]);
}

/** Keys ≥ 64px high (small keys 56px), fields ≥ 64px, anything pressable ≥ 48px (docs/DESIGN.md). */
async function bigTargets(page: Page) {
  const targets = page.locator('main .button:visible, main input:visible');
  const n = await targets.count();
  expect(n).toBeGreaterThan(0);
  for (let i = 0; i < n; i++) {
    const el = targets.nth(i);
    const box = (await el.boundingBox())!;
    const small = await el.evaluate((e) => e.classList.contains('button-small'));
    expect(box.height, await el.evaluate((e) => e.outerHTML.slice(0, 80))).toBeGreaterThanOrEqual(small ? 56 : 63.5);
  }
}

test('save page and code step with text twice as big, 320px wide: nothing scrolls sideways', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  const sideways = () =>
    page.evaluate(() => {
      document.documentElement.style.fontSize = '200%';
      return document.documentElement.scrollWidth > document.documentElement.clientWidth + 1;
    });
  await page.goto(`save/`);
  await expect(page.getByLabel(t('save.emailLabel'))).toBeVisible();
  expect(await sideways()).toBe(false);
  await page.getByLabel(t('save.emailLabel')).fill(newEmail('big'));
  await page.getByRole('button', { name: t('save.send') }).click();
  await expect(page.getByLabel(t('save.codeLabel'))).toBeVisible();
  expect(await sideways()).toBe(false);
});

test.describe('dark theme', () => {
  test.use({ colorScheme: 'dark' });
  test('save page, code step and account in the dark theme', async ({ page }) => {
    const email = newEmail('dark');
    await page.goto(`save/`);
    await page.getByRole('button', { name: t('save.send') }).click();
    await axe(page);
    await page.getByLabel(t('save.emailLabel')).fill(email);
    await page.getByRole('button', { name: t('save.send') }).click();
    await expect(page.getByLabel(t('save.codeLabel'))).toBeVisible();
    await axe(page);
  });
});

test('save page: email step, error, code step, account', async ({ page }) => {
  const email = newEmail('a11y');
  await page.goto(`save/`);
  await axe(page);
  await bigTargets(page);
  await page.getByRole('button', { name: t('save.send') }).click(); // empty → error next to the field
  await axe(page);
  await page.getByLabel(t('save.emailLabel')).fill(email);
  await page.getByRole('button', { name: t('save.send') }).click();
  await expect(page.getByLabel(t('save.codeLabel'))).toBeVisible();
  await expect(page.getByLabel(t('save.codeLabel'))).toHaveAttribute('autocomplete', 'one-time-code');
  await expect(page.getByLabel(t('save.codeLabel'))).toHaveAttribute('inputmode', 'numeric');
  await axe(page);
  await bigTargets(page);
  const { code } = await codeFor(email);
  await page.getByLabel(t('save.codeLabel')).fill(code);
  await page.getByRole('button', { name: t('save.check') }).click();
  await expect(page.getByRole('heading', { name: t('save.doneTitle') })).toBeFocused();
  await axe(page);
  await page.goto(`save/`);
  await page.getByRole('button', { name: t('save.deleteAccount') }).click();
  await axe(page);
  await bigTargets(page);
});

test('card with word code and restore with word form', async ({ page }) => {
  await tickFirstTask(page, 'lessons/00-how-to-use/'); // a word code keeps ticks, never steps only opened
  await page.goto(`card/`);
  await axe(page); // before: the offer with its key
  await page.getByRole('button', { name: t('card.wordMake') }).click();
  await expect(page.locator('[data-word-code]')).toHaveAttribute('data-code', /-/);
  await axe(page);
  const words = await page.locator('[data-word-code]').innerText();
  await page.goto(`restore/`);
  await axe(page);
  await bigTargets(page);
  // The question before the words' progress is added: one amber key, "Yes, add it".
  await page.getByLabel(t('restore.wordLabel')).fill(words);
  await page.getByRole('button', { name: t('restore.find') }).click();
  await expect(page.getByRole('heading', { name: t('restore.askQr') })).toBeVisible();
  await expect(page.locator('main .button:visible:not(.button-secondary)')).toHaveCount(1);
  await axe(page);
  await bigTargets(page);
});
