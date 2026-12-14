# Translating

You need a text editor or GitHub's web editor. No programming.

A new language starts with one command (or ask a maintainer to run it):

```bash
npm run new-locale -- es --from en     # copies locales/en.json and content/en/ to es; lessons start as drafts
npm run i18n:status                    # per language: what is missing, draft or outdated
```

## Files

| File | What | Notes |
|---|---|---|
| `locales/<lang>.json` | Buttons, menus, short texts | Copy `en.json`. Keep the keys, translate the values. Keep `{n}`, `{total}`, `{title}`, `{name}` as they are, and keep `\u00a0` (a space that does not break the line, so "Step 3" stays together). |
| `content/<lang>/lessons/<id>/index.md` | One lesson | Keep the folder name, `id:`, `order:`, `group:` and `needs:`, the number and order of the steps and the file names of the pictures. Translate `title`, `summary`, every line under `short:` (the short version, 3 to 5 lines), each step's `title`, `text`, `tip`, `warning`, `alt`. Leave `confirm: false` as it is (it hides the "I did it" tick on steps with nothing to do). Leave `translatedFrom` as it is. `reviewed:` (only some lessons have it) is the day the facts were last checked: set it to the day **you** checked them for your language and country ([Keeping facts fresh](LESSONS.md#keeping-facts-fresh)). `draft: true` means the steps are not written yet: only the short version is shown (not the same as `status: draft`). When the lesson is translated and checked, change `status: draft` to `status: published` (see [LESSONS.md](LESSONS.md)). |
| `content/<lang>/groups.yaml` | The groups of the lessons list | Translate `title` and `summary`. Keep the `id` and `icon`. |
| `content/<lang>/pages/*.md` | Privacy, terms, accessibility, imprint | Keep every `{{...}}` placeholder exactly. |
| `public/media/<lang>/` | Your pictures, clips, captions (`.vtt`) | Made by `npm run capture -- --lang <lang>` ([CAPTURE.md](CAPTURE.md)). Captions come from the step text: keep button names in **bold**. |
| `public/third-party/<lang>/` | Other companies' screenshots | Each needs `<file>.license` (owner + source). |

Before you translate a lesson, read its front-matter comments: `# Country:` marks the tips with
facts from one country (rewrite them for yours, don't translate them), `# Translating:` the parts
that must change together. The rules a lesson keeps in every language:
[translation-ready checklist](LESSONS.md#translation-ready-checklist).

## Writing for beginners of any age

The reader may be 35 or 80, a mechanic, a plumber, a nurse or retired. They are an adult who knows their own trade and has simply not needed a computer yet. Nobody should feel ashamed for being here.

- Adult, direct, respectful. A little dry humour is fine. Never talk down: no "easy", no "don't worry", no "even you can".
- Nothing about age ("for seniors", "grandma", "older people") and no praise for children ("Well done!", "Good job"). No exclamation marks. A test checks this.
- Short sentences. One action per step. Say which button to press, in **bold**, with the exact word on the screen.
  For this website's own buttons that word is in your `locales/<lang>.json` (`player.next`, `player.didIt`, `help.open` …): lesson 0 must use the same words.
- The short version (`short:`) must be useful on its own: what to do, the exact words to say to AI, the one thing to be careful about. Someone who reads only that should already be able to try.
- Short button texts: two to four words. A phone screen is narrow.
- No jargon. If a word is needed (for example "browser"), explain it once.
- Picture descriptions (`alt`) say what the picture shows, not "image of".
- A tip that starts with **"Adapt for your country:"** is a note to you, not to the learner.
  Replace it with the facts of your country (where to report a scam, the tax office's phone number,
  free legal advice), checked with official sources. Keep it a tip, in the same step.

## Translation-ready checklist

The lessons are written so that you only translate text. Keep it that way (the full list is in
[LESSONS.md](LESSONS.md#translation-ready-checklist); `npm run lessons:check` tells you when a
translation has drifted from the original):

- [ ] Same steps, in the same order. Do not merge, split, add or drop a step, a tip or a warning.
- [ ] Same picture file names (`1.webp`, `2.webp` …); only the folder is yours (`media/<lang>/`,
      `third-party/<lang>/`). Remake the pictures with `npm run capture -- --lang <lang>`.
- [ ] Button names in **bold** are the words **your** screen shows. Look at the re-made picture, or
      at the app in your language; for this website's own buttons, copy them from `locales/<lang>.json`.
- [ ] Never put words into a picture: rings, arrows and numbers only. The words are in your text.
- [ ] A tip, or a sentence in brackets inside a tip, that starts with "Adapt for your country:" is
      a place for a fact of your country (where to report a scam, a phone number). Replace it with
      the real fact, and put your source in a comment at the top of the file. The `# Country:`
      comment there says which tips these are.
- [ ] Examples (a first name, a dish, a word from a letter) may become ones people in your country
      know. Keep them as plain as the original.

## Placeholders

In content files you can use values from `site.config.yaml`:
`{{site.name}}`, `{{site.domain}}`, `{{site.url}}`, `{{operator.name}}`, `{{operator.email}}`, `{{operator.address}}`, `{{legal.lastUpdated}}`, `{{legal.dataProtectionAuthority.name}}` …
and blocks: `{{#if features.progressSync}} … {{else}} … {{/if}}`. A typo stops the build with the file name.

## Check

```bash
npm run i18n:status              # missing UI keys, lessons missing / draft / outdated
npm run lessons:check -- --lang es   # pictures, captions, links, TODOs left, long sentences
npm run test                     # missing/extra keys, schema, placeholders
npm run dev                      # look at it (drafts too): http://localhost:4321/<lang>/ (the default language: /)
```

Untranslated and draft lessons show the default language with a "not translated yet" note, so you can publish lesson by lesson.

When the original lesson changes later, `i18n:status` marks your translation **outdated**. Update it, then
`npm run i18n:status -- --mark es/01-email` records that it matches the original again.
