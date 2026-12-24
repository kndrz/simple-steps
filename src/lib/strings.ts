/**
 * UI string files (locales/<lang>.json) as plain data: lookups and key lists. No Vite, no config,
 * so the command-line tools (i18n:status) use the same code as the site.
 */
export type Strings = { [key: string]: string | Strings };

/** A dotted key ("player.next") in a strings file, or undefined. */
export function lookup(strings: Strings | undefined, key: string): string | undefined {
  let cur: string | Strings | undefined = strings;
  for (const part of key.split('.')) {
    if (cur === undefined || typeof cur === 'string') return undefined;
    cur = cur[part];
  }
  return typeof cur === 'string' ? cur : undefined;
}

/** Every key of a strings file, as dotted paths (for the translation checks). */
export function flatKeys(strings: Strings, prefix = ''): string[] {
  return Object.entries(strings).flatMap(([k, v]) => (typeof v === 'string' ? [prefix + k] : flatKeys(v, `${prefix}${k}.`)));
}

/**
 * Fill a UI string's `{name}` slots, and pick its plural form: `{left, plural, one {# more time}
 * other {# more times}}` (the plural part of ICU MessageFormat). The forms are the ones
 * Intl.PluralRules names for the language: English has `one` and `other`, Lithuanian `one`, `few`
 * and `other` (1 kartą, 2 kartus, 10 kartų), Polish `one`, `few`, `many` and `other`. `=0 {…}`
 * matches one number exactly. `#` in a form is the number itself; a form may hold other `{slots}`.
 * A slot whose value is not given stays as it is written, so a missing value shows instead of
 * vanishing. The same function runs on the server (src/lib/i18n.ts › makeT) and in the browser
 * (src/lib/client/ui.ts › fmt). docs/TRANSLATING.md, "Numbers and plural forms".
 */
export function formatMessage(lang: string, text: string, vars: Record<string, string | number> = {}): string {
  let out = '';
  let i = 0;
  while (i < text.length) {
    const open = text.indexOf('{', i);
    if (open < 0) break;
    const close = matchingBrace(text, open);
    if (close < 0) break;
    out += text.slice(i, open);
    const inner = text.slice(open + 1, close);
    const plain = /^(\w+)$/.exec(inner);
    const plural = PLURAL_HEAD.exec(inner);
    if (plain?.[1] !== undefined && plain[1] in vars) out += String(vars[plain[1]]);
    else if (plural?.[1] !== undefined && plural[1] in vars) out += pluralForm(lang, inner.slice(plural[0].length), vars[plural[1]], vars);
    else out += text.slice(open, close + 1);
    i = close + 1;
  }
  return out + text.slice(i);
}

/** The value names a UI string uses, `{name}` and `{name, plural, …}` alike, each once, in order. */
export function messageArgs(text: string): string[] {
  const names: string[] = [];
  const walk = (t: string) => {
    for (const { inner } of braces(t)) {
      const plain = /^(\w+)$/.exec(inner)?.[1];
      const plural = PLURAL_HEAD.exec(inner);
      const name = plain ?? plural?.[1];
      if (name && !names.includes(name)) names.push(name);
      if (plural) for (const form of pluralForms(inner.slice(plural[0].length))) walk(form.text);
    }
  };
  walk(text);
  return names;
}

/** The plural parts of a UI string: the value's name and the forms written for it (`one`, `few`, `=0` …). */
export function pluralParts(text: string): { name: string; forms: string[] }[] {
  return braces(text).flatMap(({ inner }) => {
    const head = PLURAL_HEAD.exec(inner);
    return head?.[1] ? [{ name: head[1], forms: pluralForms(inner.slice(head[0].length)).map((f) => f.key) }] : [];
  });
}

/**
 * The plural forms a whole number can take in `lang` (Intl.PluralRules over 0 to 1000): what a
 * translator must write for a count. Lithuanian `many` is for fractions only, so it is not asked for.
 * `other` is always asked for: ICU MessageFormat needs it, and in Polish or Russian no whole number
 * falls in it (it is for fractions there), so the scan alone would leave it out.
 */
export function pluralFormsFor(lang: string): string[] {
  const rules = new Intl.PluralRules(lang);
  const seen = new Set<string>();
  for (let n = 0; n <= 1000; n++) seen.add(rules.select(n));
  seen.add('other');
  return [...seen];
}

const PLURAL_HEAD = /^\s*(\w+)\s*,\s*plural\s*,/;

function matchingBrace(text: string, open: number): number {
  let depth = 0;
  for (let i = open; i < text.length; i++) {
    if (text[i] === '{') depth++;
    else if (text[i] === '}' && --depth === 0) return i;
  }
  return -1;
}

function braces(text: string): { inner: string }[] {
  const out: { inner: string }[] = [];
  for (let i = text.indexOf('{'); i >= 0; ) {
    const close = matchingBrace(text, i);
    if (close < 0) break;
    out.push({ inner: text.slice(i + 1, close) });
    i = text.indexOf('{', close + 1);
  }
  return out;
}

function pluralForms(body: string): { key: string; text: string }[] {
  const forms: { key: string; text: string }[] = [];
  let i = 0;
  while (i < body.length) {
    const head = /^\s*(=\d+|\w+)\s*\{/.exec(body.slice(i));
    if (!head?.[1]) break;
    const open = i + head[0].length - 1;
    const close = matchingBrace(body, open);
    if (close < 0) break;
    forms.push({ key: head[1], text: body.slice(open + 1, close) });
    i = close + 1;
  }
  return forms;
}

function pluralForm(lang: string, body: string, value: string | number | undefined, vars: Record<string, string | number>): string {
  const n = Number(value);
  const forms = pluralForms(body);
  let category = 'other';
  try {
    category = new Intl.PluralRules(lang).select(n);
  } catch {
    category = n === 1 ? 'one' : 'other';
  }
  const form = forms.find((f) => f.key === `=${n}`) ?? forms.find((f) => f.key === category) ?? forms.find((f) => f.key === 'other');
  // `#` is the number as the language writes it (1 000 in Lithuanian, 1,000 in English).
  let shown = String(value);
  try {
    if (Number.isFinite(n)) shown = new Intl.NumberFormat(lang).format(n);
  } catch {
    /* an unknown language: the number as it came */
  }
  return form ? formatMessage(lang, form.text.replace(/#/g, shown), vars) : shown;
}
