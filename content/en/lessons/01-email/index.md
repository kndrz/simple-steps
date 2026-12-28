---
# Facts checked 2026-12-14 (not learner text):
# - Screens, their order and the button words: Google's own sign-up pages, read by
#   capture/01-email.ts (accounts.google.com/signup?hl=en) up to "create a strong password".
# - "Create account", optional recovery details:
#   https://support.google.com/mail/answer/56256 and https://support.google.com/accounts/answer/27441
# - Password advice (12 characters or more): https://support.google.com/accounts/answer/32040
# - Read live 2026-12-24 (a phone-sized browser, 360 x 640, signed out; no account made): gmail.com opens
#   accounts.google.com, tab title "Gmail", "Sign in" with the button "Create account". It opens a menu
#   "For my personal use" / "For my child" / "For work or my business" (step 3). The lt-LT pages, read
#   the same day up to the password page, have the same order as the 2026-12-20 capture: name, birthday and
#   gender, the page asking for an email address or phone number you have, with the link "Don't have an
#   email address or phone number?" (step 4, its picture), "Create your own Gmail address", the password.
# - Step 5 cannot be reached without making an account: the phone number, the SMS code, Skip and I agree
#   come from Google's help pages and a wordless drawing (public/media/shared/email/terms-agree.svg), not
#   a real screen (capture/manual/01-email.md):
#   - the phone check is needed only "sometimes" (text or call; costs as a usual message):
#     https://support.google.com/accounts/answer/114129. "QR code or device check verification" is done
#     with a phone (step 5, a computer): https://support.google.com/accounts/answer/14107600
#   - a choice of "express" or "manual" personalisation may come before the terms (reported in the EU in
#     2022, https://www.beuc.eu/enforcement/fast-track-surveillance; not seen live, no button words); the
#     settings can be changed at any time: https://support.google.com/accounts/answer/54068 (step 5 tip)
# - Step 1: an Android phone is signed in with a Google account; the Gmail app shows its address under the
#   round profile picture at the top right; on a device already signed in, the account list has "use
#   another account" (step 3 tip). Help-page words, not read off a screen, so not in bold:
#   https://support.google.com/mail/answer/6078445?co=GENIE.Platform%3DAndroid,
#   https://support.google.com/accounts/answer/1721977
# - No drawing of the Gmail app exists, so step 1 is a step to read, for every device.
# Translators: write every bold button word as your language's Google pages show it
# (npm run capture -- --lang <xx> --lesson 01-email makes the pictures to read them from).
# Translating: step 2 (compare and text) says "without accents": name your own language's letters there
#   (for example ñ or ö).
id: 01-email
status: published
unverified: steps 3 and 4 were read live off Google's sign-up pages at phone size (2026-12-24, up to the password page); step 1 (the address in the Gmail app) and step 5 (phone number, SMS code, Skip, I agree) come from Google's help pages, because nobody may make an account to write this lesson (capture/manual/01-email.md)
translatedFrom: {lang: lt, source: "ed9606dca2f8", practice: "ba7a4145913c"}
order: 1
reviewed: 2026-12-24
group: talk
title: Create an email address
summary: A free email address in about 10 minutes. You need it for bills, login codes and most apps, AI apps included.
minutes: 10
recipe: how-to
level: everyday
teaches: [email-address]
short:
  - An email address is your address on the internet. Bills, login codes and messages arrive there.
  - Have an Android phone, or ever used Gmail? You most likely have an address already.
  - It is free. You pick an address without accents, add a password, and it is yours.
  - Keep your phone next to you. Google may send a code by text message to check it is you.
explain:
  image: media/shared/explain/letter-box.svg
  alt: A wall of letter boxes. One is yellow, has a blue name plate and a letter in its slot. A person stands beside it with a key. Someone else brings another letter.
  lines:
    - An email address is a letter box with your name on it.
    - Anyone with the address can drop in a bill, a code, a letter.
    - Only you have the key. That key is your password.
    - 'New home or new phone: the box stays, and it stays yours.'
steps:
  - title: Maybe you have one already?
    kind: read
    sensitive: true
    text: |
      Have an Android phone, or ever used Gmail? You likely have an address. In Gmail, press the round picture at the top right: your address is there.

      Found it? Then [learn to reply to an email](lesson:116-reply-forward-email) instead.
    image:
      src: media/shared/email/gmail-account.svg
      alt: 'A phone with Gmail: a search bar at the top, the list of emails under it. The circle with a person sign at the top right is ringed; beside it, the same corner enlarged.'
  - title: Which address works?
    kind: read
    text: |
      An address has no accents and no spaces. A good password is three words that do not belong together, plus a number. No accents there either.
    compare:
      - text: zoë.miller
        why: Letters with accents do not work.
        good: false
      - text: zoe miller
        why: A space does not work.
        good: false
      - text: zoe.miller
        why: Works. Taken? Add a number.
        good: true
  - title: Start your account
    kind: do
    open: {url: https://gmail.com, name: Gmail}
    sensitive: true
    text: |
      You make your new address on the Gmail page. Google asks for your name, birthday and gender.
    there: There, press **Create account** (1), **For my personal use**, then **Next** after each page.
    image:
      src: third-party/en/01-email/3.webp
      alt: Google's sign-in page in a new tab, its address accounts.google.com at the top. An arrow points at the link “Create account”, marked 1.
      credit: Gmail is a trademark of Google LLC.
      marked: [Create account]
    tip: A list of accounts instead of this page? Choose to use another account, then **Create account**. Other people do not see your birthday.
  - title: Address and password
    kind: do
    sensitive: true
    text: |
      If Google asks for an email you already have, type nothing. Press **Don't have an email address or phone number?**

      Then choose **Create your own Gmail address** and type the address without “@gmail.com”: Google adds that part itself. On the next page, type the password twice.
    image:
      src: third-party/en/01-email/4.webp
      alt: Google's page that asks for an email address or phone number. An arrow points at the link “Don't have an email address or phone number?” under the field.
      credit: Gmail is a trademark of Google LLC.
      marked: ["Don't have an email address or phone number?"]
      unmarked: {Create your own Gmail address: later}
    tip: After each page, press **Next**. Tick **Show password** to see what you type. You can write the address and password down and keep them at home.
  - title: SMS code and the terms
    kind: do
    away: notice
    sensitive: true
    text: |
      If Google asks, type your phone number, then the code from the SMS. When asked for a backup email, press **Skip** (1). At the end of the terms, press **I agree** (2). Your mailbox opens.
    warning: Never tell this code to anyone.
    image:
      src: media/shared/email/terms-agree.svg
      alt: Two pages with an arrow between them. First, a page with one empty field. 1 is the light button on the left. Then a long page of text, scrolled to its end. 2 is the dark button at the bottom.
      marked: [Skip, I agree]
    tip: 'On a computer you may see a QR code instead: point your phone''s camera at it and do what the phone shows. On a phone, read the code in the notification, without opening the message. Asked to choose personalisation? Either is fine: you can change it later.'
---
A phone or a computer both work. Next time, you open Gmail with the same address and password.
