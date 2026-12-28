---
# Translated from the Lithuanian lesson. Why: typing an email address with a smart TV's remote is slow and awkward, so
#   people don't sign in. With a phone it takes a few seconds. The code signs in the device whose screen shows it, so
#   a code someone sends you must never be typed. Next door: 212 (phone photos on the TV).
# Facts (read 2026-12-28):
# - YouTube Help, "Sign in to the YouTube app on your smart TV or game console"
#   (https://support.google.com/youtube/answer/3015415, also read in Lithuanian): choose "Sign in with your phone";
#   "Scan the QR code, or go to yt.be/activate on your phone, tablet, or computer, then enter the code on the screen."
#   The other way is to sign in with the remote. If it fails, check that the smart TV is on the same Wi-Fi network as
#   the phone.
# - The key opens https://youtube.com/activate, which leads to Google's page (checked 2026-12-28,
#   https://accounts.google.com/o/oauth2/device/usercode?hl=en): tab "Sign in - Google Accounts", heading "Connect a
#   device", "Enter the code displayed on your device", button "Continue". yt.be is a Belgian domain, so the lesson
#   doesn't open it.
# - The words for choosing and confirming the account on the phone aren't in the help, so they aren't quoted.
# Pictures: new wordless media/shared/tvcode/code.svg, menu.svg, phone.svg, account.svg (the address on the screen is a
#   grey bar without letters).
id: 484-tv-code
status: published
order: 753
group: device
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "4c3c035566cb", practice: "f8647f0d1111"}
title: Signing in to YouTube on the TV? Type the code on your phone
summary: Typing an email address with the TV remote takes ages. On the TV, choose to sign in with your phone; an address and a code appear. Open that address on your phone, type the code and choose your account.
minutes: 3
recipe: how-to
level: everyday
teaches: [tv-sign-in]
skills: {tv-sign-in: Sign in to YouTube on the TV with your phone}
short:
  - In the YouTube app on the TV, choose **Sign in with your phone**.
  - Press **Open youtube.com** and type the code from the TV screen.
  - Choose your Google account; the TV signs in by itself.
  - Only type your own TV's code. Never type a code someone sent you.
open: {url: https://youtube.com/activate, name: Google}
steps:
  - title: How does it work?
    kind: read
    text: |
      Typing an email address with the TV remote is slow and awkward. Signing in with your phone is easier: the TV shows a code (1), and you type it on your phone.
    image:
      src: media/shared/tvcode/code.svg
      alt: 'A TV. On the screen, an address, a row of boxes and a square QR code. 1: the row of boxes, outlined.'
  - title: What do you do?
    kind: read
    text: |
      You opened the YouTube app on the TV and want to sign in to your account. What's quicker?
    compare:
      - text: I type my email address letter by letter with the remote
        why: It works, but it's slow. The phone is quicker.
        good: false
      - text: I sign in with my phone
        why: Right. A short code is all it takes.
        good: true
  - title: Choose to sign in with your phone
    kind: do
    away: none
    text: In the YouTube app on the TV, use the remote to choose **Sign in with your phone** (1). An address and a code appear on the screen.
    image:
      src: media/shared/tvcode/menu.svg
      alt: 'A TV with a remote beside it. On the screen, two big buttons, one above the other. 1: the top one, outlined.'
      marked: [Sign in with your phone]
    warning: Only type the code from your own TV. Never type a code someone sent you; it would sign a stranger's device in to your account.
  - title: Type the code
    kind: do
    open: {url: https://youtube.com/activate, name: Google}
    text: Press **Open youtube.com**; Google's page for the code opens in a new tab.
    there: There, type the code from the TV screen (1) and press **Continue** (2).
    image:
      src: media/shared/tvcode/phone.svg
      alt: 'A phone''s browser with a page that has a code box and a blue button. 1: the code box, outlined. 2: the blue button, outlined.'
      marked: [Continue]
    tip: You can also scan the QR code on the TV screen with your phone; the page then opens by itself.
  - title: Choose your account
    kind: do
    text: Choose your Google account (1) and confirm. In a few seconds, the TV signs in.
    image:
      src: media/shared/tvcode/account.svg
      alt: 'On the phone screen, a list of accounts with round photos. 1: the first account, outlined.'
---
Not working? Check that the TV and the phone are on the same Wi-Fi network.

Want to show your phone's photos on the TV? See the lesson [“Show your phone's photos on the TV”](lesson:212-photos-on-tv).
