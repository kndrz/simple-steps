/** The words around an email address (src/lib/email-copy.ts, locales › email.*). */
import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { emailCopyHtml, emailHintHtml, emailWords, isEmailAddress, plainEmails } from '../../src/lib/email-copy';

const locales = readdirSync('locales').filter((f) => f.endsWith('.json'));

describe('email address words in every language', () => {
  for (const file of locales) {
    const email = JSON.parse(readFileSync(`locales/${file}`, 'utf8')).email;

    it(`${file}: the line under the address names the key by its own word`, () => {
      expect(email.hint, file).toContain(email.copy);
      expect(email.hintNoJs, file).not.toContain(email.copy);
    });

    it(`${file}: the key's name for screen readers starts with its visible word and holds the address`, () => {
      // WCAG 2.5.3: a voice user says the word they see.
      expect(email.copyName.startsWith(email.copy), file).toBe(true);
      expect(email.copyName, file).toContain('{address}');
    });
  }
});

describe('emailCopyHtml', () => {
  const html = emailCopyHtml(
    'a@example.org',
    emailWords((k) => (k === 'email.copyName' ? 'Copy {address}' : k)),
  );

  it('fills the address into the key name; the key waits hidden for the script', () => {
    expect(html).toContain('aria-label="Copy a@example.org"');
    expect(html).toMatch(/<button [^>]*\shidden>/);
    expect(html).toContain('aria-live="polite"');
    expect(html).not.toContain('role="status"');
  });

  it('knows a plain address from anything else', () => {
    expect(isEmailAddress('a.b+c@mail.example.org')).toBe(true);
    for (const bad of ['a@b', 'a b@c.d', 'a@b.c?subject=x', '<a@b.c>', '']) expect(isEmailAddress(bad), bad).toBe(false);
  });
});

describe('plainEmails', () => {
  it('leaves an example message its address as plain words: no link, no key, no line under it (lesson 51 step 1)', () => {
    const words = emailWords((k) => (k === 'email.copyName' ? 'Copy {address}' : k));
    const html = `<p>Send it to ${emailCopyHtml('rasa@imone.example', words)} today.</p>\n${emailHintHtml(words)}\n`;
    expect(plainEmails(html)).toBe('<p>Send it to rasa@<wbr>imone.<wbr>example today.</p>\n');
  });
});
