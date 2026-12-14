# Lesson 1 (create an email address): screens a person must capture

`capture/01-email.ts` makes steps 1 to 6 from Google's sign-up pages (up to "create a strong
password", where it stops without pressing Next: no account is made). After that Google wants a
phone number and a code from a text message, and blocks scripts. A person captures steps 7 and 8
by hand, once per language. Until then they show a "picture coming" card
(`public/media/<lang>/01-email/<step>.webp`).

## Rules

The rules for every picture: [README.md](README.md). For this lesson also:

- A **test Google account** made for this, with the made-up person of `capture/test-data.yaml`.
  Delete it when the pictures are done (Google Account › Data & privacy › Delete your account).
- Cover the phone number (all but the last 2 digits), the code and any recovery address.

## Screens

| File (in `public/third-party/<lang>/01-email/`) | Screen | Mark | Cover |
|---|---|---|---|
| `7.webp` | "Enter the code" from the text message (after the page that asks for the phone number) | the code field (ring) and Next (arrow) | the code, the phone number |
| `8.webp` | "Privacy and Terms", scrolled to the end | the "I agree" button (arrow) | nothing |

Words to read off the screen and check in the lesson text (a script could not reach these pages):
the button that skips the recovery email address (step 8, lt: **Praleisti**, en: **Skip**) and the
button at the end of the terms (step 8, lt: **Sutinku**, en: **I agree**). If Google shows other
words or another order of pages (it sometimes asks to scan a square code with the phone instead of
typing a number), change the text of steps 7 and 8 to what you saw.

## For each file

As in [README.md](README.md), "For each picture". The trademark line of this lesson:
`credit: Gmail is a trademark of Google LLC.` (in the lesson's language, as steps 1 to 6 have it).
