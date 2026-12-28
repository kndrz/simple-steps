import { readFileSync } from 'node:fs';
import { expect, type Page } from '@playwright/test';
import { parseConfig } from '../../src/lib/config';
import { formatMessage } from '../../src/lib/strings';
import { STEP_MOVES } from '../../src/lib/progress/moves';

export const config = parseConfig(readFileSync(process.env.SITE_CONFIG!, 'utf8'));
export const lang: string = config.defaultLocale;
export const backend = process.env.SYNC_BACKEND!;
const mailpit = process.env.SYNC_MAILPIT!;
const strings = JSON.parse(readFileSync(`locales/${lang}.json`, 'utf8'));

export function t(key: string, vars: Record<string, string | number> = {}): string {
  const raw = key.split('.').reduce((o: any, k) => o?.[k], strings) as string;
  if (typeof raw !== 'string') throw new Error(`no string ${key}`);
  return formatMessage(lang, raw, vars);
}

let n = 0;
/** A fresh address per test (the per-email limits must not leak between tests). */
export const newEmail = (tag: string) => `${tag}-${Date.now().toString(36)}-${n++}@example.org`;

interface Message {
  ID: string;
  Subject: string;
  To: { Address: string }[];
}

async function messagesTo(email: string): Promise<Message[]> {
  const r = await fetch(`${mailpit}/api/v1/search?query=${encodeURIComponent(`to:"${email}"`)}`);
  return ((await r.json()).messages ?? []) as Message[];
}

/** Wait for the n-th email to this address and return its 6-digit code (from the subject). */
export async function codeFor(email: string, count = 1): Promise<{ code: string; id: string }> {
  let found: Message[] = [];
  await expect
    .poll(
      async () => {
        found = await messagesTo(email);
        return found.length;
      },
      { timeout: 15_000, message: `email to ${email}` },
    )
    .toBeGreaterThanOrEqual(count);
  const newest = found[0]!; // newest first (the poll above waited for it)
  return { code: newest.Subject.match(/\d{6}/)![0], id: newest.ID };
}

export async function message(id: string): Promise<{ Text: string; HTML: string; Subject: string; From: { Name: string } }> {
  return (await fetch(`${mailpit}/api/v1/message/${id}`)).json();
}

export async function deviceLessons(
  page: Page,
): Promise<Record<string, { seenSteps: number[]; doneSteps?: number[]; tickedAt?: Record<string, string>; finishedAt?: string }>> {
  const state = JSON.parse((await page.evaluate((k) => localStorage.getItem(k), `${config.siteId}:progress:v1`)) ?? 'null');
  return state ? (state.progress[state.activeProfileId]?.lessons ?? {}) : {};
}

export async function token(page: Page): Promise<string | null> {
  const all = JSON.parse((await page.evaluate((k) => localStorage.getItem(k), `${config.siteId}:sessions:v1`)) ?? '{}');
  return Object.values(all as Record<string, { token: string }>)[0]?.token ?? null;
}

/** The whole login, as a learner does it: email, code from the mailbox, check. */
export async function logIn(page: Page, email: string, nth = 1) {
  await page.goto(`save/`);
  await page.getByLabel(t('save.emailLabel')).fill(email);
  await page.getByRole('button', { name: t('save.send') }).click();
  await expect(page.getByRole('heading', { name: t('save.codeTitle') })).toBeVisible();
  const { code } = await codeFor(email, nth);
  await page.getByLabel(t('save.codeLabel')).fill(`${code.slice(0, 3)} ${code.slice(3)}`);
  await page.getByRole('button', { name: t('save.check') }).click();
  await expect(page.getByRole('heading', { name: t('save.doneTitle') })).toBeVisible();
}

/**
 * The first steps of a lesson with the "I did it" tick (its tasks), by number, read from the pages
 * without opening them (opening a step marks it seen).
 */
export async function tasksOf(page: Page, lesson: string, count = 2): Promise<number[]> {
  const found: number[] = [];
  for (let n = 1; found.length < count && n < 30; n++) {
    const res = await page.request.get(`${lesson}${n}/`);
    if (!res.ok()) break;
    if ((await res.text()).includes('data-did-it')) found.push(n);
  }
  if (found.length < count) throw new Error(`${lesson} has fewer than ${count} tasks on its shared steps`);
  return found;
}

/** Tick a step as a learner does: its "Continue" key saves the tick and goes on (redesign 2026-12-23: no untick). */
export async function tick(page: Page, path: string) {
  await page.goto(path);
  // Its practice done first (a shortcut): "Continue" ticks a step with one only then (src/scripts/did-it.ts).
  await page.evaluate(() => {
    for (const p of document.querySelectorAll<HTMLElement>('[data-try]')) p.dataset.tryFinished = '';
    for (const box of document.querySelectorAll<HTMLTextAreaElement>('.practice-field textarea')) box.value = `${box.value} ok`;
  });
  await Promise.all([page.waitForURL((u) => !u.pathname.endsWith(path)), page.locator('[data-did-it-next]').click()]);
}

/**
 * Tick the first task of a lesson: what a word code keeps (ticks and finished lessons, never the
 * steps only opened: src/lib/progress/card.ts › forServer). Returns its step number.
 */
export async function tickFirstTask(page: Page, lesson: string): Promise<number> {
  const [task] = await tasksOf(page, lesson, 1);
  await tick(page, `${lesson}${task}/`);
  return task!;
}

/** What the account holds now (GET /api/ss/progress with the device's login key). */
export async function accountLessons(page: Page) {
  const r = await fetch(`${backend}/api/ss/progress?moves=${STEP_MOVES.length}`, { headers: { Authorization: (await token(page))! } });
  return (await r.json()).lessons as Record<string, { seenSteps: number[]; doneSteps?: number[]; finishedAt?: string }>;
}
