// The commands of docs/FORKING.md that the fork test runs (scripts/fork-test.mjs). A command block
// whose info string is `sh fork-step` (or `sh fork-option`) is one; GitHub shows it as any other
// shell block. Blocks inside a list item are indented: the indent goes, the commands stay as written.

/** The tags the fork test knows: the steps of "The 10 minutes", in order; the doc's optional commands. */
export const FORK_TAGS = ['fork-step', 'fork-option'];

/**
 * Every ```sh fork-… block of a Markdown text, in order: its tag, its commands and the line of its
 * opening fence (1-based, for messages).
 * @param {string} markdown
 * @returns {{ tag: string, code: string, line: number }[]}
 */
export function forkBlocks(markdown) {
  const lines = markdown.split('\n');
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const open = lines[i]?.match(/^( *)```\s*(\S+)\s+(fork-[\w-]+)\s*$/);
    if (!open) continue;
    const [, indent = '', lang, tag = ''] = open;
    const body = [];
    let j = i + 1;
    for (; j < lines.length && !new RegExp(`^${indent}\`\`\`\\s*$`).test(lines[j] ?? ''); j++) {
      body.push((lines[j] ?? '').startsWith(indent) ? (lines[j] ?? '').slice(indent.length) : (lines[j] ?? ''));
    }
    if (j >= lines.length) throw new Error(`line ${i + 1}: the \`\`\`${lang} ${tag} block is never closed`);
    if (lang !== 'sh') throw new Error(`line ${i + 1}: a ${tag} block must be \`\`\`sh (it runs in bash), not \`\`\`${lang}`);
    if (!FORK_TAGS.includes(tag)) throw new Error(`line ${i + 1}: unknown tag "${tag}" (known: ${FORK_TAGS.join(', ')})`);
    out.push({ tag, code: body.join('\n').trim(), line: i + 1 });
    i = j;
  }
  return out;
}
