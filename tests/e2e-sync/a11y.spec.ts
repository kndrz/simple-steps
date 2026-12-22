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

/**
 * The page's state with the text twice as big: what is wrong (sideways scroll, a key's word broken
 * in two: the outside review of look round 3 saw "Tikrint" and "i" on two lines at 320px).
 */
const bigTextProblems = (page: Page) =>
  page.evaluate(() => {
    document.documentElement.style.fontSize = '200%';
    const out: string[] = [];
    if (document.documentElement.scrollWidth > document.documentElement.clientWidth + 1) out.push('the page scrolls sideways');
    for (const key of document.querySelectorAll<HTMLElement>('main .button')) {
      if (!key.getClientRects().length) continue;
      const walk = document.createTreeWalker(key, NodeFilter.SHOW_TEXT);
      for (let node = walk.nextNode(); node; node = walk.nextNode())
        for (const word of (node.textContent ?? '').matchAll(/\S+/g)) {
          const range = document.createRange();
          range.setStart(node, word.index);
          range.setEnd(node, word.index + word[0].length);
          const lines = new Set([...range.getClientRects()].filter((r) => r.width > 0).map((r) => Math.round(r.top)));
          if (lines.size > 1) out.push(`"${word[0]}" broken in two in a key`);
        }
    }
    return out;
  });

test('save page and code step with text twice as big, 320 to 1280px: nothing scrolls sideways, no word of a key broken in two', async ({
  page,
}) => {
  const wrong: string[] = [];
  const widths = [320, 360, 768, 1280];
  // One code sent (the backend limits codes per IP): each width on the same page, one step after the other.
  const every = async (step: string) => {
    for (const width of widths) {
      await page.setViewportSize({ width, height: 700 });
      wrong.push(...(await bigTextProblems(page)).map((w) => `${width}px, ${step}: ${w}`));
    }
  };
  await page.goto(`save/`);
  await expect(page.getByLabel(t('save.emailLabel'))).toBeVisible();
  await every('email');
  await page.getByLabel(t('save.emailLabel')).fill(newEmail('big'));
  await page.getByRole('button', { name: t('save.send') }).click();
  await expect(page.getByLabel(t('save.codeLabel'))).toBeVisible();
  await every('code');
  expect(wrong).toEqual([]);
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
