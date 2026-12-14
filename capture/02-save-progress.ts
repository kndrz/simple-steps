/**
 * Lesson 2, "Save your progress": this site only. What exists today is progress kept on the
 * device (lessons marked Done, "Continue" on the home page). The sign-in screens with the
 * 6-digit code come with the backend (features.progressSync); until then step 2 gets a
 * "picture coming" placeholder. When they land, add their shots below (same pattern).
 */
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import type { Capture } from './lib/session.ts';

export default async function capture(cap: Capture) {
  const page = await cap.page();
  // Some progress first: lesson 0 opened and finished.
  const guide = (step: string) => cap.pageUrl('lessons', '00-how-to-use', step);
  for (const step of ['1', '2', '3', 'done']) {
    await page.goto(guide(step));
    await page.waitForLoadState('networkidle');
  }

  // 1. Your progress: the lesson you finished says Done, the next one is marked for you.
  await page.goto(cap.pageUrl('lessons'));
  await page.waitForLoadState('networkidle');
  const done = page
    .locator('.lesson-card')
    .filter({ has: page.locator('[data-done]:visible') })
    .first();
  await cap.shot(page, '1', [{ target: done, arrow: 'top' }]);

  // For the lessons: home remembers where you stopped.
  await page.goto(cap.pageUrl());
  await page.waitForLoadState('networkidle');
  await cap.shot(page, 'progress-home', [{ target: page.locator('[data-start]'), arrow: 'right' }]);

  // 2. Typing the code from the email: needs the sign-in screens.
  const config = parse(readFileSync(process.env.SITE_CONFIG || 'site.config.yaml', 'utf8'));
  if (!config.features?.progressSync) {
    await cap.placeholder('2', 'the sign-in screen is not built yet: features.progressSync is off');
  } else {
    throw new Error('progressSync is on: add the sign-in shots to capture/02-save-progress.ts');
  }
}
