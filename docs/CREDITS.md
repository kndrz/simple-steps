# Credits

Simple Steps is built on the work of others. Thank you.

| What | Where in this project | Licence | Credit |
|---|---|---|---|
| **Lucide** icons | `@lucide/astro` (npm, pinned), inlined into the pages as SVG | ISC; icons derived from Feather: MIT | Icons: Lucide (https://lucide.dev), ISC License, Copyright (c) 2026 Lucide Icons and Contributors; icons derived from Feather, MIT License, Copyright (c) 2013-present Cole Bemis. |
| **Radix Colors** 3.0.0 | `src/styles/radix.css` (sand, amber, green, blue, red; values unchanged) | MIT | Colours: Radix Colors, Copyright (c) 2021 Radix (https://www.radix-ui.com/colors). |
| **Atkinson Hyperlegible Next** | `@fontsource-variable/atkinson-hyperlegible-next` (npm, pinned), font files copied into the build | SIL Open Font License 1.1 | Font: Atkinson Hyperlegible Next, Copyright 2020-2024 The Atkinson Hyperlegible Next Project Authors (Braille Institute of America). |
| **uqr** | `uqr` (npm, pinned), draws the QR codes; its code is in the progress card's script | MIT | QR codes: uqr, Copyright (c) Project Nayuki, Copyright (c) 2023 Anthony Fu (https://github.com/unjs/uqr). |
| Motion easing values | `--ease-out`, `--ease-in` in `src/styles/tokens.css` | values after Material Design 3 motion tokens (Apache-2.0) | Easing values after Material Design 3. |

The full licence texts travel with the website: the build writes them to
`/third-party-notices.txt` (source: `src/pages/third-party-notices.txt.ts`, linked on the page "Who runs this site", which the footer links to).
If you add a font, an icon set or copied values, add a row here and its licence text there.

## Ideas and checklists

- Rules for first-time users (big targets, one thing per screen, plain words): Nielsen Norman
  Group's research with older users, W3C WAI "Older Users and Web Accessibility", and the US
  "Health Literacy Online" guide (ideas only, nothing copied). What they found helps every beginner.
- Accessibility target and tests: W3C WCAG 2.2 (https://www.w3.org/TR/WCAG22/), checked with axe-core.
- Widget behaviour: includes material derived from the WAI-ARIA Authoring Practices Guide
  (https://www.w3.org/WAI/ARIA/apg/), Copyright © 2026 World Wide Web Consortium.
  https://www.w3.org/copyright/software-license-2023/
- Interface review: includes ideas from Vercel Web Interface Guidelines (MIT, © 2025 Vercel Labs),
  https://github.com/vercel-labs/web-interface-guidelines, after NN/g's 10 usability heuristics and
  Laws of UX by Jon Yablonski.

## Our own work

Website code: MIT (`LICENSE`). Lesson texts and the drawings in `public/media/`: CC BY 4.0
(`docs/LICENSE-CONTENT.md`). The look ("keys, marker, stones") is described in `docs/DESIGN.md`.
