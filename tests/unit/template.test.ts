import { describe, expect, it } from 'vitest';
import { emailWords } from '../../src/lib/email-copy';
import { createMarkdown } from '../../src/lib/markdown';
import { renderTemplate } from '../../src/lib/template';

const ctx = { operator: { name: 'Ana', code: '' }, features: { sync: true, off: false }, list: [] };

describe('content placeholders', () => {
  it('fills values', () => {
    expect(renderTemplate('By {{operator.name}}.', ctx)).toBe('By Ana.');
    expect(renderTemplate('By {{ operator.name }}.', ctx)).toBe('By Ana.');
  });
  it('if / else / unless', () => {
    expect(renderTemplate('{{#if features.sync}}A{{else}}B{{/if}}', ctx)).toBe('A');
    expect(renderTemplate('{{#if features.off}}A{{else}}B{{/if}}', ctx)).toBe('B');
    expect(renderTemplate('{{#if operator.code}}X{{/if}}', ctx)).toBe('');
    expect(renderTemplate('{{#unless operator.code}}none{{/unless}}', ctx)).toBe('none');
  });
  it('nested blocks', () => {
    expect(renderTemplate('{{#if features.sync}}a{{#if features.off}}b{{/if}}c{{/if}}', ctx)).toBe('ac');
  });
  it('fails on unknown or broken placeholders', () => {
    expect(() => renderTemplate('{{operator.nmae}}', ctx, 'x.md')).toThrow(/x\.md: unknown placeholder/);
    expect(() => renderTemplate('{{#if nope}}a{{/if}}', ctx)).toThrow(/unknown placeholder/);
    expect(() => renderTemplate('{{operator}}', ctx)).toThrow(/unknown placeholder/);
    expect(() => renderTemplate('{{#if features.sync}}open', ctx)).toThrow(/broken placeholder/);
  });
  it('leaves {{country}} as it is: a fact still to write, shown in a draft (lessons:check stops it in a published lesson)', () => {
    expect(renderTemplate('Call {{country}} or {{ country }}, by {{operator.name}}.', ctx)).toBe(
      'Call {{country}} or {{ country }}, by Ana.',
    );
  });
});

describe('placeholders in Markdown are HTML-escaped', () => {
  it('a config value can never become markup', () => {
    const evil = { operator: { name: '<a href="https://x">A & B</a>' } };
    expect(renderTemplate('{{operator.name}}', evil, 'x', { escapeHtml: true })).toBe(
      '&lt;a href=&quot;https://x&quot;&gt;A &amp; B&lt;/a&gt;',
    );
    expect(renderTemplate('{{operator.name}}', evil)).toBe('<a href="https://x">A & B</a>');
  });
});

/** The words around an email address: here their keys, so a test sees which one went where. */
const email = emailWords((key) => key);
const markdown = createMarkdown('(opens in a new tab)', email);

describe('Markdown never passes raw HTML', () => {
  it('block and inline HTML come out as text', () => {
    const html = markdown.parse('<a href="https://scam.example">Bank</a>\n\n<meta http-equiv="refresh" content="0">\n\nHi <b>x</b> **y**', {
      async: false,
    });
    expect(html).not.toMatch(/<a |<meta|<b>/);
    expect(html).toContain('&lt;a href=&quot;https://scam.example&quot;&gt;');
    expect(html).toContain('<strong>y</strong>');
  });
});

describe('Markdown: whatever a lesson types, only our own elements come out', () => {
  /** The elements the renderer writes itself; a browser takes any `<` before a letter for a tag. */
  const elements = (html: string) => [...html.matchAll(/<\/?([a-z][^\s/>]*)/gi)].map((m) => m[1]!.toLowerCase());
  const OURS = new Set(['p', 'a', 'svg', 'path', 'span', 'code', 'pre', 'strong', 'em']);

  it.each([
    // marked calls the text after these tags "escaped": printed as it was, it was a live key or redirect.
    "\\`<kbd>\\` <a/class='button'/href='//evil.example/login'>Press here</a/x>",
    "\\`<kbd>\\` <meta/http-equiv='refresh'/content='6;url=//evil.example/login'>",
    'a <code> <i 1>b</i 1>',
    'a <pre> <img/src=//evil.example/x.png>',
    'a <script> <b 1>c',
    '`<b>` <kbd <i 1>',
    '`a <kbd> \n\n <i 1>b` c',
    '<a href="https://evil.example">Bank</a>',
    '[a <kbd>](https://a.example "<i 1>") <i 1>',
  ])('%s', (typed) => {
    for (const html of [markdown.parse(typed, { async: false }), markdown.parseInline(typed, { async: false })]) {
      expect(
        elements(html).filter((e) => !OURS.has(e)),
        html,
      ).toEqual([]);
      expect(html).not.toMatch(/<a[^>]*evil/);
    }
  });

  it('a link to anything but a website, this site, an email or a phone number is its words alone', () => {
    for (const target of [
      '//evil.example/a',
      '/\\\\evil.example',
      '/&#9;/evil.example',
      '</\t/evil.example>',
      'javascript:alert(1)',
      'javascript&colon;alert(1)',
      'data:text/html,x',
      'privacy',
    ]) {
      for (const title of ['', ' "site:new-tab"']) {
        const html = markdown.parseInline(`[the words](${target}${title})`, { async: false });
        // An entity is text: the browser gets it as typed, a path of this site that does not exist.
        if (target.includes('&#9;')) expect(html).toContain('href="/&amp;#9;/evil.example"');
        else expect(html, target).toBe('the words');
      }
    }
    for (const target of ['/lt/privacy/', '#top', 'tel:+37060000000', 'mailto:a@b.example?subject=x']) {
      expect(markdown.parseInline(`[the words](${target})`, { async: false }), target).toBe(`<a href="${target}">the words</a>`);
    }
  });

  it("a site's own value is escaped once: in the text, in a link and its title, in code", () => {
    const ctx = { operator: { name: `Müller & Söhne "O'B" <GmbH>` }, legal: { url: 'https://a.example/x?lang=en&form=1' } };
    const html = (text: string) => markdown.parseInline(renderTemplate(text, ctx, 'x', { escapeHtml: true }), { async: false });
    const once = 'Müller &amp; Söhne &quot;O&#39;B&quot; &lt;GmbH&gt;';
    expect(html('Run by {{operator.name}}.')).toBe(`Run by ${once}.`);
    expect(html('`{{operator.name}}`')).toBe(`<code>${once}</code>`);
    expect(html('[the authority]({{legal.url}})')).toContain('<a href="https://a.example/x?lang=en&amp;form=1" target="_blank"');
    expect(html('[x](/lt/ "{{operator.name}}")')).not.toContain('&amp;amp;');
  });
});

describe('Markdown: every outside link opens in a new tab', () => {
  const html = (md: string) => markdown.parse(md, { async: false });

  it('a written link, a bare address and a plain http link get target=_blank, rel=noopener and the words for screen readers', () => {
    for (const md of [
      'Report it ([epolicija.lt](https://www.epolicija.lt)).',
      'See https://example.org/a?b=1&c=2 now.',
      '[old](http://example.org)',
    ]) {
      const out = html(md);
      const tag = out.match(/<a [^>]*>/)?.[0] ?? '';
      expect(tag, md).toContain('target="_blank"');
      expect(tag, md).toContain('rel="noopener"');
      expect(out, md).toContain('<span class="visually-hidden"> (opens in a new tab)</span></a>');
      expect(out, md).toMatch(/<svg class="icon icon-new-tab"[^>]*aria-hidden="true"/);
    }
    expect(html('[x](https://example.org/a?b=1&c=2 "T & U")')).toContain('href="https://example.org/a?b=1&amp;c=2" title="T &amp; U"');
  });

  it("keeps the link's last word and its arrow on one line (lesson 41 step 7 at 320px)", () => {
    expect(html('[Find my phone](https://www.google.com/android/find)')).toContain(
      'Find my <span class="link-end">phone<svg class="icon icon-new-tab"',
    );
    // A long address breaks between its pieces: whole with the arrow it was wider than a 320px phone (lesson 207).
    expect(html('[passwords.google.com](https://passwords.google.com)')).toContain(
      '>passwords.<wbr><span class="link-end">google.com<svg class="icon icon-new-tab"',
    );
    expect(html('[chatgpt.com](https://chatgpt.com)')).toContain('><span class="link-end">chatgpt.com<svg');
  });

  it("the site's own links and anchors stay in the tab, unmarked", () => {
    for (const md of ['[Lesson 2](/lt/pamokos/02-save-progress/)', '[up](#top)']) {
      const out = html(md);
      expect(out, md).toContain('<a href=');
      expect(out, md).not.toMatch(/target=|noopener|visually-hidden|icon-new-tab/);
    }
  });

  it('the words come from the language the renderer is made for, escaped', () => {
    expect(createMarkdown('(atsivers <naujame> skirtuke)', email).parseInline('[a](https://a.example)', { async: false })).toContain(
      '> (atsivers &lt;naujame&gt; skirtuke)</span>',
    );
  });
});

describe('Markdown: every email address comes with its Copy key and the line on how to use it', () => {
  const html = (md: string) => markdown.parse(md, { async: false });
  // The address whole, a line free to end after its @ or a dot (<wbr>, look round 4).
  const key = (address: string) =>
    `<span class="email-copy" data-email-copy><a class="email-address" href="mailto:${address}">${address.replace(/([@.])(?=.)/g, '$1<wbr>')}</a> <button type="button"`;

  it('a mailto: link and a bare address show the whole address, a mailto: link and the key', () => {
    for (const md of [
      'Write [a.b@example.org](mailto:a.b@example.org).',
      'Write a.b@example.org.',
      'Write [to us](mailto:a.b@example.org).',
    ]) {
      const out = html(md);
      expect(out, md).toContain(key('a.b@example.org'));
      expect(out, md).toContain('data-copy-email="a.b@example.org" aria-label="email.copyName"');
      expect(out, md).not.toMatch(/target=|icon-new-tab/);
    }
  });

  it('the line comes once, after the paragraph or at the end of the list item', () => {
    const para = html('Write a@example.org or b@example.org. We answer.\n\nNext.');
    expect(para.match(/data-email-hint/g)).toHaveLength(1);
    expect(para).toMatch(
      /We answer\.<\/p>\n<p class="email-hint" data-email-hint data-js="email\.hint">email\.hintNoJs<\/p>\n<p>Next\.<\/p>/,
    );
    const list = html('- Name: X\n- Email: a@example.org\n- Phone: 1');
    expect(list).toMatch(
      /<li>Email: <span class="email-copy"[\s\S]*<\/span><span class="email-hint" data-email-hint data-js="email\.hint">email\.hintNoJs<\/span><\/li>/,
    );
    expect(list.match(/data-email-hint/g)).toHaveLength(1);
    expect(html('Nothing to copy here.')).not.toContain('email-hint');
  });

  it('the words are escaped', () => {
    const out = createMarkdown(
      'x',
      emailWords((k) => `<${k}> & "q"`),
    ).parse('a@example.org', { async: false });
    expect(out).toContain('aria-label="&lt;email.copyName&gt; &amp; &quot;q&quot;"');
    expect(out).toContain('data-js="&lt;email.hint&gt; &amp; &quot;q&quot;"');
    expect(out).not.toContain('<email.');
  });
});
