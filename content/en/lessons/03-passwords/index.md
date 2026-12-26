---
id: 03-passwords
status: published
unverified: "step 3 follows Google's help page (answer 41078, read 2026-12-20): nobody saw the password page and its Change Password button signed in. Signed out, step 3's address opens Google's sign-in page (read 2026-12-24)"
translatedFrom: {lang: lt, source: "c3e1aa6540f0", practice: "f09fa310e568"}
order: 84
group: safe
reviewed: 2026-12-24
title: Safe passwords
summary: How to make a password that is hard to guess and easy to remember, and where to keep it.
minutes: 5
recipe: stay-safe
level: everyday
sensitive: true
teaches: [strong-password]
# Facts checked 2026-12-14:
# - Three random words, long beats complex: UK NCSC, https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/three-random-words
# - Writing passwords down is fine if kept safe, out of sight, away from the computer: UK NCSC,
#   https://www.ncsc.gov.uk/files/Using-passwords-protect-devices-data-infographic.pdf
# - Google account, read 2026-12-18 and 2026-12-20 (help pages): 41078 "click Password … Enter your new
#   password, then select Change Password"; "you might need to sign in"; its "Change your password" link
#   falls back to https://myaccount.google.com/signinoptions/password (step 3's key):
#   https://support.google.com/accounts/answer/41078. Translating: take the words from the same page in
#   your language (?hl=<code>); some are machine translated.
# - Read live 2026-12-24 (a phone-sized browser, signed out): step 3's key opens Google's sign-in page,
#   which goes on to the password page once signed in. The password page itself was not seen:
#   unverified: stays.
# Translating: the example passwords in step 1 and the test are everyday words of your language, written
# with plain letters; the first one in step 1 is a first name and a year.
short:
  - Long is better than clever. Three or four unrelated words in a row make a strong password.
  - Your email and your bank each get their own password. Never the same one twice.
  - Writing passwords in a notebook at home is fine. A note stuck to the screen is not.
  - Start with your email password. Through your email, all the others can be changed.
explain:
  image: media/shared/explain/own-keys.svg
  alt: Three doors, each with its own key that looks different. Someone copied one key and opened the third door. The other two doors stay locked and have green ticks.
  lines:
    - A password is a key. Your email and your bank are doors.
    - If one key fits every door, one copy opens them all.
    - 'A key per door: a thief with one copy gets one door.'
    - The longer the key, the harder it is to copy.
steps:
  - title: Which password is better?
    kind: read
    text: |
      A long password beats a clever one.
    compare:
      - text: Ruth1975
        why: A name and a year are easy to guess.
        good: false
      - text: bucket-cloud-wheel-table
        why: Four unrelated words are hard to guess and easy to remember.
        good: true
      - text: Bucket-cloud-wheel-table7
        why: For a website that asks for a capital letter and a number.
        good: true
  - title: Make up your own
    kind: do
    away: none
    text: |
      Think of three or four unrelated words and join them with hyphens, without accents. Write it in a notebook you keep at home.
    image:
      src: media/shared/safety/password-notebook.svg
      alt: On the left a note with a password is stuck to the screen, which is the wrong way. On the right a notebook with passwords is kept at home.
    tip: 'Do not use the words of the example: make up your own. Your phone offers to remember the password? On your own phone, locked with a code or a fingerprint, you can say yes.'
  - title: Change your email password
    kind: do
    open: {url: https://myaccount.google.com/signinoptions/password, name: Google}
    text: |
      The button below opens the Gmail password page. If your email is with another service, change the password in its settings.
    there: There, sign in, type the password you made up in both boxes and press **Change Password**.
    image:
      src: media/shared/safety/password-page.svg
      alt: A computer and a phone at myaccount.google.com, its password page. Two fields for the new password, and under them the button, circled on both.
      marked: [Change Password]
    tip: 'That page asks you to sign in first: use your current password. In another email service, the password is in the settings, under security. Someone knows your bank password or code? Call your bank.'
---
After this lesson you will have a strong email password and know where to keep it.
