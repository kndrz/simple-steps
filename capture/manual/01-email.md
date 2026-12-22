# Lesson 1 (create an email address): real screenshots for steps 7 and 8 (optional)

`capture/01-email.ts` makes steps 1 to 6 from Google's sign-up pages (up to "create a strong
password", where it stops without pressing Next: no account is made). After that Google wants a
phone number and a code from a text message, and blocks scripts. So steps 7 and 8 show wordless
drawings, the same in every language: `public/media/shared/email/phone-code.svg` and
`terms-agree.svg`. The lesson is complete with them.

**Optional:** a person can replace a drawing with a real screenshot, once per language. The list
below says what each one must show. Even without screenshots, do the check under "Words".

**Still to redo: step 5's picture.** `capture/01-email.ts` takes it after typing the address, so it
rings a field already filled in. It should show the page before that, with the ring on **Create your
own Gmail address** (lt **Sukurti savo „Gmail“ adresą**): take the shot before `fill`, run `npm run
capture` and `npm run marks`, then set step 5's `marked:`/`unmarked:` to match (round 4 outside review).

## Rules

The rules for every picture: [README.md](README.md). For this lesson also:

- A **test Google account** made for this, with the made-up person of `capture/test-data.yaml`.
  Delete it when the pictures are done (Google Account › Data & privacy › Delete your account).
- Cover the phone number (all but the last 2 digits), the code and any recovery address.

## Screens

| File (in `public/third-party/<lang>/01-email/`) | Screen | Mark | Cover |
|---|---|---|---|
| `7.webp` | "Enter the code" from the text message (after the page that asks for the phone number) | the code field (number 2) and Next (ring), as the drawing has them | the code, the phone number |
| `7-qr.webp` (optional) | the QR code page on a computer (the drawing shows it beside the code, number 3) | the QR code (number 3) | the phone number |
| `8.webp` | "Privacy and Terms", scrolled to the end | the "I agree" button (arrow) | nothing |

## Words

A script could not reach these pages, so nobody has read the words of steps 7 and 8 off a real
screen yet: the button that skips the recovery email address (step 8, lt: **Praleisti**, en:
**Skip**) and the button at the end of the terms (step 8, lt: **Sutinku**, en: **I agree**). When
you next make an account, compare. If Google shows other words or another order of pages (it
sometimes asks to scan a square code with the phone instead of typing a number), change the text
of steps 7 and 8 to what you saw.

What Google's help says (answer 14107600, read 2026-12-20, en and lt): Google may ask for a phone
number and text a code, show a QR code on a computer to scan with the phone (then maybe send a
text from the phone, at the usual rate), or check the phone itself when the account is made on a
phone ("QR code or device check verification: This option is available only for phones and
tablets"; "Follow the instructions on your screen"). It names none of the buttons, so step 7 names
only **Next** (lt: **Kitas**), the button of the pages before. Step 7 says in sight that the code comes by SMS and that the
QR code is scanned by pointing the phone's camera at it (round 4 outside review). Note per device which check Google
showed and its words, and whether a QR code ever shows on the phone the account is made on.
Step 1 names the way past a list of accounts and an open mailbox in sight (round 3 review): the
account list's line in plain words ("choose to use another account"), the round picture's menu
**Add account** as Google's help page says it. Also check: step 1's list of who the account is for (lt „Asmeniniams tikslams“ in help answer
56256, „Asmeniniais tikslais“ in 27441; en "For my personal use" or "Personal use"), now in the
step text; step 6 on an iPhone: does Safari offer its own password („Kitos parinktys“ ›
„Rinktis savo slaptažodį“ / "Other Options" › "Choose My Own Password", Apple's guide).

## Still to read off a real screen

The lesson says so in `unverified:` until each of these is checked (review of clarity round 3,
2026-12-20). Per language (lt, en) and per device:

| Step | Device | Screen | Words to compare |
|---|---|---|---|
| 1 | computer and phone, signed in to a Google account already | the list of accounts Google shows, and the menu of the round picture in Gmail | the line that uses another account (not in bold: unchecked); **Add account** (lt **Pridėti paskyrą**, from help answer 1721977, machine translated) |
| 7 | computer | the page after the phone number: the code field and its button; the QR code page and any link to another way | **Next** (lt **Kitas**); the other way's words (not in bold until read) |
| 7 | Android phone, iPhone | what Google shows instead of a QR code when the account is made on that phone | whether a QR code ever shows there, and the words of its other way |
| 8 | any | the recovery address page and the end of "Privacy and Terms" | **Skip** (lt **Praleisti**), **I agree** (lt **Sutinku**) |

## For each file

As in [README.md](README.md), "For each picture". The trademark line of this lesson:
`credit: Gmail is a trademark of Google LLC.` (in the lesson's language, as steps 1 to 6 have it).
