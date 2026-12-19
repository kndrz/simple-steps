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
# Translators: write every bold button word as your language's Google pages show it
# (npm run capture -- --lang <xx> --lesson 01-email makes the pictures to read them from).
# Translating: the step 5 tip and step 6 say "plain letters, without accents": name your own
#   language's letters there (for example ñ or ö).
id: 01-email
status: published
translatedFrom: {lang: lt, source: e82f01d8db66, practice: 4d32e086b92f}
order: 1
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
  - Write the address and the password on paper, and keep the paper at home.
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
      Gmail is free email from the company Google. Press **Open gmail.com**: Google's sign-in page opens in a new tab.

      There, press **Create account** (1).
    image:
      src: third-party/en/01-email/1.webp
      alt: Google's sign-in page in a new tab, its address accounts.google.com at the top. An arrow points at the link “Create account”, marked 1.
      credit: Gmail is a trademark of Google LLC.
    tip: If Google asks who the account is for, choose **For my personal use**. Did the Gmail app or a mailbox open? Then this device is already signed in to a Google account with an email address. Press the round picture at the top right to see it. Want a new address? Press that picture, choose to add another account, then **Create account**.
  - title: Type your first and last name
    kind: do
    text: |
      In the field **First name** (1), type your first name. In the field **Last name** (2), type your last name.

      Then press the blue button **Next**.
    image:
      src: third-party/en/01-email/2.webp
      alt: Google's page “Enter your name”. The number 1 marks the field “First name”, the number 2 the field “Last name”. An arrow points at the button “Next”.
      credit: Gmail is a trademark of Google LLC.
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
    tip: Other people do not see your birthday. It helps you get the account back if you forget the password.
  - title: Say that you have no email address yet
    kind: do
    text: |
      Google may ask for an email address or a phone number you already have. You do not have one yet: you are making it now.

      Do not type anything in the field. Under it, press the link **Don't have an email address or phone number?**
    image:
      src: third-party/en/01-email/4.webp
      alt: Google's page that asks for an email address or phone number. An arrow points at the link “Don't have an email address or phone number?” under the field.
      credit: Gmail is a trademark of Google LLC.
    tip: You do not see this page and Google offers addresses straight away? That is fine. Go to the next step.
  - title: Choose your address
    kind: do
    text: |
      Google may offer a few addresses. If you like one, select it. If you want another one, select **Create your own Gmail address** and type your own.

      An address can have letters, numbers and dots, for example **firstname.lastname**. Then press **Next**.
    image:
      src: third-party/en/01-email/5.webp
      alt: Google's page “Create an email address”. The field with a made-up address is circled; the address ends in @gmail.com.
      credit: Gmail is a trademark of Google LLC.
    tip: Use the 26 plain letters only, without accents. If the address is taken, add a number.
  - title: Choose a password
    kind: do
    text: |
      Think of a password with 12 characters or more. Use plain letters without accents. Three words that do not belong together, plus a number, work well.

      Type the same password in the fields **Password** (1) and **Confirm** (2). Tick **Show password** to see what you type. Then press **Next**.
    image:
      src: third-party/en/01-email/6.webp
      alt: Google's page for creating a password. The number 1 marks the field “Password”, the number 2 the field “Confirm”. The box “Show password” is circled.
      credit: Gmail is a trademark of Google LLC.
    warning: Write the address and the password on paper now. Keep the paper at home, not in your wallet.
  - title: Confirm with your phone
    kind: do
    away: notice
    text: |
      Google checks that a person is making the account. Type your mobile phone number and press **Next**.

      A text message with a 6-digit code arrives on your phone (1). Doing this on that same phone? Then read the code in the notification at the top of the screen, and do not open the message. Type the code in the field on the page (2) and press **Next** again.
    image:
      src: media/shared/email/phone-code.svg
      alt: A phone with a text message that holds a 6-digit code, marked with the number 1. An arrow points to a page where the number 2 marks the field for the code, with a button under it.
    tip: Notification gone? Swipe down from the top edge of the screen. Doing this on a computer? You can open the message on your phone.
    warning: Type this code only on this Google page. Never tell it to anyone on the phone, and never forward it.
  - title: Agree to the terms
    kind: do
    text: |
      Google may offer to add a second email address for recovery. No other address, or you do not want to add it? Press **Skip** (1).

      On the last page you see the privacy rules and the terms. Scroll to the bottom and press **I agree** (2). Your new mailbox opens.
    image:
      src: media/shared/email/terms-agree.svg
      alt: 'Two pages with an arrow between them. First, a page with one empty field: 1 is the light button on the left. Then a long page of text, scrolled to its end: 2 is the dark button at the bottom.'
    tip: Next time, use the Gmail app (Android phones already have it), or press **Open gmail.com** in [step 1](lesson:01-email/1). Then you only need the address and the password.
---
Keep your phone, a sheet of paper and a pen next to you.

It is easiest to read the lesson on one device and make the email address on another. Only have a phone? That works too: the lesson and Google will be in separate tabs.
