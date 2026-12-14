# Lessons: from an idea to a live page

A lesson is one folder with one Markdown file. It moves through three states, and only the last
one is on the public site.

<img src="screenshots/architecture-flow.png" alt="How a lesson and a country site go live: draft, check, review, published, gate and deploy, live; and fork, new language, setup, gate, push." width="800">

```mermaid
flowchart LR
  I([Idea<br/>issue: Lesson idea]) --> D
  D["<b>draft</b><br/>npm run new-lesson<br/>write steps, capture pictures"] -->|npm run lessons:check<br/>no errors left| R
  R["<b>review</b><br/>pull request<br/>native speaker + maintainer"] -->|approved| P
  P["<b>published</b><br/>merge to main"] -->|gate green| L([Live<br/>Deploy workflow])
  R -->|changes asked| D
```

| Status | Where it shows | Who moves it on |
|---|---|---|
| `draft` | `npm run dev` only, with a striped **Not published yet** band | the author, when `lessons:check` shows no errors |
| `review` | the same; and preview builds (`SHOW_DRAFTS=true npm run build`) for reviewers | a maintainer, after a native speaker read it |
| `published` | the public site, after merge + gate + deploy | nobody: it is live |

A draft or review **translation** never hides a lesson: learners of that language see the
published default-language version (with a "not translated yet" note) until the translation is
published.

## 1. Start: `npm run new-lesson`

```bash
npm run new-lesson -- --lang lt --slug send-a-photo --title "Nusiųskite nuotrauką" --steps 5
```

Creates:

```
content/lt/lessons/13-send-a-photo/index.md   the lesson (status: draft, placeholder steps with TODO)
public/media/lt/13-send-a-photo/              its pictures, clips, captions
```

The number is the next free one across every language: a lesson keeps the **same id in every
language** (`13-send-a-photo`), only the text inside changes.

## 2. Write

Open `index.md`. The front matter holds everything (see `src/lib/schema.ts` for every field):

```yaml
id: 13-send-a-photo        # = folder name, same in every language
status: draft              # draft | review | published
order: 13                  # place in the list
group: start               # an id from content/<lang>/groups.yaml
title: Send a photo
summary: You send a photo from your phone to a family member.
minutes: 10
level: beginner
steps:
  - title: Open the photos
    text: |
      Press **Photos** on the home screen.
    image:
      src: media/en/13-send-a-photo/1.webp
      alt: The phone's home screen. The Photos app is circled in yellow.
    tip: You can't break anything.          # optional
    warning: Never send a photo of your ID.  # optional
    confirm: false                           # optional: no "I did it" tick on steps with nothing to do
```

- **Pictures and clips:** `npm run capture` makes them from real pages ([CAPTURE.md](CAPTURE.md)).
  Other companies' screenshots go in `public/third-party/<lang>/<id>/` with a `.license` file and
  a `credit:` line. Size budget: pictures ≤ 120 KB, clips ≤ 2 MB per 30 s.
- **Videos** need `captions:` (WebVTT) and a `poster:`.
- **Links to other lessons or pages:** `[the passwords lesson](lesson:03-passwords)`,
  `[step 3](lesson:03-passwords/3)`, `[privacy](page:privacy)`. Never `/lessons/…` or `/en/lessons/…`:
  that breaks in forks and other languages.
- **Placeholders** from the config: `{{site.name}}`, `{{operator.email}}` … ([TRANSLATING.md](TRANSLATING.md#placeholders)).
- **Plain language:** one action per step, sentences under ~20 words, the button word in **bold**
  exactly as on screen ([TRANSLATING.md](TRANSLATING.md#writing-for-beginners-of-any-age)).

See it while you write: `npm run dev` → `http://localhost:4321/lessons/<id>/` (default language) or
`http://localhost:4321/<lang>/lessons/<id>/` (any other).

<img src="screenshots/draft-lesson-phone.png" alt="A draft lesson step on a phone, with a striped band at the top: Not published yet: draft." width="260">

## 3. Check: `npm run lessons:check`

```bash
npm run lessons:check -- --lesson 13-send-a-photo
```

| Blocks publishing (error) | Hint (warning) |
|---|---|
| front matter does not match the schema | a step without a picture or video |
| `id` ≠ folder name | a sentence over 20 words, a step over 80 words |
| a picture, clip, poster or captions file is missing | alt text over 200 characters |
| media outside `media/<lang>/`, `media/shared/`, `third-party/<lang>/` | a picture outside the lesson's own folder |
| captions that are not WebVTT, a video without a poster | `order` differs between languages |
| a file over the size budget | |
| a third-party screenshot without `credit:` | |
| a `TODO` left anywhere | |
| a `lesson:`/`page:` link to nothing, or a site-relative link | |
| `translatedFrom` names a language that lacks the lesson | |

For drafts the errors are listed as reminders. For `published` lessons they fail the gate,
and the build itself refuses to publish them (so no host can serve a broken lesson).

## 4. Review: pull request

Set `status: review`, commit, open a pull request (the template has the checklist). Reviewers:

- a **native speaker** reads it aloud: is every step one clear action? would a beginner know where to press?
- a **maintainer** checks facts, screenshots (test data only, nothing personal), the principles
  ([PRINCIPLES.md](PRINCIPLES.md)) and that the gate is green;
- whoever can, tries it on a phone with big text.

Preview the review build locally: `SHOW_DRAFTS=true npm run build && npm run preview`.

## 5. Publish: merge

Change `status: review` → `status: published` in the same pull request once approved. Merging to
`main` runs the gate and then the Deploy workflow ([DEPLOY.md](DEPLOY.md)): live a few minutes later.

## Translating a lesson

```bash
npm run new-locale -- es --from en          # a whole new language (once)
npm run i18n:status                         # what is missing, draft or outdated, per language
```

Each translated lesson records its source: `translatedFrom: { lang: en, rev: 1a2b3c4 }`. When the
source text changes later, `i18n:status` marks the translation **outdated**. After updating it:

```bash
npm run i18n:status -- --mark es/13-send-a-photo   # rev → the source's latest commit
```

A translation goes through the same draft → review → published steps.

## Changing a published lesson

A pull request that keeps `status: published`: the version on `main` stays live until the pull
request is merged, however long the rewrite takes. (Setting a live lesson back to `draft` or
`review` on `main` takes it off the site.) Translations of a changed lesson show up as outdated in
`i18n:status`.
