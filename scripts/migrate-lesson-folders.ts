#!/usr/bin/env node
/**
 * One-time upgrade for forks and branches from before 0.2: moves every
 * content/<lang>/lessons/<id>.md to content/<lang>/lessons/<id>/index.md (with `git mv` when the
 * folder is a git checkout, so history follows) and adds `status: published` where no status is set.
 *
 *   npm run migrate:lesson-folders
 *
 * Safe to run twice: it only touches loose .md files and lessons without a status.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { contentLangs, lessonFile, lessonIds, setFrontMatter, splitFrontMatter } from './lib/lessons.ts';

export function migrateLessonFolders(root = '.'): { moved: string[]; statusAdded: string[] } {
  const moved: string[] = [];
  const statusAdded: string[] = [];
  const inGit = (() => {
    try {
      execFileSync('git', ['rev-parse', '--is-inside-work-tree'], { cwd: root, stdio: 'ignore' });
      return true;
    } catch {
      return false;
    }
  })();
  for (const lang of contentLangs(root)) {
    const dir = join(root, 'content', lang, 'lessons');
    if (!existsSync(dir)) continue;
    for (const name of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
      const id = name.replace(/\.md$/, '');
      const target = lessonFile(lang, id, root);
      if (existsSync(target)) throw new Error(`${target} exists already; move ${join(dir, name)} by hand`);
      mkdirSync(join(dir, id), { recursive: true });
      const tracked = inGit && execOk(['ls-files', '--error-unmatch', join('content', lang, 'lessons', name)], root);
      if (tracked)
        execFileSync('git', ['mv', join('content', lang, 'lessons', name), join('content', lang, 'lessons', id, 'index.md')], {
          cwd: root,
        });
      else renameSync(join(dir, name), target);
      moved.push(`${lang}/${id}`);
    }
    for (const id of lessonIds(lang, root)) {
      const file = lessonFile(lang, id, root);
      const text = readFileSync(file, 'utf8');
      if (/^status:/m.test(splitFrontMatter(text)?.front ?? '')) continue;
      writeFileSync(file, setFrontMatter(text, { status: 'published' }, 'id'));
      statusAdded.push(`${lang}/${id}`);
    }
  }
  return { moved, statusAdded };
}

function execOk(args: string[], cwd: string): boolean {
  try {
    execFileSync('git', args, { cwd, stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { moved, statusAdded } = migrateLessonFolders();
  console.log(`migrate:lesson-folders: ${moved.length} lessons moved into folders, ${statusAdded.length} got status: published`);
}
