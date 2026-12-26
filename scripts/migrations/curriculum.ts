#!/usr/bin/env node
/**
 * One-time upgrade to levels, tracks and skills (docs/LESSONS.md), for forks and branches from
 * before them:
 *
 *   npm run migrate -- curriculum
 *
 * For every lesson in every language that has no `teaches:` line yet:
 * - a lesson of this project (by id, table UPSTREAM below) gets its level, track, AI stage,
 *   skills and devices from the table;
 * - any other lesson (a fork's own) gets a new level for its old one (beginner → everyday,
 *   intermediate → confident, advanced → advanced), `group: start` becomes `internet` (the "start"
 *   track is gone) and `teaches: []` is added for its author to fill in.
 * New lines go right after `level:`, in the order ai-stage, teaches, uses, platforms; lists of ids
 * on one line. Comments, text and formatting of everything else stay as they are. Safe to run
 * twice: a lesson that has `teaches:` is done. It changes lessons only: take content/skills.yaml,
 * content/<lang>/levels.yaml, skills.yaml and groups.yaml from upstream (and translate them), then
 * run npm run lessons:check. The summary names tracks a language's groups.yaml still lacks.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { contentLangs, lessonFile, lessonIds, setFrontMatter, splitFrontMatter } from '../lib/lessons.ts';
import { isMain } from '../lib/cli.ts';

interface Tags {
  level: string;
  group: string;
  'ai-stage'?: string;
  teaches: string[];
  uses?: string[];
  platforms?: string[];
}

const assistant = { level: 'confident', group: 'ai', 'ai-stage': 'ask' };
const appSkills = ['ai-account', 'ai-voice', 'ai-privacy-settings'];
const computer = ['windows', 'mac', 'chromebook'];
/** Lesson 0 (where the tabs are) and lessons with a step per device (9, 10, 11, 22): the rest the same everywhere. */
const everyDevice = ['android', 'iphone', ...computer];

/**
 * The lessons of this project: their place in the curriculum (the same in every language).
 * Frozen: a lesson written after this upgrade carries its own tags, so new lessons are not added here.
 */
export const UPSTREAM: Record<string, Tags> = {
  '00-how-to-use': { level: 'start', group: 'internet', teaches: ['this-website'], platforms: everyDevice },
  '01-email': { level: 'everyday', group: 'talk', teaches: ['email-address'] },
  '02-save-progress': { level: 'everyday', group: 'internet', teaches: ['login-code'], uses: ['email-address'] },
  '03-passwords': { level: 'everyday', group: 'safe', teaches: ['strong-password'] },
  '04-scams': { level: 'start', group: 'safe', teaches: ['spot-scam'] },
  '05-first-ai-question': { ...assistant, teaches: ['ask-ai'], uses: ['type-text'], platforms: everyDevice },
  '06-letter-photo': {
    level: 'advanced',
    group: 'life',
    'ai-stage': 'ask',
    teaches: ['ai-photo', 'ai-explain'],
    uses: ['take-photo', 'ask-ai'],
    platforms: ['android', 'iphone'],
  },
  '07-family-message': {
    level: 'advanced',
    group: 'talk',
    'ai-stage': 'create',
    teaches: ['ai-draft'],
    uses: ['copy-paste', 'ask-ai'],
    platforms: everyDevice,
  },
  '08-part-photo': {
    level: 'advanced',
    group: 'work',
    'ai-stage': 'ask',
    teaches: ['ai-photo'],
    uses: ['take-photo', 'ask-ai'],
    platforms: ['android', 'iphone'],
  },
  '09-quote-invoice': {
    level: 'advanced',
    group: 'work',
    'ai-stage': 'create',
    teaches: ['ai-draft'],
    uses: ['copy-paste', 'ask-ai'],
    platforms: everyDevice,
  },
  '10-client-reply': {
    level: 'advanced',
    group: 'work',
    'ai-stage': 'create',
    teaches: ['ai-draft'],
    uses: ['copy-paste', 'ask-ai'],
    platforms: everyDevice,
  },
  '11-explain-document': {
    level: 'advanced',
    group: 'work',
    'ai-stage': 'ask',
    teaches: ['ai-explain'],
    uses: ['ask-ai', 'ai-photo'],
    platforms: everyDevice,
  },
  '12-scam-check': {
    level: 'confident',
    group: 'safe',
    'ai-stage': 'check',
    teaches: ['ai-second-opinion'],
    uses: ['copy-paste', 'ask-ai', 'spot-scam', 'screenshot'],
    platforms: everyDevice,
  },
  '13-what-is-ai': {
    ...assistant,
    'ai-stage': 'understand',
    teaches: ['ai-limits', 'ai-private-data'],
    uses: ['ask-ai'],
    platforms: everyDevice,
  },
  '14-ai-agents': { level: 'advanced', group: 'ai', 'ai-stage': 'delegate', teaches: ['ai-agent'], uses: ['ask-ai', 'ai-limits'] },
  '15-choose-ai': { ...assistant, 'ai-stage': 'understand', teaches: ['choose-ai-app'] },
  '16-chatgpt': { ...assistant, teaches: appSkills, uses: ['email-address'] },
  '17-gemini': { ...assistant, teaches: appSkills, uses: ['email-address'] },
  '18-claude': { ...assistant, teaches: appSkills, uses: ['email-address'] },
  '19-copilot': { ...assistant, teaches: appSkills, uses: ['email-address'] },
  '20-browser-extensions': { level: 'confident', group: 'internet', teaches: ['browser-extension'], platforms: computer },
  '21-ai-in-browser': {
    level: 'advanced',
    group: 'safe',
    'ai-stage': 'check',
    teaches: ['browser-ai'],
    uses: ['ask-ai', 'ai-agent', 'browser-extension'],
    platforms: computer,
  },
  '22-find-a-recipe': { level: 'everyday', group: 'internet', teaches: ['web-search'], platforms: everyDevice },
  '23-type-text': { level: 'start', group: 'device', teaches: ['type-text'], platforms: everyDevice },
  '24-take-photo': { level: 'start', group: 'device', teaches: ['take-photo'], platforms: ['android', 'iphone'] },
  '25-copy-paste': { level: 'start', group: 'device', teaches: ['copy-paste'], platforms: everyDevice },
  '26-buy-cinema-ticket': {
    level: 'confident',
    group: 'life',
    'ai-stage': 'ask',
    teaches: ['buy-ticket'],
    uses: ['web-search', 'email-address', 'ask-ai'],
    platforms: everyDevice,
  },
  '27-bigger-text': { level: 'start', group: 'device', teaches: ['text-size'], platforms: ['android', 'iphone'] },
  '28-ask-ai-screen': {
    level: 'confident',
    group: 'ai',
    'ai-stage': 'ask',
    teaches: ['ask-ai-screen'],
    uses: ['screenshot', 'ask-ai'],
    platforms: ['android', 'iphone', 'windows', 'mac'],
  },
  '29-confirm-on-phone': { level: 'everyday', group: 'services', teaches: ['confirm-on-phone'] },
  '30-fake-ads': { level: 'everyday', group: 'safe', teaches: ['spot-fake-ad'], uses: ['spot-scam'] },
  '31-take-screenshot': { level: 'start', group: 'device', teaches: ['screenshot'], platforms: everyDevice },
  '32-book-doctor': {
    level: 'confident',
    group: 'services',
    teaches: ['book-doctor'],
    uses: ['confirm-on-phone'],
    platforms: ['android', 'iphone'],
  },
  '33-free-space': { level: 'everyday', group: 'device', teaches: ['free-space'], platforms: ['android', 'iphone'] },
  '34-install-app': { level: 'everyday', group: 'device', teaches: ['install-app'], platforms: ['android', 'iphone'] },
  '35-video-call': { level: 'everyday', group: 'talk', teaches: ['video-call'], uses: ['copy-paste'], platforms: ['android', 'iphone'] },
  '36-photo-backup': {
    level: 'confident',
    group: 'device',
    teaches: ['photo-backup'],
    uses: ['email-address'],
    platforms: ['android', 'iphone'],
  },
  '37-connect-wifi': { level: 'everyday', group: 'device', teaches: ['connect-wifi'], platforms: ['android', 'iphone'] },
  '38-check-shop': {
    level: 'confident',
    group: 'safe',
    'ai-stage': 'check',
    teaches: ['check-shop'],
    uses: ['web-search', 'screenshot', 'ask-ai'],
    platforms: everyDevice,
  },
  '39-find-way': { level: 'everyday', group: 'life', teaches: ['find-way'], uses: ['type-text'], platforms: ['android', 'iphone'] },
  '40-translate-photo': {
    level: 'confident',
    group: 'life',
    'ai-stage': 'ask',
    teaches: ['ai-translate'],
    uses: ['take-photo', 'ask-ai'],
    platforms: ['android', 'iphone'],
  },
  '42-save-contact': {
    level: 'everyday',
    group: 'device',
    teaches: ['save-contact'],
    uses: ['type-text'],
    platforms: ['android', 'iphone'],
  },
  '44-scan-qr': { level: 'everyday', group: 'device', teaches: ['scan-qr'], uses: ['take-photo'], platforms: ['android', 'iphone'] },
};

/** The old three levels → the new four (a fork's own lessons). */
export const LEVELS: Record<string, string> = { beginner: 'everyday', intermediate: 'confident', advanced: 'advanced' };

/** Retired tracks → where their lessons go (a fork's own lessons). */
export const TRACKS: Record<string, string> = { start: 'internet' };

/** One lesson file in the new model, or undefined when it has nothing to change (no front matter, or done already). */
export function migrateLesson(text: string, id: string): string | undefined {
  const parts = splitFrontMatter(text);
  if (!parts) return undefined;
  const data = (parse(parts.front) ?? {}) as Record<string, unknown>;
  if ('teaches' in data) return undefined;
  const row = UPSTREAM[id];
  const fields: Record<string, unknown> = {};
  const group = row?.group ?? TRACKS[String(data.group)];
  if (group && group !== data.group) fields.group = group;
  const level = row?.level ?? LEVELS[String(data.level)] ?? data.level;
  if (level !== undefined) fields.level = level;
  if (row?.['ai-stage']) fields['ai-stage'] = row['ai-stage'];
  fields.teaches = row?.teaches ?? [];
  if (row?.uses?.length) fields.uses = row.uses;
  if (row?.platforms?.length) fields.platforms = row.platforms;
  return setFrontMatter(text, fields, 'level', { flow: ['teaches', 'uses', 'platforms'] });
}

export interface MigrateResult {
  /** "lt/01-email" … */
  changed: string[];
  /** Tracks the lessons of a language now use that its groups.yaml lacks. */
  missingTracks: { lang: string; tracks: string[] }[];
}

export function migrateCurriculum(root = '.'): MigrateResult {
  const result: MigrateResult = { changed: [], missingTracks: [] };
  for (const lang of contentLangs(root)) {
    const used = new Set<string>();
    for (const id of lessonIds(lang, root)) {
      const file = lessonFile(lang, id, root);
      const text = readFileSync(file, 'utf8');
      const next = migrateLesson(text, id);
      if (next !== undefined && next !== text) {
        writeFileSync(file, next);
        result.changed.push(`${lang}/${id}`);
      }
      const group = (parse(splitFrontMatter(next ?? text)?.front ?? '') as { group?: unknown } | null)?.group;
      if (typeof group === 'string') used.add(group);
    }
    const groupsFile = join(root, 'content', lang, 'groups.yaml');
    if (!existsSync(groupsFile)) continue;
    const have = ((parse(readFileSync(groupsFile, 'utf8')) as { groups?: { id?: string }[] } | null)?.groups ?? []).map((g) => g.id);
    const missing = [...used].filter((g) => !have.includes(g)).sort();
    if (missing.length) result.missingTracks.push({ lang, tracks: missing });
  }
  return result;
}

/** `npm run migrate -- curriculum` (scripts/migrate.ts). */
export function main() {
  const { changed, missingTracks } = migrateCurriculum();
  console.log(
    `migrate curriculum: ${changed.length} lessons got levels, tracks and skills${changed.length ? ` (${changed.join(', ')})` : ''}`,
  );
  for (const { lang, tracks } of missingTracks) {
    console.log(
      `  content/${lang}/groups.yaml lacks the tracks ${tracks.join(', ')}: take them from upstream's groups.yaml and translate them`,
    );
  }
  console.log('Next: npm run lessons:check (fill in teaches: and uses: of your own lessons; docs/LESSONS.md)');
}

if (isMain(import.meta.url)) main();
