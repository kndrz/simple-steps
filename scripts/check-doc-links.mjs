#!/usr/bin/env node
/**
 * Broken relative links in the docs: every Markdown file of the project (README, docs/, .github/ …,
 * not lesson content, licences or ignored folders) is read, and each relative link must point at a file that exists; a #anchor into a .md file must
 * match one of its headings. Part of the gate. Outside links are not checked (offline).
 */
import { markdownFiles, linkProblems } from './lib/doc-links.mjs';

const files = markdownFiles('.');
const problems = files.flatMap((f) => linkProblems(f));
if (problems.length) {
  console.error(`check-doc-links: ${problems.length} broken link(s)\n${problems.join('\n')}`);
  process.exit(1);
}
console.log(`check-doc-links: OK (${files.length} Markdown files)`);
