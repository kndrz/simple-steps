---
# Lesson: open a file sent by email (an attachment) and, if needed, save it on the device. Not learner text.
# Why this lesson: bills, contracts and letters from a school or a doctor come by email. Lesson 51 teaches sending, but
#   nothing taught opening and keeping. Next door: 51 (send a document), 53 (find a downloaded file), 04 (scams).
# Facts (read 2026-12-27, https://support.google.com/mail/answer/30719):
# - Computer: at the bottom of the message, point at the attachment and click Download; the browser saves attachments in
#   the downloads folder.
# - Android: open the email, tap Download (or Save to Drive).
# - iPhone: tap the attachment to open it; at the bottom of the screen choose an action: Download, Drive, Photos, Share.
#   For a file: "In the top right, tap Save to Drive" (https://support.google.com/mail/answer/30719?co=GENIE.Platform%3DiOS).
# - Safety: "If the email looks suspicious, don't reply and don't download the attachment." (same page). Hence one calm
#   line: don't open an unexpected file from a stranger.
# Buttons without words are described by their look (an arrow pointing down, a triangle), as in lesson 236.
# Pictures: wordless drawings shared by every language (media/shared/attach/).
id: 243-open-attachment
status: published
order: 512
group: internet
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "27753d06f16d", practice: "1c04867b5f98"}
unverified: "Nobody has seen on a real screen whether the iPhone Gmail app shows the same row of signs at the bottom for a PDF as for a photo, or whether Esc closes the attachment preview on a computer"
title: Open a file sent by email
summary: Got an email with a bill or a photo? Open the attachment and, if you need to, save it on your device.
minutes: 3
recipe: how-to
level: everyday
teaches: [open-attachment]
skills: {open-attachment: Open and save an email attachment}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Open the email with the paperclip. The attachment is at the bottom of the email.
  - Press the attachment and it opens.
  - Want to keep the file? Press the arrow pointing down, and the file is saved on your device.
  - Don't open an unexpected file from a sender you don't know.
steps:
  - title: Which attachment should you open?
    kind: read
    text: In the list, a paperclip marks an email with a file. Open an attachment you were expecting, or one that someone you know sent.
    compare:
      - text: A bill you were expecting, from the usual sender
        why: Open it. You know the sender, and you were expecting the email.
        good: true
      - text: An unexpected “urgent” file from a stranger
        why: Don't open it; viruses are often sent this way. Delete the email.
        good: false
  - title: Open the attachment
    kind: do
    only: [android, iphone]
    away: true
    text: In the Gmail app, open the email with the paperclip (1). At the bottom of the email, press the attachment (2). It opens on the phone.
    image:
      src: media/shared/attach/attach-open-phone.svg
      alt: 'Two phones. 1: in the list of emails, a line with a paperclip is ringed. 2: at the bottom of the open email, the attachment card is ringed.'
    tip: Using a different email service? There, too, the attachment is at the bottom of the email.
  - title: Open the attachment
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://mail.google.com, name: Gmail}
    text: You open the email with the file on the Gmail website. The attachment is at the bottom of the email.
    there: There, open the email with the paperclip and click the attachment card at the bottom (1).
    image:
      src: media/shared/attach/attach-open-computer.svg
      alt: 'The Gmail website. 1: at the bottom of the open email, the attachment card is ringed.'
    tip: Using a different email service? There, too, the attachment is at the bottom of the email.
  - title: Save it on the phone
    kind: do
    only: [android]
    away: true
    text: Want to keep the file? Go back to the email. On the attachment card, press the download sign, an arrow pointing down (1). The file is saved on the phone, in the downloads folder.
    image:
      src: media/shared/attach/attach-save-android.svg
      alt: 'A phone with an open email. On the right, the attachment card enlarged. 1: the sign with an arrow pointing down is ringed; next to it, a triangle.'
    tip: The triangle next to it saves the file in Google Drive, on the internet, not on the phone.
  - title: Save it on the phone
    kind: do
    only: [iphone]
    away: true
    text: Want to keep the file? At the bottom of the open attachment, press the download sign, an arrow pointing down (1). The file is saved on the phone.
    image:
      src: media/shared/attach/attach-save-iphone.svg
      alt: 'A phone with an open document. At the bottom, four signs. Enlarged on the right: 1: the first sign, with an arrow pointing down, is ringed.'
    tip: No signs at the bottom? At the top right, press the triangle, and the file is saved in Google Drive.
  - title: Save it on the computer
    kind: do
    only: [windows, mac, chromebook]
    text: Want to keep the file? Press Esc to close the preview. Point the mouse at the attachment card and click the arrow pointing down (1). The file is saved in the downloads folder.
    image:
      src: media/shared/attach/attach-save-computer.svg
      alt: 'The Gmail website. The mouse pointer on the attachment card, which has gone darker. 1: a round sign with an arrow pointing down is ringed.'
    tip: The triangle next to it saves the file in Google Drive, on the internet, not on the computer.
---
The file stays in the email until you delete the email. Saving it is worth it when you want to print the file or send it somewhere else. [Find a downloaded file](lesson:53-find-download) shows where a saved file goes.

No email with an attachment, but want to try? Send yourself a photo, as [Send a document by email](lesson:51-send-attachment) shows.
