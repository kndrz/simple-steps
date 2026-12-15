/**
 * "Explain it simply": a plain key under a lesson's short version (and under a step) opens the
 * same idea as a drawing and a few everyday lines. A dialog with JavaScript, a <details> without.
 * Closed on every visit; nothing is remembered.
 */
import { expect, test, type Page } from '@playwright/test';
import { config, explainPages, t } from './helpers';

const explain = explainPages();
const openKey = { name: t('explain.open') };
const closeKey = { name: t('explain.close') };

test.beforeEach(() => {
  test.skip(!explain.cover, 'no lesson of this site has an explanation (explain: in its front matter)');
});

const dialogOf = (page: Page) => page.getByRole('dialog', { name: t('explain.title') });

test('the key is a plain one under the short version; the explanation is closed until asked for', async ({ page }) => {
  await page.goto(explain.cover!);
  const key = page.getByRole('button', openKey);
  await expect(key).toBeVisible();
  await expect(key).toHaveClass(/button-secondary/); // the one amber key stays "Show me step by step"
  expect((await key.boundingBox())!.height).toBeGreaterThanOrEqual(64);
  await expect(page.locator('.short').getByRole('button', openKey)).toHaveCount(1);
  await expect(dialogOf(page)).toBeHidden();
  await expect(page.locator('.explain-drawing')).toBeHidden();
});

test('opens a dialog: a drawing with a description and 2 to 4 lines; focus goes in and comes back', async ({ page }) => {
  await page.goto(explain.cover!);
  const key = page.getByRole('button', openKey);
  await key.click();
  const dialog = dialogOf(page);
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('heading', { name: t('explain.title') })).toBeFocused();

  const drawing = dialog.getByRole('img');
  await expect(drawing).toHaveAttribute('alt', /\S{3,}/);
  await expect(drawing).toHaveAttribute('src', /\/media\/shared\/.+\.svg$/);
  expect(await drawing.evaluate((img: HTMLImageElement) => img.decode().then(() => img.naturalWidth))).toBeGreaterThan(0);
  const lines = await dialog.locator('.explain-lines p').count();
  expect(lines).toBeGreaterThanOrEqual(2);
  expect(lines).toBeLessThanOrEqual(4);

  // The Close key: big, in sight, and focus returns to the key that opened the explanation.
  const close = dialog.getByRole('button', closeKey);
  await expect(close).toBeInViewport({ ratio: 1 });
  expect((await close.boundingBox())!.height).toBeGreaterThanOrEqual(64);
  await close.click();
  await expect(dialog).toBeHidden();
  await expect(key).toBeFocused();

  // Escape closes it too.
  await key.click();
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(key).toBeFocused();
});

test('keyboard: Enter opens it, Tab stays inside it', async ({ page }) => {
  await page.goto(explain.cover!);
  const key = page.getByRole('button', openKey);
  await key.focus();
  await page.keyboard.press('Enter');
  const dialog = dialogOf(page);
  await expect(dialog).toBeVisible();
  for (let i = 0; i < 4; i++) {
    await page.keyboard.press('Tab');
    // Focus is in the dialog, or on the browser's own bar (the page behind is never reached).
    const where = await page.evaluate(() => {
      const el = document.activeElement;
      return !el || el === document.body ? 'outside the page' : el.closest('dialog') ? 'dialog' : `behind: ${el.tagName}`;
    });
    expect(['dialog', 'outside the page']).toContain(where);
  }
  await expect(dialog.getByRole('button', closeKey)).toBeVisible();
});

test('a press beside the explanation closes it; the page behind does not scroll while it is open', async ({ page }, info) => {
  test.skip(info.project.name === 'phone', 'on a phone the sheet fills the screen: there is no "beside"');
  await page.goto(explain.cover!);
  await page.getByRole('button', openKey).click();
  const dialog = dialogOf(page);
  await expect(dialog).toBeVisible();
  await expect(page.locator('html')).toHaveClass(/dialog-open/);
  await page.mouse.click(8, 8);
  await expect(dialog).toBeHidden();
  await expect(page.locator('html')).not.toHaveClass(/dialog-open/);
});

test('nothing is remembered: closed again after a reload, nothing stored', async ({ page }) => {
  await page.goto(explain.cover!);
  const stored = () => page.evaluate(() => JSON.stringify([{ ...localStorage }, { ...sessionStorage }]));
  const before = await stored();
  await page.getByRole('button', openKey).click();
  await expect(dialogOf(page)).toBeVisible();
  expect(await stored()).toBe(before);
  await page.reload();
  await expect(page.getByRole('button', openKey)).toBeVisible();
  await expect(dialogOf(page)).toBeHidden();
});

test('a step can have its own explanation, opened the same way', async ({ page }) => {
  test.skip(!explain.step, 'no step of this site has an explanation');
  await page.goto(explain.step!);
  const key = page.getByRole('button', openKey);
  await expect(key).toHaveCount(1);
  await key.click();
  const dialog = dialogOf(page);
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('img')).toHaveAccessibleName(/\S{3,}/); // a drawing's alt, or a diagram's name
  await dialog.getByRole('button', closeKey).click();
  await expect(dialog).toBeHidden();
  await expect(key).toBeFocused();
  // Back and Next are where they always are.
  await expect(
    page.getByRole('link', { name: t('player.next'), exact: true }).or(page.getByRole('link', { name: t('player.finish'), exact: true })),
  ).toBeVisible();
});

test('a diagram of the kit: drawn in the page, named, wordless, and it builds up once in reading order', async ({ page }) => {
  test.skip(!explain.diagram, 'no explanation of this site is a diagram');
  await page.goto(explain.diagram!);
  await page.getByRole('button', openKey).click();
  const dialog = dialogOf(page);
  const diagram = dialog.locator('svg.explain-drawing.diagram');
  await expect(diagram).toBeVisible();
  await expect(diagram).toHaveAttribute('role', 'img');
  await expect(diagram).toHaveAccessibleName(/\S{3,}/);
  expect(await diagram.evaluate((svg) => svg.querySelectorAll('text, image, a, foreignObject').length)).toBe(0);
  // As wide as the sheet allows, never wider than the screen.
  const box = (await diagram.boundingBox())!;
  expect(box.x + box.width).toBeLessThanOrEqual(page.viewportSize()!.width + 1);
  // Part after part, 70 ms apart, all there within 0.8 s (a shorthand must not wipe the delays).
  const timing = await diagram.evaluate((svg) =>
    [...svg.querySelectorAll('.dg-in')].map((g) => {
      const t = g.getAnimations()[0]?.effect?.getComputedTiming();
      const turn = Number(g.getAttribute('class')?.match(/dg-t(\d)/)?.[1]);
      return { turn, delay: Number(t?.delay ?? -1), end: Number(t?.endTime ?? -1) };
    }),
  );
  expect(new Set(timing.map((t) => t.turn)).size).toBeGreaterThanOrEqual(2);
  expect(timing.map((t) => t.delay)).toEqual(timing.map((t) => (t.turn - 1) * 70));
  expect(Math.max(...timing.map((t) => t.end))).toBeLessThanOrEqual(800);
  // In the dark theme the page gives it the dark plate of the drawn scenes.
  await page.emulateMedia({ colorScheme: 'dark' });
  expect(await diagram.locator('.f-plate').evaluate((r) => getComputedStyle(r).fill)).toBe('rgb(34, 34, 33)');
});

test('the drawing follows the theme: its own light background, a dark one in the dark theme', async ({ browser }) => {
  const plate = async (colorScheme: 'light' | 'dark') => {
    const context = await browser.newContext({ colorScheme, baseURL: test.info().project.use.baseURL });
    const page = await context.newPage();
    await page.goto(explain.cover!);
    await page.getByRole('button', openKey).click();
    const img = dialogOf(page).getByRole('img');
    await expect(img).toBeVisible();
    // The colour in the drawing's top left corner, read from the picture itself.
    const rgb = await img.evaluate(async (el: HTMLImageElement) => {
      await el.decode();
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 8;
      const ctx = canvas.getContext('2d')!;
      ctx.drawImage(el, 0, 0, el.naturalWidth, el.naturalHeight);
      return [...ctx.getImageData(2, 2, 1, 1).data.slice(0, 3)];
    });
    await context.close();
    return rgb.reduce((a, b) => a + b, 0) / 3;
  };
  expect(await plate('light')).toBeGreaterThan(200);
  expect(await plate('dark')).toBeLessThan(80);
});

test('the same drawing in every language', async ({ page }) => {
  test.skip(config.locales.length < 2, 'one language only');
  const srcs: string[] = [];
  for (const l of config.locales) {
    const html = await page.request.get(l === config.defaultLocale ? explain.cover! : `${l}/${explain.cover}`).then((r) => r.text());
    srcs.push(html.match(/class="explain-drawing" src="[^"]*?(media\/shared\/[^"]+)"/)?.[1] ?? `none in ${l}`);
  }
  expect(new Set(srcs).size, srcs.join(', ')).toBe(1);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('the key unfolds the explanation under it, and folds it again', async ({ page }) => {
    await page.goto(explain.cover!);
    const key = page.locator('details[data-explain] > summary');
    await expect(key).toHaveText(t('explain.open'));
    expect((await key.boundingBox())!.height).toBeGreaterThanOrEqual(64);
    const drawing = page.locator('.explain-drawing');
    await expect(drawing).toBeHidden();
    await key.click();
    await expect(drawing).toBeVisible();
    await expect(page.getByRole('heading', { name: t('explain.title') })).toBeVisible();
    expect(await page.locator('.explain-lines p').count()).toBeGreaterThanOrEqual(2);
    // No Close key that could not work: the same key folds it.
    await expect(page.getByRole('button', closeKey)).toBeHidden();
    expect(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1)).toBe(false);
    await key.click();
    await expect(drawing).toBeHidden();
  });
});
