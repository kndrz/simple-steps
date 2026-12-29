/**
 * Walk of lesson 5 step 1 (2026-12-28), a chat with an AI whose answer is written in advance: the answer
 * stays out of sight until Send, one Send after a miss ends the practice (no "Once more: 1 of 1" of the
 * same screen), the note "only an example" stays in view with the answer, and the key is the round
 * arrow-up of AI apps.
 */
import { expect, test } from '@playwright/test';
import { practicePages, tryBlock } from './practice-helpers';

const lesson = () => practicePages().tries.find((p) => /lessons\/0*5-[^/]+\/1\/$/.test(p));

test('the answer waits for Send, even after the 4 s the no-script copy waits', async ({ page }) => {
  const path = lesson();
  test.skip(!path, 'no lesson 5');
  await page.goto(path!);
  await page.waitForTimeout(4500);
  await expect(page.locator('.try-noscript-chat')).toHaveCount(0);
  await expect(page.getByText(/kalkes|limescale/i).locator('visible=true')).toHaveCount(1); // the question only
  await expect(page.locator('[data-part="send"] .icon-ai-send')).toHaveCount(1);
});

test('a miss, then Send: the answer at once, with the note over it in view', async ({ page }) => {
  const path = lesson();
  test.skip(!path, 'no lesson 5');
  await page.goto(path!);
  await page.locator('[data-part="box"]').click(); // a miss
  await page.locator('[data-part="send"]').click();
  await expect(tryBlock(page)).toHaveAttribute('data-try-finished', '');
  const reply = page.locator('[data-try-state]:not([hidden]) .try-reply');
  await expect(reply).toBeInViewport();
  await expect(page.locator('[data-try-state]:not([hidden]) .try-chat-note')).toBeInViewport();
  await expect(page.locator('[data-try-feedback]')).not.toContainText(/1 (iš|of) 1/);
});
