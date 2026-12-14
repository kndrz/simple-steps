#!/usr/bin/env node
/**
 * Size budget for every picture and video under public/media/ and public/third-party/:
 * pictures (posters too) at most 120 KB, videos at most 2 MB per 30 seconds.
 * Part of the gate. Over budget? Re-run the capture (it compresses to fit), or crop the picture.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { budgetProblems, IMAGE_EXT, VIDEO_EXT } from './lib/media.mjs';
import { walk } from './lib/scan.mjs';

const problems = [];
let count = 0;
for (const dir of ['public/media', 'public/third-party']) {
  if (!existsSync(dir)) continue;
  for (const file of walk(dir)) {
    if (!IMAGE_EXT.test(file) && !VIDEO_EXT.test(file)) continue;
    count++;
    problems.push(...budgetProblems(join(dir, file), readFileSync(join(dir, file))));
  }
}
if (problems.length) {
  console.error(`check-media: ${problems.length} file(s) over budget\n${problems.join('\n')}`);
  process.exit(1);
}
console.log(`check-media: OK (${count} pictures and videos within budget)`);
