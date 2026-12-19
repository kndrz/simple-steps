---
id: 03-passwords
status: published
translatedFrom: {lang: lt, source: 342400b928ff, practice: 563e6f91201e}
order: 3
group: safe
title: Safe passwords
summary: How to make a password that is hard to guess and easy to remember, and where to keep it.
minutes: 10
recipe: stay-safe
level: everyday
teaches: [strong-password]
# Facts checked 2026-12-14:
# - Three random words, long beats complex: UK NCSC, https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/three-random-words
# - Writing passwords down is fine if kept safe, out of sight, away from the computer: UK NCSC,
#   https://www.ncsc.gov.uk/files/Using-passwords-protect-devices-data-infographic.pdf
# - Google account, read 2026-12-18 (help pages): Security & sign-in › "How you sign in to Google" ›
#   2-Step Verification and Password: https://support.google.com/accounts/answer/185839,
#   https://support.google.com/accounts/answer/41078. Steps 5 and 7 name them. Translating: take the
#   words from the same pages in your language (?hl=<code>); some are machine translated.
# Translating: the example password in step 2 is four everyday words (the picture shows a bucket,
# a cloud, a wheel and a table). Write them in your language with plain letters.
short:
  - Long is better than clever. Three or four unrelated words in a row make a strong password.
  - Your email and your bank each get their own password. Never the same one twice.
  - Writing passwords in a notebook at home is fine. A note stuck to the screen is not.
  - Nobody honest asks for your password. Not the bank, not the police, not us.
explain:
  image: media/shared/explain/own-keys.svg
  alt: Three doors, each with its own key that looks different. Someone copied one key and opened the third door. The other two doors stay locked and have green ticks.
  lines:
    - A password is a key. Your email and your bank are doors.
    - If one key fits every door, one copy opens them all.
    - 'A key per door: a thief with one copy gets one door.'
    - The longer the key, the harder it is to copy.
steps:
  - title: A strong password is a long one
    kind: read
    text: |
      Scammers do not guess passwords by hand. Programs do it, with millions of tries every second.

      Such a program finds a short password fast. It does not find a long one. So length matters most.

      A name, a date of birth or “123456” are bad passwords. Programs try those first.
    image:
      src: media/shared/safety/password-length.svg
      alt: Two passwords. On the left a short one of four characters and an open padlock. On the right a long one and a closed padlock.
  - title: Build a password from words
    kind: do
    away: none
    text: |
      Choose three or four words that are not related to each other. Join them with hyphens.

      For example: **bucket-cloud-wheel-table**. Do not use this example, because everybody can see it. Make your own and write it on paper. You need it when you change a real password ([step 7](lesson:03-passwords/7)).

      Use plain letters from a to z. Letters with accents cannot be typed on every keyboard.
    image:
      src: media/shared/safety/password-words.svg
      alt: Four small drawings, a bucket, a cloud, a wheel and a table, joined with hyphens. An arrow points to a long password in four parts and a closed padlock.
    tip: The website asks for a capital letter and a number? Make the first letter a capital and add a number at the end.
  - title: A different password for each account
    kind: read
    text: |
      An account is your own place on a website or in an app, the one you sign in to.

      If you use the same password everywhere, it is enough that thieves steal it from one website. Then that password opens all your accounts.

      The email password matters most. Through your email, someone can change the passwords of all your other accounts.

      Start with two: make one password for your email and another one for your bank.
    image:
      src: media/shared/safety/password-each.svg
      alt: On the left one key opens three padlocks, which is the wrong way. On the right every padlock has its own key.
    tip: Your bank uses an app or codes to sign in, not a password? Then make the second password for another important account.
  - title: Write them in a notebook
    kind: do
    away: none
    text: |
      You do not have to remember every password. Write them by hand in a notebook. Next to each one, note which account it is for.

      Keep the notebook at home, away from the computer. Do not carry it with your phone or your wallet.
    image:
      src: media/shared/safety/password-notebook.svg
      alt: On the left a note with a password is stuck to the screen, which is the wrong way. On the right a notebook with passwords is kept at home.
    tip: Your phone may offer to remember a password. On your own phone, locked with a code or a fingerprint, you can say yes. On a device that is not yours, never.
    warning: Do not take photos of your passwords, and do not send them to yourself in a message or an email.
  - title: Switch on a second lock
    kind: do
    open: {url: https://myaccount.google.com/security, name: Google}
    text: |
      Switch on two-step verification for your most important accounts. Then, when you sign in from another phone or computer, a password (1) alone is not enough. A code that comes to your phone (2) is needed too.

      Even with your password, a stranger cannot sign in without your phone.

      Start with your email. Do you use Gmail? Press **Open myaccount.google.com**: Google's security page opens in a new tab. On that page, press **2-Step Verification** and follow the steps.
    image:
      src: media/shared/safety/two-step.svg
      alt: A password marked with the number 1 and a phone with a code marked with the number 2. Only the two together open the padlock.
    explain:
      image: media/shared/explain/second-lock.svg
      alt: A door with two padlocks. Someone holds a copied key, and the first padlock is open. The second padlock stays closed, because its key is in the owner's phone.
      lines:
        - It is a second lock on the same door.
        - Its key is new every time and comes only to your phone.
        - A thief with your password opens the first lock and stays outside.
    tip: Another email service? In its settings, open the part about security. There it may be called “2-step verification” or “two-factor authentication”. It is the same thing.
    warning: Never tell anyone the code from the message. Only you type it, and only where you are signing in yourself.
  - title: Nobody should ask for your password
    kind: read
    text: |
      A bank, the police, a public office and this website never ask for your password. Not by phone, not by message, not by email.

      Only you type your password, and only where you opened the website or the app yourself.

      Somebody asks for a password or a code? That is a scammer. End the call or delete the message.
    image:
      src: media/shared/safety/call-asks-code.svg
      alt: A phone with a call from an unknown number. The caller asks for a password and card details. The red key that ends the call is circled.
    tip: The [lesson about scams](lesson:04-scams) shows how to spot such calls and messages.
  - title: If somebody has learned your password
    kind: read
    text: |
      You told your password to another person, or typed it on a website you do not trust? Change it immediately.

      Change the email password first. For Gmail: on [Google's security page](https://myaccount.google.com/security), press **Password**. If you used the same password in other places, change it there too.

      If it was a bank password or a bank code, call your bank immediately.
    image:
      src: media/shared/safety/password-change.svg
      alt: An old key with a red cross. Next to it a new key with a green tick and a closed padlock.
---
After this lesson you will have two strong passwords and know where to keep them.
