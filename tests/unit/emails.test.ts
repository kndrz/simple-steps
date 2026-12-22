/** Server emails built from content/<lang>/emails/ + site.config.yaml (scripts/build-server.mjs). */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parseConfig } from '../../src/lib/config';
import { buildEmails, EMAILS } from '../../scripts/lib/emails.mjs';

const config = parseConfig(readFileSync('site.config.yaml', 'utf8'));

describe('build-server emails', () => {
  it('has every email in every language, site values filled, runtime ones left', () => {
    const out: any = buildEmails(config);
    expect(out.defaultLocale).toBe(config.defaultLocale);
    expect(out.inactiveAccountMonths).toBe(config.legal.inactiveAccountMonths);
    expect(Object.keys(out.locales).sort()).toEqual([...config.locales].sort());
    for (const lang of config.locales) {
      const l = out.locales[lang];
      expect(l.siteName).toBe(config.siteName[lang]);
      for (const name of EMAILS) {
        const e = l[name];
        expect(e.subject).toContain(config.siteName[lang]);
        expect(e.text).not.toMatch(/\{\{|Subject:/);
        expect(e.html).toMatch(/^<!doctype html>/);
        expect(e.html).toContain(`lang="${lang}"`);
      }
      // The export's "about" line, from the language's UI strings (server/pb_hooks/lib/app.js).
      expect(l.exportAbout).toBe(JSON.parse(readFileSync(`locales/${lang}.json`, 'utf8')).progress.exportAbout);
      expect(l['login-code'].subject).toContain('{CODE}');
      expect(l['login-code'].text).toContain('{CODE_SPACED}');
    }
  });

  it("links to the save page of the learner's language, as a link (outside review of clarity round 4: lesson 2 step 7 said to press a link the email did not have)", () => {
    const out: any = buildEmails(config);
    for (const lang of config.locales) {
      const save = `${config.url}${config.basePath}${lang === config.defaultLocale ? '' : `${lang}/`}save/`;
      for (const name of EMAILS) {
        expect(out.locales[lang][name].html, `${lang} ${name}`).toContain(`<a href="${save}"`);
        expect(out.locales[lang][name].text, `${lang} ${name}`).toContain(save);
      }
    }
  });

  it('ends the code email with that link: lesson 2 step 7 says "press the link at its end" (clarity round 5: the footer\'s bare site address came last)', () => {
    const out: any = buildEmails(config);
    for (const lang of config.locales) {
      const save = `${config.url}${config.basePath}${lang === config.defaultLocale ? '' : `${lang}/`}save/`;
      const email = out.locales[lang]['login-code'];
      expect(email.text.match(/https?:\/\/\S+/g)?.at(-1), lang).toBe(save);
      expect(email.html.match(/https?:\/\/[^\s"<]+/g)?.at(-1), lang).toBe(save);
    }
  });

  it('escapes site values in HTML and falls back to the default language', () => {
    const fork = {
      ...config,
      locales: [...config.locales, 'xx'],
      siteName: { ...config.siteName, xx: 'Tom & Jerry <Steps>' },
    };
    const out: any = buildEmails(fork);
    expect(out.locales.xx['login-code'].html).toContain('Tom &amp; Jerry &lt;Steps&gt;');
    expect(out.locales.xx['login-code'].text).toContain('Tom & Jerry <Steps>');
    // no content/xx/emails → default language text
    const def = out.locales[config.defaultLocale]['login-code'].text.split('\n')[0];
    expect(out.locales.xx['login-code'].text.split('\n')[0]).toBe(def);
    expect(out.locales.xx.exportAbout).toBe(out.locales[config.defaultLocale].exportAbout);
  });
});
