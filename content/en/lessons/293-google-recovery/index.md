---
# Safety lesson: a recovery phone number and email address in a Google Account. Not learner text.
# This is the general version every fork starts from: it names no country and no person.
# Why: after a forgotten password or a takeover, Google sends a code to the recovery phone or email; without them,
# getting the account back may fail. Lessons 76 (a new password) and 80 (2-Step Verification) are next door; lesson
# 207 uses the same style of Google pages.
# Facts (read 2026-12-27, https://support.google.com/accounts/answer/183723):
# - "Open your Google Account", "Click Security & sign-in", under "How you sign in to Google": "Recovery phone" and
#   "Recovery email"; "You might need to sign in".
# - Phone: to get a sign-in code, to keep others from using your account without permission; email: "choose an email
#   address you use regularly, not the one you use to sign in to your Google Account".
# - Changes can take up to 7 days; meanwhile codes may still go to the old details (help page, 2026-12-06 copy).
# - The link https://myaccount.google.com/security opens Security & sign-in directly.
# - Help gives no names for the keys on the number and code screens: the lesson shows the boxes in the drawing.
# Translating: take Google's words in your language from the same help page (choose your language at the bottom).
# Pictures: wordless drawings (media/shared/recovery/): the security page with its list zoomed in; the number box and
# six code boxes with a text message; the row with an envelope and the email box.
id: 293-google-recovery
status: published
order: 562
group: safe
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "3ae671eda1ed", practice: "b67dc9da7f37"}
sensitive: true
unverified: "The row names come from Google's help page; nobody has seen the number and code screens on a real device"
title: Get ready to recover your Google account
summary: Forgot your password, or someone took over the account? Google sends a code to your phone or another email address, if you add them now.
minutes: 3
recipe: how-to
level: everyday
teaches: [recovery-info]
skills: {recovery-info: Add a recovery phone and email}
uses: [email-address]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Open your Google Account's [security page](https://myaccount.google.com/security) and sign in.
  - Press **Recovery phone**, type your number, then the code from the text message.
  - Press **Recovery email** and type another address of yours, not the one you sign in with.
  - Changed your phone number? Update it here too.
steps:
  - title: Which email address to add?
    kind: read
    text: The recovery email gets a code when you can't get into the account. So not every address will do.
    compare:
      - text: Another email address of yours that you read often
        why: Good. You'll see the code at once.
        good: true
      - text: The same address you sign in with
        why: No. You can't read the mail of a locked account.
        good: false
      - text: An old work address you no longer check
        why: No. The code would go where you won't see it.
        good: false
    tip: No other address? The phone number is enough.
  - title: Open the security page
    kind: do
    open: {url: https://myaccount.google.com/security, label: myaccount.google.com, name: Google}
    text: Your Google Account's security page opens. If asked, sign in to your Google Account.
    there: There, press **Recovery phone** (1).
    image:
      src: media/shared/recovery/open.svg
      alt: 'A page with a list of rows. Zoomed in on the right: four rows; 1: the third one, with a phone sign, outlined.'
      marked: [Recovery phone]
    tip: Can't see the row? Scroll down to the section “How you sign in to Google”.
  - title: Type your phone number
    kind: do
    away: notice
    text: Type your mobile number (1) and press the blue key. A text message with a code arrives; type the code (2).
    warning: Never tell this code to anyone.
    image:
      src: media/shared/recovery/phone.svg
      alt: 'Two pages. 1: the number box, outlined. 2: on the next page, six code boxes, outlined; at the top, a text message with six signs.'
    tip: On a phone, read the code in the notification, without opening the message. A number is already there? Check that it really is your current one.
  - title: Add an email address
    kind: do
    text: Go back to the security page and press **Recovery email** (1). Type another address of yours (2) and press the blue key.
    image:
      src: media/shared/recovery/email.svg
      alt: 'Two pages. 1: in the list, the row with an envelope sign, outlined. 2: on the next page, the email box, outlined.'
      marked: [Recovery email]
    tip: If Google sends a code to that address, open the email and type the code.
---
Forgot your password? Google sends a code to this phone or address; lesson [Forgot your password? Make a new one](lesson:76-reset-password) shows how to make a new password.

Changed your phone number or email? Update them here. 2-Step Verification protects the account even better: [Protect your email with your phone](lesson:80-two-step).
