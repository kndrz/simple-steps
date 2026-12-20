---
id: 03-passwords
status: published
translatedFrom: {lang: lt, source: "154e74cea523", practice: "563e6f91201e"}
order: 3
group: safe
reviewed: 2026-12-20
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
# - Read 2026-12-19: opening 2-Step Verification or Password "you might need to sign in"; the same
#   2-Step Verification page turns it off and gives backup codes for a lost phone (step 5 tip):
#   https://support.google.com/accounts/answer/1064203, https://support.google.com/accounts/answer/1187538
# - Read 2026-12-20: 41078 "click Password … Enter your new password, then select Change Password"; its
#   "Change your password" link falls back to https://myaccount.google.com/signinoptions/password (step 7's
#   key: sign-in, then the password page). Signed out, myaccount.google.com/security shows "Security … sign in
#   to your account" and the key "Sign in" (step 5).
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

      For example: “bucket-cloud-wheel-table”. Do not use this example: make your own. Write it down: step 4 shows where to keep it.

      Write the words in plain letters, without accents.
    image:
      src: media/shared/safety/password-words.svg
      alt: Four small drawings, a bucket, a cloud, a wheel and a table, joined with hyphens. An arrow points to a long password in four parts and a closed padlock.
    tip: |
      Everybody can see the example, so it is not safe. Letters with accents cannot be typed everywhere. You need the password on paper when you change a real password ([step 7](lesson:03-passwords/7)).

      The website asks for a capital letter and a number? Make the first letter a capital and add a number at the end.
  - title: A different password for each account
    kind: read
    text: |
      An account is your place on a website or in an app that you sign in to.

      One password everywhere? Thieves only need to steal it from one website, and that password opens all your accounts.

      Start with two: one for your email, one for your bank or another important account.
    image:
      src: media/shared/safety/password-each.svg
      alt: On the left one key opens three padlocks, which is the wrong way. On the right every padlock has its own key.
    tip: The email password matters most. Through your email, someone can change the passwords of all your other accounts. Your bank uses no password to sign in? Then make the second one for another important account.
  - title: Write them in a notebook
    kind: do
    away: none
    text: |
      Write your passwords by hand in a notebook. Next to each one, note which account it is for.

      Keep the notebook at home, away from the computer. Do not carry it with your phone or wallet.
    image:
      src: media/shared/safety/password-notebook.svg
      alt: On the left a note with a password is stuck to the screen, which is the wrong way. On the right a notebook with passwords is kept at home.
    tip: You do not have to remember every password. Your phone may offer to remember a password. On your own phone, locked with a code or a fingerprint, you can say yes. On a device that is not yours, never.
    warning: Do not photograph your passwords or send them to yourself in a message or an email.
  - title: Switch on a second lock
    kind: do
    open: {url: https://myaccount.google.com/security, name: Google}
    text: |
      Do you use Gmail? Press **Open myaccount.google.com**. Asked to sign in? Press **Sign in**, then type your Gmail address and password.

      Then press the line **2-Step Verification** (1) and do what Google asks.
    image:
      src: media/shared/safety/two-step-page.svg
      alt: 'A phone at myaccount.google.com, its security page: tabs at the top, then cards. The card about how you sign in is enlarged beside it: 1 marks its first line.'
      marked: [2-Step Verification]
    explain:
      image: media/shared/explain/second-lock.svg
      alt: A door with two padlocks. Someone holds a copied key, and the first padlock is open. The second padlock stays closed, because its key is in the owner's phone.
      lines:
        - It is a second lock on the same door.
        - Its key is new every time and comes only to your phone.
        - A thief with your password opens the first lock and stays outside.
    tip: |
      From then on, signing in needs your password and a code from your phone. The code is needed when you sign in from another phone or computer. Even with your password, a stranger cannot sign in without your phone. Start with your email, then your other important accounts.

      You do not remember your Gmail password? The window that asks for it has a link for a forgotten password. The 2-Step Verification page also gives you backup codes, for when you lose your phone. Write them in your notebook. You can switch 2-Step Verification off on the same page.

      Another email service? In its settings, open the part about security. There it may be called “2-step verification” or “two-factor authentication”. It is the same thing.
    warning: Only you type the code. Never tell it to anyone.
  - title: Nobody should ask for your password
    kind: read
    text: |
      A bank, the police, a public office and this website never ask for your password.

      Only you type your password, only on a website or app you opened yourself.

      Somebody calls or writes and asks for a password or a code? That is a scammer. End the call or delete the message.
    image:
      src: media/shared/safety/call-asks-code.svg
      alt: A phone with a call from an unknown number. The caller asks for a password and card details. The red key that ends the call is circled.
    tip: They never ask for it by phone, by message or by email. The [lesson about scams](lesson:04-scams) shows how to spot such calls and messages.
  - title: Change your password
    kind: do
    open: {url: https://myaccount.google.com/signinoptions/password, name: Google}
    text: |
      Somebody learned your password? Is it short, or the same in several places? Change it now.

      Gmail: press **Open myaccount.google.com** and sign in. Type the new password from your notebook, then press **Change Password**.
    image:
      src: media/shared/safety/password-page.svg
      alt: A phone at myaccount.google.com, its password page. Enlarged on the right, two fields for the new password, and under them the button is circled.
      marked: [Change Password]
    tip: Others learn your password when you tell it to someone or type it on a website you do not trust. To sign in, use your current password. Another email service? Change the password in its settings, in the part about security.
    warning: A bank password or code? Call your bank now.
---
After this lesson you will have two strong passwords and know where to keep them.
