/**
 * The "messages" practice screen (src/components/practice/MessagesScreen.astro), in every language of
 * the site: a finger at 360px (a press and hold to copy and paste, a short tap that says to hold
 * longer and brings the task back once, the press right after a hold), the keyboard alone (a mistake already in the box to fix),
 * and what the screen shows as it goes (typed words, the pasted message).
 * Found in the built pages, so a fork's own lessons with this screen are tested too.
 */
import { readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';
import { builtPages, scrollsSideways } from './helpers';
import {
  cutOff,
  feedback,
  feedbackText,
  holdFinger,
  input,
  part,
  press,
  ready,
  says,
  type TaskData,
  taskNow,
  tasksOf,
} from './practice-helpers';

const pages = builtPages().filter(
  (p) => /(^|\/)lessons\/[^/]+\/\d+\/$/.test(p) && readFileSync(`dist/${p}index.html`, 'utf8').includes('try-screen-messages'),
);

test.beforeEach(() => {
  test.skip(!pages.length, 'no lesson of this site practises on the messages screen');
});

/** Letters and numbers only, small: how the practice compares typed words (src/lib/practice-match.ts). */
const plain = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, '');

/** The words of a message on the screen (the message the learner copies). */
const messageText = (page: Page, id: string) =>
  page.locator(`[data-try-screen] [data-try-state="chat"] [data-part="${id}"]`).first().innerText();

for (const path of pages) {
  test.describe(path, () => {
    test('a finger at 360px: hold to copy and paste, a short tap says to hold longer, to the end', async ({ page }, info) => {
      test.skip(info.project.name !== 'phone', 'a phone, pressed with a finger');
      await page.setViewportSize({ width: 360, height: 780 });
      await page.goto(path);
      await ready(page);
      const tasks = await tasksOf(page);
      let copied = '';
      for (const [i, task] of tasks.entries()) {
        const target = task.target[0]!;
        if (task.do === 'tap' && task.hold) {
          if (!copied) copied = await messageText(page, target).catch(() => '');
          await press(part(page, target));
          await expect.poll(() => feedbackText(page), `task ${i + 1}: a short tap`).toBe(await says(page, `hold-${i}`));
          await holdFinger(page, part(page, target));
        } else if (task.do === 'tap') {
          // Right after a finger held a part: this press is its own, not that finger's.
          await press(part(page, target));
        } else {
          await input(page).fill(task.accept[0]!);
          // The box on the screen shows the words as they are typed.
          await expect(part(page, target)).toContainText(task.accept[0]!);
          await press(page.locator('form[data-try-type] button[type="submit"]'));
        }
        await expect(feedback(page), `task ${i + 1}: right`).toContainText(await says(page, `right-${i}`));
        expect(await scrollsSideways(page), `task ${i + 1}`).toBe(false);
        expect(await cutOff(page), `task ${i + 1}`).toEqual([]);
      }
      // A short tap is a miss (holding is the skill): each such task comes back once, held this time.
      for (const i of tasks.flatMap((task, i) => (task.do === 'tap' && task.hold ? [i] : []))) {
        await expect(feedback(page)).not.toContainText(await says(page, 'done'));
        const now = await taskNow(page);
        expect(now?.key, `task ${i + 1} comes back`).toMatch(new RegExp(`^v?${i}$`));
        await holdFinger(page, part(page, now!.task.target[0]!));
        await expect(feedback(page), `task ${i + 1} again: right`).toContainText(await says(page, `right-${now!.key}`));
      }
      await expect(feedback(page)).toContainText(await says(page, 'done'));
      // A message copied and pasted: the box (or the message sent) holds its words.
      if (copied) await expect(page.locator('[data-try-screen] [data-try-state]:visible')).toContainText(copied.trim());
    });

    test('the keyboard alone: Tab and Enter press the parts, a mistake in the box is fixed letter by letter', async ({ page }, info) => {
      test.skip(info.project.name !== 'desktop', 'a keyboard');
      await page.goto(path);
      await ready(page);
      const tasks: TaskData[] = await tasksOf(page);
      await page.locator('[data-try-ask]').focus();
      for (const [i, task] of tasks.entries()) {
        if (task.do === 'type') {
          await expect(input(page)).toBeFocused();
          if (task.start) {
            // The box shows the words with the mistake, and the line where letters go stands after them.
            await expect(input(page)).toHaveValue(task.start);
            await expect(part(page, task.target[0]!)).toContainText(task.start);
            expect(await input(page).evaluate((el: HTMLInputElement) => el.selectionStart === el.value.length)).toBe(true);
            let left = task.start;
            const want = plain(task.accept[0]!);
            while (!want.startsWith(plain(left))) {
              await page.keyboard.press('Backspace');
              left = left.slice(0, -1);
            }
            await page.keyboard.type(want.slice(plain(left).length));
          } else await page.keyboard.type(task.accept[0]!);
          await page.keyboard.press('Enter');
        } else {
          const wanted = part(page, task.target[0]!);
          let found = false;
          for (let n = 0; n < 40 && !found; n++) {
            await page.keyboard.press('Tab');
            found = await wanted.evaluate((el) => el === document.activeElement);
          }
          expect(found, `task ${i + 1}: reached by Tab`).toBe(true);
          await page.keyboard.press('Enter');
        }
        await expect(feedback(page), `task ${i + 1}`).toContainText(await says(page, `right-${i}`));
      }
      await expect(feedback(page)).toContainText(await says(page, 'done'));
    });
  });
}
