---
# Talk lesson: a signature in the Gmail app, your name and phone number under every email. Not learner text.
# Why this lesson: a quote or a request with no phone number gets no call; set it once and Gmail adds the number
#   itself. Topic: talk (email); the work topic holds AI lessons only.
# Facts (read 2026-12-27, https://support.google.com/mail/answer/8395, Android and iPhone tabs):
# - Android: "In the top left, tap Menu"; "Scroll to the bottom, then tap Settings"; "Choose the Google Account where
#   you want to add a signature"; "Tap Mobile signature"; "Enter the text for your signature"; "Tap OK".
# - iPhone: Menu › Settings › under "Compose and Reply", "Signature settings"; turn on "Mobile Signature"; add the
#   signature; tap the back arrow to save.
# - "If you don't create a signature in the Gmail app, new messages use the signature you created on your computer."
#   On a computer: Settings › See all settings › the Signature section › Save Changes.
# Pictures: wordless drawings (media/shared/email/gmail-menu-*.svg, signature-*.svg). The number is made up
#   (+000 600 ..., as in lesson 101).
id: 252-email-signature
status: published
order: 521
group: talk
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "87b7e8aac9ab", practice: "74c99f0e66da"}
unverified: "The app's screens are drawn from Google's help pages, not from a real screen"
title: Your name and phone number under every email
summary: A client read your email but doesn't have your number? A signature adds it under every email for you.
minutes: 3
recipe: how-to
level: everyday
teaches: [email-signature]
uses: [email-address]
skills: {email-signature: Set up an email signature}
platforms: [android, iphone]
short:
  - Open Gmail. At the top left, press the menu, then “Settings”.
  - On an Android phone, press your address and “Mobile signature”. On an iPhone, press “Signature settings” and turn on the switch.
  - Write your name and phone number, then save.
steps:
  - title: What makes a good signature?
    kind: read
    text: The signature will appear under every email you write on your phone. One or two lines are enough.
    compare:
      - text: Anna Berg, plumber, +000 600 00000
        why: This works. People will know straight away who's writing and how to call.
        good: true
      - text: Anna Berg, ID number and bank account
        why: These don't belong in an email. It can be forwarded to others too.
        good: false
      - text: A long poem and three photos
        why: Too long. The phone number will get lost among the lines.
        good: false
  - title: Open the settings
    kind: do
    away: true
    only: [android]
    text: Open Gmail. At the top left, press the menu (1), then **Settings** at the bottom (2).
    image:
      src: media/shared/email/gmail-menu-android.svg
      alt: 'Two Gmail screens. First: the list of emails, 1: the menu sign at the top left circled. Second: the open menu, 2: a row with a gear at the bottom circled.'
      marked: [Settings]
    tip: Can't see Settings? Scroll down the menu; it's right at the bottom.
  - title: Open the settings
    kind: do
    away: true
    only: [iphone]
    text: Open Gmail. At the top left, press the menu (1), then **Settings** at the bottom (2).
    image:
      src: media/shared/email/gmail-menu-iphone.svg
      alt: 'Two Gmail screens. First: the list of emails, 1: the menu sign at the top left circled. Second: the open menu, 2: a row with a gear at the bottom circled.'
      marked: [Settings]
    tip: Can't see Settings? Scroll down the menu; it's right at the bottom.
  - title: Write your signature
    kind: do
    away: true
    only: [android]
    text: Press your address, then **Mobile signature** (1). Write your name and phone number (2). Press **OK** (3).
    image:
      src: media/shared/email/signature-android.svg
      alt: 'Two screens. First: a list of settings, 1: one row circled. Second: a small window, 2: a text box with two lines circled, 3: a button at the bottom right circled.'
      marked: [Mobile signature, OK]
    tip: Have several addresses? Set the signature for the one you use to write to clients.
  - title: Write your signature
    kind: do
    away: true
    only: [iphone]
    text: Press **Signature settings** (1). Turn on the switch (2) and write your name and phone number (3). At the top left, press the arrow (4) to save it.
    image:
      src: media/shared/email/signature-iphone.svg
      alt: 'Two screens. First: a list of settings, 1: one row circled. Second: 2: a switch turned on, circled, 3: a text box with two lines, 4: a back arrow at the top left.'
      marked: [Signature settings]
    tip: This signature appears in the emails you write in the Gmail app on your phone.
---
Want to see what the signature looks like? Send an email to yourself; it will arrive with the signature at the bottom.

Do you also write emails on a computer? There the signature is set separately. Press the gear at the top right › “See all settings” › “Signature”, then “Save Changes” at the bottom.
