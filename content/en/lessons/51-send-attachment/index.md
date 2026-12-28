---
# Everyday lesson: sending a document or a photo by email (Gmail). Not learner text.
# Facts checked 2026-12-25 (Gmail Help, "Send attachments with your Gmail message",
# https://support.google.com/mail/answer/6584):
# - Android and iPhone: "At the bottom right, tap Compose", "At the top right, tap Attach", then the menu: Photos,
#   Camera, Files (iPhone also Google Photos, Google Drive).
# - Computer: "Click Compose", "At the bottom, click Attach", choose the files, "Click Open" (a Mac's Safari names the key otherwise, so the text says "double-click").
# - The send key is "Send" (Gmail Help, https://support.google.com/mail/answer/9259856). On a phone it is the arrow at the top.
# - The names of the To and Subject fields were not read in a source: the text writes them in quotes (“To”, “Subject”), not in bold; the site footer already says “To”. On a phone the sender line (your address) is above “To”, so not “the first line”.
# - Translators: take Gmail's key names from Gmail Help in your language (https://support.google.com/mail/answer/6584?hl=xx).
# - In a personal Gmail account attachments together may be up to 25 MB; bigger ones go as a Google Drive link.
# - The step 1 message is made up; the address is .example (nobody owns it).
# Pictures: wordless drawings shared by every language (media/shared/email/email-*.svg).
id: 51-send-attachment
status: published
translatedFrom: {lang: lt, source: "dcd810485026", practice: "13375764188c"}
order: 276
group: internet
reviewed: 2026-12-25
title: Send a document by email
summary: Need to send a bill, a form or a photo? Attach it to an email. The first one goes to yourself.
minutes: 5
recipe: how-to
level: everyday
teaches: [send-attachment]
skills: {send-attachment: Send a document or a photo by email}
uses: [email-address, take-photo]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Open Gmail and press **Compose**.
  - In the “To” line, type their address; in the “Subject” line, what it is.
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

      The first email goes to yourself. In the “To” line, type your own email address; in the “Subject” line, “Test”.
    image:
      src: media/shared/email/email-compose-phone.svg
      alt: 'A list of emails on a phone. 1: the key with a pencil at the bottom right, circled. On the right it is shown bigger.'
      marked: [Compose]
    tip: Another email app? Look for a pencil or a “New message” button.
  - title: Start an email to yourself
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://mail.google.com, name: Gmail}
    text: You'll send the first email from Gmail to yourself.
    there: There, click **Compose** (1). In the “To” line, type your own email address; in the “Subject” line, “Test”.
    image:
      src: media/shared/email/email-compose-computer.svg
      alt: 'Email in a browser on a computer. 1: the key with a pencil at the top left, circled.'
      marked: [Compose]
    tip: Another email app? Look for a pencil or a “New message” button.
  - title: Attach a photo
    kind: do
    only: [android, iphone]
    away: true
    text: Press the paper clip, **Attach** (1), at the top, then **Photos** (2), and choose any photo.
    image:
      src: media/shared/email/email-attach-phone.svg
      alt: 'A phone with a new email and a menu open at the bottom. Shown bigger on the right: 1, the paper clip at the top, circled; 2, in the menu, the first line with a picture, circled.'
      marked: [Attach, Photos]
    tip: A document, not a photo? Choose “Files” instead of “Photos”. The phone asks whether Gmail may see your photos? Allow it.
  - title: Attach a photo
    kind: do
    only: [windows, mac, chromebook]
    text: At the bottom of the email, click the paper clip, **Attach** (1). Double-click any photo or file.
    image:
      src: media/shared/email/email-attach-computer.svg
      alt: 'A new email window on a computer. 1: the paper clip at the bottom of the window, circled.'
      marked: [Attach]
    tip: 'Cannot find the file? On the left of the window, click “Downloads” or “Pictures” (on a Mac, “Downloads” or “Photos”). Downloaded files and photos are most often there.'
  - title: Send it and check
    kind: do
    only: [android, iphone]
    away: true
    text: |
      Check that the photo is in the email: that is the attachment. Then press the arrow, **Send** (1), at the top right.

      In a minute it arrives among your emails. Is it there? It worked.
    image:
      src: media/shared/email/email-send-phone.svg
      alt: 'A new email on a phone with a photo attached. 1: the arrow at the top right, circled. On the right it is shown bigger.'
      marked: [Send]
    tip: No email? Wait one more minute and check that the address in the “To” line has no typo.
  - title: Send it and check
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Check that the file name shows at the bottom of the email: that is the attachment. Then click **Send** (1).

      In a minute it arrives among your emails. Is it there? It worked.
    image:
      src: media/shared/email/email-send-computer.svg
      alt: 'A new email window with a file attached. 1: the dark key at the bottom left, circled.'
      marked: [Send]
    tip: No email? Wait one more minute and check that the address in the “To” line has no typo.
  - title: Now a real document
    sensitive: true
    kind: do
    only: [android, iphone]
    away: true
    text: |
      Send your bill, form or photo the same way, with their address in the “To” line. In the “Subject” line, say what it is, for example “Bill”.

      Before you press **Send** (1), check that the attachment shows in the email.
    image:
      src: media/shared/email/email-send-phone.svg
      alt: 'A new email on a phone with a photo attached. 1: the arrow at the top right, circled. On the right it is shown bigger.'
      marked: [Send]
    tip: 'Got the address in a message? Copy it and paste it: not one letter wrong.'
  - title: Now a real document
    sensitive: true
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Send your bill, form or photo the same way, with their address in the “To” line. In the “Subject” line, say what it is, for example “Bill”.

      Before you click **Send** (1), check that the attachment shows in the email.
    image:
      src: media/shared/email/email-send-computer.svg
      alt: 'A new email window with a file attached. 1: the dark key at the bottom left, circled.'
      marked: [Send]
    tip: 'Got the address in a message? Copy it and paste it: not one letter wrong.'
---
In another email app, look for a pencil (new email) and a paper clip (attachment).
