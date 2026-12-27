/**
 * Tiny placeholder language for content files, so legal pages and lessons never hardcode
 * an operator, a domain or a site name:
 *   {{operator.name}}                     -> value from the template context
 *   {{#if features.progressSync}}…{{else}}…{{/if}}
 *   {{#unless operator.companyCode}}…{{/unless}}
 * An unknown placeholder fails the build, so a fork can't ship "{{operator.nmae}}".
 * One mark stays as it is: {{country}}, a fact a translator still has to write for their country
 * (docs/LESSONS.md#country-facts). A draft shows it; lessons:check and the build stop a published
 * lesson that still has it.
 * For Markdown/HTML output pass `{ escapeHtml: true }`: values are HTML-escaped, so a config
 * value can never become markup.
 */
export type TemplateContext = Record<string, unknown>;

function lookup(ctx: TemplateContext, path: string): unknown {
  let cur: unknown = ctx;
  for (const part of path.split('.')) {
    if (cur === null || typeof cur !== 'object' || !(part in cur)) return undefined;
    cur = (cur as Record<string, unknown>)[part];
  }
  return cur;
}

const truthy = (v: unknown) => (Array.isArray(v) ? v.length > 0 : Boolean(v));

// Innermost block first: its body contains no other {{#if}}/{{#unless}}.
const BLOCK = /\{\{#(if|unless) ([\w.]+)\}\}((?:(?!\{\{#(?:if|unless) )[\s\S])*?)\{\{\/\1\}\}/;

const HTML_ESCAPES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => HTML_ESCAPES[c] ?? c);

const HTML_UNESCAPES = Object.fromEntries(Object.entries(HTML_ESCAPES).map(([c, e]) => [e, c]));
/** What `escapeHtml` wrote, taken back, and nothing else: `&amp;` is `&` again, `&#9;` stays as typed. */
export const unescapeHtml = (s: string) => s.replace(/&(?:amp|lt|gt|quot|#39);/g, (e) => HTML_UNESCAPES[e] ?? e);
/** Escaped once, also when it already was: a `{{placeholder}}` value is, before Markdown reads the text. */
export const escapeOnce = (s: string) => escapeHtml(unescapeHtml(s));

export function renderTemplate(
  text: string,
  ctx: TemplateContext,
  source = 'content',
  { escapeHtml: escapeValues = false }: { escapeHtml?: boolean } = {},
): string {
  let out = text;
  for (let m = BLOCK.exec(out); m; m = BLOCK.exec(out)) {
    const [whole, kind, path = '', body = ''] = m;
    const value = lookup(ctx, path);
    if (value === undefined) throw new Error(`${source}: unknown placeholder "{{#${kind} ${path}}}"`);
    const [yes, no = ''] = body.split('{{else}}');
    const pick = truthy(value) === (kind === 'if') ? yes : no;
    out = out.slice(0, m.index) + pick + out.slice(m.index + whole.length);
  }
  out = out.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (whole, path: string) => {
    if (path === 'country') return whole;
    const value = lookup(ctx, path);
    if (value === undefined || (typeof value === 'object' && value !== null)) {
      throw new Error(`${source}: unknown placeholder "{{${path}}}"`);
    }
    return escapeValues ? escapeHtml(String(value)) : String(value);
  });
  const left = out.match(/\{\{(?!\s*country\s*\}\})[^}]*\}\}/);
  if (left) throw new Error(`${source}: broken placeholder "${left[0]}"`);
  return out;
}
