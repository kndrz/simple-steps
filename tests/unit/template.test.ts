import { describe, expect, it } from 'vitest';
import { markdown } from '../../src/lib/markdown';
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
