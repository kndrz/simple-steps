---
# Facts checked 2026-12-14 (not learner text):
# - Screens, their order and the button words: Google's own sign-up pages, read by
#   capture/01-email.ts (accounts.google.com/signup?hl=en) up to "create a strong password".
# - "Create account", "For my personal use", optional recovery details:
#   https://support.google.com/mail/answer/56256 and https://support.google.com/accounts/answer/27441
# - Password advice (12 characters or more): https://support.google.com/accounts/answer/32040
# - Steps 7 and 8 (phone check, terms) cannot be reached by a script: they show wordless drawings
#   (public/media/shared/email/). Nobody has read their bold words off a real screen yet: check them
#   when you can (capture/manual/01-email.md).
# - Read 2026-12-19 on Google's help pages (Phase B of review round clear-r2):
#   - Step 1, a device already signed in: sign out first, or add an account from the profile picture
#     at the top right (web "Add account", Gmail app "Add another account"; help-page words, not read
#     off a screen, so not in bold): https://support.google.com/mail/answer/56256,
#     https://support.google.com/accounts/answer/1721977,
#     https://support.google.com/mail/answer/6078445?co=GENIE.Platform%3DAndroid
#   - Step 7: the phone check is needed only "sometimes" (text or call; costs as a usual message):
#     https://support.google.com/accounts/answer/114129. Google said in 2025-02 that a QR code to
#     scan would replace the texted code (https://9to5google.com/2025/02/24/gmail-sms-account-creation/);
#     no Google help page shows that screen yet, so the tip names it without button words.
#   - Step 7, read 2026-12-20 (clarity round 3): "QR code or device check verification: This option is
#     available only for phones and tablets", "To complete your verification, you need a mobile device",
#     SMS at the usual text rate, no button names ("Follow the instructions on your screen"):
#     https://support.google.com/accounts/answer/14107600. So the text says in sight: a QR code
#     (on a computer) is scanned with the phone; on the phone itself there is nothing to scan.
#   - Step 6 tip, Safari's own password offer ("Other Options" › "Choose My Own Password"), Apple's
#     guide, not read off Google's page on an iPhone: https://support.apple.com/en-us/guide/iphone/iphf9219d8c9/ios
#   - Step 8: a choice of "express" (all on) or "manual" personalisation before the terms, reported in
#     the EU in 2022 (https://www.beuc.eu/enforcement/fast-track-surveillance); not seen live, so no
#     button words. The settings can be turned off at any time:
#     https://support.google.com/accounts/answer/54068
# Translators: write every bold button word as your language's Google pages show it
# (npm run capture -- --lang <xx> --lesson 01-email makes the pictures to read them from).
# Translating: step 5 (text and tip) and step 6 say "plain letters, without accents": name your own
#   language's letters there (for example ñ or ö).
id: 01-email
status: published
unverified: steps 1 to 6 were read off Google's real sign-up pages (capture/01-email.ts, 2026-12-20); step 1's Add account comes from Google's help page, and the words of steps 7 and 8 (Next on the code page, Skip, I agree) and the same-phone check from Google's help, because a script cannot reach those pages (capture/manual/01-email.md, Words)
translatedFrom: {lang: lt, source: "0aa57f5c9069", practice: "96bd1f175226"}
order: 1
reviewed: 2026-12-20
group: talk
title: Create an email address
summary: A free email address in about 20 minutes. You need it for bills, login codes and most apps, AI apps included.
minutes: 20
recipe: how-to
level: everyday
teaches: [email-address]
short:
  - An email address is your address on the internet. Bills, login codes and messages arrive there.
  - It is free. You pick a name and a password, and it is yours.
  - Keep your phone next to you. Most email services send a code by text message to check it is you.
explain:
  image: media/shared/explain/letter-box.svg
  alt: A wall of letter boxes. One is yellow, has a blue name plate and a letter in its slot. A person stands beside it with a key. Someone else brings another letter.
  lines:
    - An email address is a letter box with your name on it.
    - Anyone with the address can drop in a bill, a code, a letter.
    - Only you have the key. That key is your password.
    - 'New home or new phone: the box stays, and it stays yours.'
steps:
  - title: Open the Gmail page
    kind: do
    open: {url: https://gmail.com, name: Google}
    text: |
      Press **Open gmail.com**, then on Google's page **Create account** (1) and **For my personal use**.

      A list of accounts? Choose to use another account, then **Create account**. Your mailbox opened? You have an address. For a new one: the round picture at the top right, **Add account**, **Create account**.
    image:
      src: third-party/en/01-email/1.webp
      alt: Google's sign-in page in a new tab, its address accounts.google.com at the top. An arrow points at the link “Create account”, marked 1.
      credit: Gmail is a trademark of Google LLC.
      marked: [Create account]
      unmarked: {For my personal use: later, Add account: later}
    tip: |
      Gmail is free email from the company Google. No list asking who the account is for? Go on.

      The round picture at the top right also shows the address you already have.
  - title: Type your first and last name
    kind: do
    text: |
      In the field **First name** (1), type your first name. In the field **Last name** (2), type your last name.

      Then press the blue button **Next**.
    image:
      src: third-party/en/01-email/2.webp
      alt: Google's page “Enter your name”. The number 1 marks the field “First name”, the number 2 the field “Last name”. An arrow points at the button “Next”.
      credit: Gmail is a trademark of Google LLC.
      marked: [First name, Last name, Next]
    tip: People you write to will see this name.
  - title: Give your birthday and gender
    kind: do
    text: |
      Type the day and the year you were born. Press **Month** and pick your month from the list.

      Press **Gender** and pick one. You can also pick **Rather not say**. Then press **Next**.
    image:
      src: third-party/en/01-email/3.webp
      alt: Google's page “Enter your birthday and gender” with the fields filled in. An arrow points at the button “Next”.
      credit: Gmail is a trademark of Google LLC.
      marked: [Next]
      unmarked: {Month: shown, Gender: shown, Rather not say: shown}
    tip: Other people do not see your birthday. It helps you get the account back if you forget the password.
  - title: Say that you have no email address yet
    kind: do
    text: |
      Google may ask for an email address or a phone number you already have. Even if you have one, type nothing in the field: this way you get a new Gmail address.

      Under the field, press the link **Don't have an email address or phone number?**
    image:
      src: third-party/en/01-email/4.webp
      alt: Google's page that asks for an email address or phone number. An arrow points at the link “Don't have an email address or phone number?” under the field.
      credit: Gmail is a trademark of Google LLC.
      marked: ['Don''t have an email address or phone number?']
    tip: You do not see this page and Google offers addresses straight away? Go to the next step.
  - title: Choose your address
    kind: do
    text: |
      Google may offer a few addresses. Like one? Select it. Want another? Select **Create your own Gmail address** and type yours in the field.

      An address can have letters, numbers and dots, for example **firstname.lastname**. Use plain letters, without accents. Then press **Next**.
    image:
      src: third-party/en/01-email/5.webp
      alt: Google's page “Create an email address”. The field with a made-up address is circled; the address ends in @gmail.com.
      marked: [field]
      unmarked: {Create your own Gmail address: shown, firstname.lastname: shown, Next: later}
      credit: Gmail is a trademark of Google LLC.
    tip: The 26 plain letters only, for example e instead of é. If the address is taken, add a number.
  - title: Choose a password
    kind: do
    text: |
      Think of a password with 12 characters or more, using plain letters without accents.

      Type it in the fields **Password** (1) and **Confirm** (2). Tick **Show password** to see what you type. Press **Next**.
    image:
      src: third-party/en/01-email/6.webp
      alt: Google's page for creating a password. The number 1 marks the field “Password”, the number 2 the field “Confirm”. The box “Show password” is circled.
      credit: Gmail is a trademark of Google LLC.
      marked: [Password, Confirm, Show password]
      unmarked: {Next: later}
    tip: |
      A password that works well is three words that do not belong together, plus a number. You can write the address and password down and keep them at home.

      Your iPhone offered a password of its own? Press **Other Options**, then **Choose My Own Password**, and make up yours.
  - title: Confirm with your phone
    kind: do
    away: notice
    text: |
      Asked for a phone number? Type it, press **Next**. Type the code from the text (1) in the field (2), press **Next**.

      A QR code on a computer? Scan it with your phone. On the phone itself? Look for another way, such as a text. None? Make the account on a computer.
    image:
      src: media/shared/email/phone-code.svg
      alt: A phone with a text message that holds a 6-digit code, marked with the number 1. An arrow points to a page where the number 2 marks the field for the code. The button under it is circled.
      marked: [Next]
    tip: |
      Nothing asked? Go to the next step. Read the code in the notification and do not open the message: the lesson stays in front. Notification gone? Swipe down from the top edge of the screen.

      Scan a QR code on the computer with your phone's camera and do what the phone shows. You may have to send a text message: it usually costs the same as any other.

      A phone cannot scan its own screen. Making the account on a computer, keep your phone beside you.
    warning: Never tell or forward this code to anyone.
  - title: Agree to the terms
    kind: do
    text: |
      Google may offer to add a recovery email address. Press **Skip** (1) if you have none or do not want to. A page about personalisation? Choose as you like: you can change it later.

      The last page shows the terms. Scroll to the bottom and press **I agree** (2). Your new mailbox opens.
    image:
      src: media/shared/email/terms-agree.svg
      alt: 'Two pages with an arrow between them. First, a page with one empty field: 1 is the light button on the left. Then a long page of text, scrolled to its end: 2 is the dark button at the bottom.'
      marked: [Skip, I agree]
    tip: |
      Two ways to set up personalisation? The quick one usually switches everything on; the manual one lets you choose.

      Next time, press **Open gmail.com** in [step 1](lesson:01-email/1), or use the Gmail app (Android phones already have it). In the app, add this account: press the round picture at the top right, then choose to add another account. From then on, you only need the address and the password.
---
Have an Android phone? Then you most likely have a Gmail address already. To see it, open the Gmail app and press the round picture at the top right.

It is easiest to read the lesson on one device and make the email address on another. Only have a phone? That works too: the lesson and Google will be in separate tabs.
