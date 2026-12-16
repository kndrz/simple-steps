/**
 * The screens of a lesson with steps per device pass the same accessibility rules as every other
 * screen (tests/e2e/a11y.spec.ts): axe in the light and the dark theme, text at least 20px,
 * targets at least 48px, nothing scrolls sideways at 320px, nothing is cut off with text twice as
 * big. Checked fresh and with progress (then "Continue from step 5" and "You were here last time"
 * show, the longest labels these screens get).
 */
import { devices, expect, test, type Page } from '@playwright/test';
import { axe, lesson, scrollsSideways, visit } from './helpers';

/** The question, a device's first page, a device step, the question at a step address, the end, the print sheet. */
const screens = [lesson, `${lesson}iphone/`, `${lesson}iphone/4/`, `${lesson}4/`, `${lesson}android/done/`, `${lesson}android/print/`];
const withProgress = (page: Page) => visit(page, 'iphone', [1, 2, 3, 4]);

for (const colorScheme of ['light', 'dark'] as const) {
  test.describe(`axe (${colorScheme})`, () => {
    test.use({ colorScheme });
    for (const path of screens) {
      test(`no serious issues: /${path}`, async ({ page }) => {
        await page.goto(path);
        expect(await page.evaluate((dark) => matchMedia('(prefers-color-scheme: dark)').matches === dark, colorScheme === 'dark')).toBe(
          true,
        );
        expect(await axe(page)).toEqual([]);
      });
    }
    test('no serious issues with progress (Continue, "You were here last time")', async ({ page }) => {
      await withProgress(page);
      for (const path of screens.slice(0, 2)) {
        await page.goto(path);
        expect(await axe(page), path).toEqual([]);
      }
    });
  });
}

test('text is at least 20px, everything pressable at least 48px', async ({ page }) => {
  await withProgress(page);
  for (const path of screens.filter((p) => !p.endsWith('print/'))) {
    await page.goto(path);
    const problems = await page.evaluate(() => {
      const out: string[] = [];
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const el = node.parentElement!;
        if (!node.textContent?.trim() || !el.getClientRects().length || el.closest('script, style, template')) continue;
        const px = parseFloat(getComputedStyle(el).fontSize);
        if (px < 20) out.push(`${px}px: ${node.textContent.trim().slice(0, 40)}`);
      }
      for (const el of document.querySelectorAll<HTMLElement>(
        '.button, .choice, .cover-other a, .cover-level a, .cover-group a, .link-list a, .tick',
      )) {
        if (!el.getClientRects().length || getComputedStyle(el).visibility === 'hidden') continue;
        const r = el.getBoundingClientRect();
        if (r.height < 48 || r.width < 48) out.push(`${Math.round(r.width)}×${Math.round(r.height)}: ${el.innerText.trim().slice(0, 30)}`);
      }
      return out;
    });
    expect(problems, path).toEqual([]);
  }
});

test.describe('small screen (320px wide)', () => {
  test.use({ viewport: { width: 320, height: 568 } });
  test('nothing scrolls sideways, fresh and with progress', async ({ page }) => {
    for (const path of screens) {
      await page.goto(path);
      expect(await scrollsSideways(page), path).toBe(false);
    }
    await withProgress(page);
    for (const path of screens) {
      await page.goto(path);
      expect(await scrollsSideways(page), `${path} (with progress)`).toBe(false);
    }
  });
});

/** Elements wider than the screen or than their own box, at the current text size. */
const cutOff = (page: Page) =>
  page.evaluate(() => {
    const edge = document.documentElement.clientWidth + 1;
    return (
      [...document.querySelectorAll<HTMLElement>('main .button, main .choice, main h1, main h2, main h3, main p, main li, .stone')]
        .filter((el) => el.getClientRects().length > 0)
        // Words left to screen readers on purpose (a 1px box: "Step 3 of 8" on a short screen) are not cut off.
        .filter((el) => el.clientWidth > 1 || el.clientHeight > 1)
        .filter((el) => el.scrollWidth > el.clientWidth + 1 || el.getBoundingClientRect().right > edge)
        .map((el) => el.innerText.trim().slice(0, 30))
    );
  });

test.describe('text twice as big', () => {
  test('desktop at 200% zoom: nothing is cut off or scrolls sideways', async ({ page }) => {
    await page.setViewportSize({ width: 640, height: 450 });
    await withProgress(page);
    for (const path of screens) {
      await page.goto(path);
      expect(await scrollsSideways(page), path).toBe(false);
      expect(await cutOff(page), path).toEqual([]);
    }
  });

  test.describe('phone with its text at 250%', () => {
    const { defaultBrowserType: _, ...phone } = devices['Pixel 7'];
    test.use(phone);
    test('nothing is cut off or scrolls sideways', async ({ page }) => {
      await withProgress(page);
      for (const path of screens) {
        await page.goto(path);
        await page.evaluate(() => (document.documentElement.style.fontSize = '250%'));
        expect(await scrollsSideways(page), path).toBe(false);
        expect(await cutOff(page), path).toEqual([]);
      }
    });
  });
});
