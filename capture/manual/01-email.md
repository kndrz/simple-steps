# Lesson 1 (create an email): screens a person must capture

`capture/01-email.ts` gets Google's sign-up pages up to "choose your Gmail address". After that
Google wants a password, a phone number and a text-message code, and blocks scripts. A person
captures these by hand, once per language. Until then the lesson shows a "picture coming"
placeholder (`public/media/<lang>/01-email/<name>.webp`).

## Rules (same as the script)

- A **test account** made for this (not your own), with made-up data from `capture/test-data.yaml`.
- Browser in the lesson's language (Chrome: Settings › Languages; or add `?hl=<lang>` to Google addresses).
- Window about **800 × 600** (CSS pixels), light theme, zoom 100 %. Screenshot the window's page area only, no browser bars.
- **Blur or cover** anything personal: phone number (all but the last 2 digits), recovery email,
  profile photo, any real name. Cover with a flat grey box, not a smudge (it must be clear it was hidden).
- **Do not alter** Google's interface. Only add a ring / arrow / number in our colours: amber
  `#ffc53d` with a dark `#21201c` line on both sides, about 7 px + 3 px (any image editor).
- Save as WebP (or PNG) **≤ 120 KB**, about 1200 px wide. `npm run check:media` tells you if it is too big.

## Screens

| File (in `public/third-party/<lang>/01-email/`) | Screen | Mark | Blur |
|---|---|---|---|
| `signup-password.webp` | "Create a strong password" | the password field + Next | the password (show dots only) |
| `signup-phone.webp` | "Confirm you're not a robot" / add a phone number | the phone field | the phone number |
| `signup-code.webp` | "Enter the code" from the text message | the code field | the code |
| `signup-review.webp` | "Review your account info" | the new Gmail address | phone number |
| `signup-terms.webp` | "Privacy and Terms", the button at the end | the "I agree" button | nothing |
| `inbox-first.webp` | The new, empty Gmail inbox | the Compose button | profile picture, address in the corner |

## For each file

1. Save it in `public/third-party/<lang>/01-email/`.
2. Next to it, `<file>.license` (copy one written by the script and change the product and date):
   ```
   SPDX-FileCopyrightText: Google LLC (Gmail sign-up page), captured 2026-12-20
   SPDX-License-Identifier: LicenseRef-Quotation
   ```
3. In `content/<lang>/lessons/01-email/index.md`, point the step at it and add the trademark line:
   ```yaml
   image:
     src: third-party/<lang>/01-email/signup-password.webp
     alt: Google's page "Create a strong password" with the password field marked.
     credit: Gmail is a trademark of Google LLC.
   ```
4. `npm run gate`.

Delete the test account when the lesson is done (Google Account › Data & privacy › Delete your account).
