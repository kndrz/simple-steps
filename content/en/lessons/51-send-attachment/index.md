---
# Everyday lesson: sending a document or a photo by email (Gmail). Not learner text.
# Facts checked 2026-12-25 (Gmail Help, "Send attachments with your Gmail message",
# https://support.google.com/mail/answer/6584):
# - Android and iPhone: "At the bottom right, tap Compose", "At the top right, tap Attach", then the menu: Photos,
#   Camera, Files (iPhone also Google Photos, Google Drive).
# - Computer: "Click Compose", "At the bottom, click Attach", choose the files, "Click Open" (a Mac's Safari names the key otherwise, so the text says "double-click").
# - The send key is "Send" (Gmail Help, https://support.google.com/mail/answer/9259856). On a phone it is the arrow at the top.
# - The names of the To and Subject fields were not read in a source: the text says "the recipient line", not the word. On a phone the sender line (your address) is above it, so not "the first line".
# - In a personal Gmail account attachments together may be up to 25 MB; bigger ones go as a Google Drive link.
# - The step 1 message is made up; the address is .example (nobody owns it).
# Pictures: wordless drawings shared by every language (media/shared/email/email-*.svg).
id: 51-send-attachment
status: published
translatedFrom: {lang: lt, source: "f10f8c3b6a8c", practice: "381044384f3c"}
order: 276
group: internet
reviewed: 2026-12-25
title: Send a document by email
summary: Need to send a bill, a form or a photo? Attach it to an email. The first one goes to yourself, to try.
minutes: 5
recipe: how-to
level: everyday
teaches: [send-attachment]
skills: {send-attachment: Send a document or a photo by email}
uses: [email-address, take-photo]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Open Gmail and press **Compose**.
  - In the recipient line, type their address.
  - Press the paper clip, **Attach**, and choose the photo or file.
  - Check that the attachment shows in the email, then press **Send**.
steps:
  - title: Why it helps
    kind: read
    text: You can do what this message asks in a few minutes. The first email goes to yourself, to try; then you send a real one.
    example:
      got:
        from: Sam, the accountant
        text: 'Please send a photo of the bill by email: accounts@company.example. Thanks!'
  - title: Start an email to yourself
    kind: do
    only: [android, iphone]
    away: true
    text: |
      Open the Gmail app and press **Compose** (1) at the bottom right.

      In the recipient line, where the cursor blinks, type your own email address: the first email goes to yourself.
    image:
      src: media/shared/email/email-compose-phone.svg
      alt: 'A list of emails on a phone. 1: the key with a pencil at the bottom right, circled. On the right it is shown bigger.'
      marked: [Compose]
    tip: Another email app? Look for a pencil or a “New message” key.
  - title: Start an email to yourself
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://mail.google.com, name: Gmail}
    text: The first email goes to yourself.
    there: There, click **Compose** (1) and type your own email address in the recipient line.
    image:
      src: media/shared/email/email-compose-computer.svg
      alt: 'Email in a browser on a computer. 1: the key with a pencil at the top left, circled.'
      marked: [Compose]
    tip: Another email app? Look for a pencil or a “New message” key.
  - title: Attach a photo
    kind: do
    only: [android, iphone]
    away: true
    text: Press the paper clip, **Attach** (1), at the top, then **Photos** (2), and choose any photo.
    image:
      src: media/shared/email/email-attach-phone.svg
      alt: 'Two phones with a new email. 1: the paper clip at the top, circled. 2: in the menu that opened at the bottom, the first line with a picture, circled.'
      marked: [Attach, Photos]
    tip: A document, not a photo? Choose **Files** instead of **Photos**.
  - title: Attach a photo
    kind: do
    only: [windows, mac, chromebook]
    away: none
    text: At the bottom of the email, click the paper clip, **Attach** (1). Double-click any photo or file.
    image:
      src: media/shared/email/email-attach-computer.svg
      alt: 'A new email window on a computer. 1: the paper clip at the bottom of the window, circled.'
      marked: [Attach]
  - title: Send it and check
    kind: do
    only: [android, iphone]
    away: true
    text: |
      Look that the photo shows in the email, then press the arrow, **Send** (1), at the top right.

      In a minute the email with the photo is among the emails you got. Is it there? It worked.
    image:
      src: media/shared/email/email-send-phone.svg
      alt: 'A new email on a phone with a photo attached. 1: the arrow at the top right, circled. On the right it is shown bigger.'
      marked: [Send]
    tip: No email? Wait one more minute and check that the address in the recipient line has no typo.
  - title: Send it and check
    kind: do
    only: [windows, mac, chromebook]
    away: none
    text: |
      Look that the photo shows in the email, then click **Send** (1).

      In a minute the email with the photo is among the emails you got. Is it there? It worked.
    image:
      src: media/shared/email/email-send-computer.svg
      alt: 'A new email window with a file attached. 1: the dark key at the bottom left, circled.'
      marked: [Send]
    tip: No email? Wait one more minute and check that the address in the recipient line has no typo.
  - title: Now a real document
    kind: do
    only: [android, iphone]
    away: true
    text: |
      What do you need to send: a bill, a form, a photo? Do the same, only type the other person's address in the recipient line.

      Before you press **Send** (1), check that the attachment shows in the email.
    image:
      src: media/shared/email/email-send-phone.svg
      alt: 'A new email on a phone with a photo attached. 1: the arrow at the top right, circled. On the right it is shown bigger.'
      marked: [Send]
    tip: 'Got the address in a message? Copy it and paste it: not one letter wrong.'
  - title: Now a real document
    kind: do
    only: [windows, mac, chromebook]
    away: none
    text: |
      What do you need to send: a bill, a form, a photo? Do the same, only type the other person's address in the recipient line.

      Before you click **Send** (1), check that the attachment shows in the email.
    image:
      src: media/shared/email/email-send-computer.svg
      alt: 'A new email window with a file attached. 1: the dark key at the bottom left, circled.'
      marked: [Send]
    tip: 'Got the address in a message? Copy it and paste it: not one letter wrong.'
---
Works with any email: the keys look alike and sit in almost the same places.
