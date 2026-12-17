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

/**
 * Upstream's own site: the address and languages of site.config.yaml in github.com/kndrz/simple-steps,
 * and its repository on GitHub (owner/name, as GitHub Actions names it in GITHUB_REPOSITORY). Change
 * them here when upstream's change (a new address alone, or a new language alone, still counts as
 * upstream's: see forkTestSkip). The repository is written here, not read from a file a fork edits
 * (package.json, site.config.yaml): a fork that wrote its own name there would make its own CI look
 * like upstream's. tests/unit/fork-steps.test.ts holds it to the README's badge and FORKING.md.
 */
export const UPSTREAM_SITE = { url: 'https://irasmoku.lt', locales: ['lt', 'en'], repo: 'kndrz/simple-steps' };

/**
 * Why the fork test does not run on this tree (one line), or undefined when it must run. It runs
 * docs/FORKING.md on upstream's tree, so it always runs where site.config.yaml is upstream's: the
 * same address, or the same languages (upstream moving to a new address, or adding a language such
 * as Spanish, is still upstream). A fork's config has its own address and its own languages, any of
 * them (es, pt …): the steps were done there already, so the test says so and passes.
 * In upstream's own CI (`repository`, GitHub's GITHUB_REPOSITORY, is upstream's) it never skips,
 * whatever site.config.yaml says: a config changed by mistake there must not switch the test off.
 * @param {{ url?: unknown, locales?: unknown } | null | undefined} config
 * @param {{ url: string, locales: string[], repo: string }} [upstream]
 * @param {string | undefined} [repository] GITHUB_REPOSITORY of the run (owner/name), if any
 * @returns {string | undefined}
 */
export function forkTestSkip(config, upstream = UPSTREAM_SITE, repository = undefined) {
  if (repository && repository.toLowerCase() === upstream.repo.toLowerCase()) return undefined;
  const url = typeof config?.url === 'string' ? config.url.replace(/\/+$/, '') : '';
  const locales = Array.isArray(config?.locales) ? config.locales.map(String) : [];
  const sameLocales = [...locales].sort().join() === [...upstream.locales].sort().join();
  if (!url || url === upstream.url || sameLocales) return undefined;
  return `site.config.yaml is your site's (${url}, ${locales.join(', ')}), not upstream's (${upstream.url}, ${upstream.locales.join(', ')}): this test runs docs/FORKING.md on upstream's tree, and your site has done those steps. Nothing to fix; the rest of the gate checks your site.`;
}

/**
 * The shell commands of the ```bash / ```sh blocks of a Markdown text (or of one of its sections, by
 * heading), as written: comments and blank lines dropped, a line ending in "\" joined with the next.
 * @param {string} markdown
 * @param {string} [section] a heading line, e.g. "## Bring it to your country": only that section
 * @returns {string[]}
 */
export function shellCommands(markdown, section) {
  let text = markdown;
  if (section) {
    // From the heading to the next one of its level or higher (a "# comment" in a code block is no heading).
    const level = section.match(/^#+/)?.[0].length ?? 2;
    const lines = markdown.split('\n');
    const start = lines.indexOf(section);
    if (start < 0) return [];
    let end = start + 1;
    for (let fenced = false; end < lines.length; end++) {
      const line = lines[end] ?? '';
      if (/^ *```/.test(line)) fenced = !fenced;
      else if (!fenced && new RegExp(`^#{1,${level}} `).test(line)) break;
    }
    text = lines.slice(start + 1, end).join('\n');
  }
  const out = [];
  for (const [, body = ''] of text.matchAll(/^ *```(?:bash|sh)\b[^\n]*\n([\s\S]*?)^ *```\s*$/gm)) {
    const lines = body.replace(/\\\n\s*/g, '').split('\n');
    for (const line of lines) {
      const command = line.replace(/(^|\s)#.*$/, '').trim();
      if (command) out.push(command.replace(/\s+/g, ' '));
    }
  }
  return out;
}
