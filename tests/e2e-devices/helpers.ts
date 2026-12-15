/**
 * For the browser tests of lessons with steps per device (scripts/devices-e2e.mjs). The test
 * lessons (tests/fixtures/devices/): 900-device-test has six step entries, step 4 for iPhone only
 * and step 5 for Android only; 901-device-test-next comes right after it in the walking order.
 */
import { readFileSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { config } from '../e2e/helpers';

export { config, root, scrollsSideways, storedProgress, t } from '../e2e/helpers';

export const lesson = 'lessons/900-device-test/';
export const nextLesson = 'lessons/901-device-test-next/';
/** The step numbers each device follows (their place in the lesson's steps). */
export const steps = { android: [1, 2, 3, 5, 6], iphone: [1, 2, 3, 4, 6] } as const;

/** Mark steps as seen the way a learner does: open them (the player marks the step it shows). */
export async function visit(page: Page, device: keyof typeof steps, numbers: readonly number[]) {
  for (const n of numbers) {
    await page.goto(`${lesson}${device}/${n}/`);
    await page.waitForFunction(
      ([key, id, step]) => {
        const state = JSON.parse(localStorage.getItem(key) ?? 'null');
        return state?.progress?.[state.activeProfileId]?.lessons?.[id]?.seenSteps?.includes(step) ?? false;
      },
      [`${config.siteId}:progress:v1`, '900-device-test', n] as const,
    );
  }
}

/** axe (WCAG 2.0-2.2 A/AA): the serious and critical findings. */
export async function axe(page: Page): Promise<string[]> {
  const result = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
    .analyze();
  return result.violations
    .filter((v) => v.impact === 'serious' || v.impact === 'critical')
    .map((v) => `${v.id}: ${v.help} (${v.nodes.map((n) => n.target.join(' ')).join(', ')})`);
}

/** Rows of the allow-list table in docs/SECURITY-MODEL.md (as tests/e2e/privacy.spec.ts reads it). */
export function allowList(sync: boolean): { local: string[]; session: string[] } {
  const doc = readFileSync('docs/SECURITY-MODEL.md', 'utf8');
  const rows = [...doc.matchAll(/^\| `(localStorage|sessionStorage)` \| `<siteId>:([^`]+)` \|.*\| (always|sync) \|$/gm)];
  const keys = (area: string) => rows.filter((r) => r[1] === area && (r[3] === 'always' || sync)).map((r) => `${config.siteId}:${r[2]}`);
  return { local: keys('localStorage'), session: keys('sessionStorage') };
}
