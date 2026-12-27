---
# Lesson: one email to many people, their addresses in "Bcc". Not learner text.
# Why: a residents' group, a parents' committee or a tradesperson's clients - with every address in "To", everyone
#   sees all of them and can reply to all. "Bcc" hides them.
# Facts (Gmail Help, "Send or unsend Gmail messages", read 2026-12-27, https://support.google.com/mail/answer/2819488):
# - Computer: "click Compose"; "In the To field, add recipients. You can also add recipients in the Cc and Bcc
#   fields"; "click Send". Android: the same fields; Compose is at the bottom right (lesson 51), Send is the arrow at
#   the top (lesson 116).
# - The down arrow at the end of the To row that shows Cc and Bcc is not in the help: see unverified.
# - "Reply all" goes to the sender and everyone in To and Cc (lesson 116), so it never reaches hidden recipients.
# - Field names (To, Cc, Bcc) are in quotes, not bold, as in lessons 51 and 116.
# Pictures: wordless drawings (media/shared/bcc/).
id: 262-email-bcc
status: published
unverified: "the down arrow at the end of the To box in the Gmail app not seen on a real phone; the help only says recipients can also go in Cc and Bcc"
translatedFrom: {lang: lt, source: "08a3a5790b24", practice: "fa2e021fbbe5"}
order: 531
group: talk
reviewed: 2026-12-27
title: 'An email to many people: put the addresses in Bcc'
summary: Everyone who gets the email sees the addresses in “To”. Put them in “Bcc” and they stay hidden – each person sees only their own.
minutes: 3
recipe: how-to
level: everyday
teaches: [email-bcc]
uses: [email-address]
skills: {email-bcc: Send one email to many people with their addresses hidden}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Writing to many people? Put their addresses in “Bcc”, not in the “To” box.
  - In the Gmail app, press the down arrow at the end of the “To” box – “Cc” and “Bcc” appear.
  - On a computer, click **Bcc** at the end of the “To” box.
  - Each person sees only their own address and yours, and their reply to all reaches only you.
open: {url: https://mail.google.com, name: Gmail}
steps:
  - title: Why not “To”
    kind: read
    text: Everyone who gets the email sees the addresses in “To” and “Cc”. Strangers learn each other's addresses, and pressing “Reply all” sends a reply to everyone. Here is the same invitation to 40 neighbours.
    compare:
      - text: All 40 addresses in “To”
        why: Everyone sees every address. One neighbour's reply to all goes to 40 people.
        good: false
      - text: All 40 addresses in “Bcc”
        why: Each person sees only their own address, and replies come only to you.
        good: true
  - title: Open the “Bcc” box
    kind: do
    only: [android, iphone]
    away: true
    text: Open Gmail and press **Compose** at the bottom right (1). At the end of the “To” box, press the down arrow (2) – the “Cc” and “Bcc” boxes appear.
    image:
      src: media/shared/bcc/phone-open.svg
      alt: 'Two phones. 1 – on the left, in the list of emails, the button with a pencil at the bottom right is ringed. On the right, a new email. 2 – the down arrow at the end of the “To” row is ringed.'
      marked: [Compose]
    tip: Using another email app? Look for “Bcc” next to the “To” box.
  - title: Add the addresses and send
    kind: do
    only: [android, iphone]
    away: true
    text: Type the addresses in the “Bcc” box (1). In “To”, put your own address or leave it empty. Write your email and press **Send** at the top (2).
    image:
      src: media/shared/bcc/phone-bcc.svg
      alt: 'A new email on a phone, one address in the “To” row. 1 – the “Bcc” row with three addresses is ringed. 2 – the send arrow at the top is ringed.'
      marked: [Send]
    tip: In your sent email, Gmail shows you all the addresses. The people who got it don't see them.
  - title: Open the “Bcc” box
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://mail.google.com, name: Gmail}
    text: |
      On a computer, in Gmail, one click opens the “Bcc” box.
    there: There, click **Compose** (1), then **Bcc** at the end of the “To” box (2).
    image:
      src: media/shared/bcc/computer.svg
      alt: 'Gmail on a computer screen. 1 – the button with a pencil at the top left is ringed. A new email window at the bottom right. 2 – the second short link at the end of the “To” row is ringed.'
      marked: [Compose, Bcc]
    tip: Using another email app? Look for “Bcc” next to the “To” box.
  - title: Add the addresses and send
    kind: do
    only: [windows, mac, chromebook]
    text: Type the addresses in the “Bcc” box (1). In “To”, put your own address or leave it empty. Write your email and click **Send** (2).
    image:
      src: media/shared/bcc/computer-send.svg
      alt: 'Gmail on a computer screen, a new email window. 1 – the “Bcc” row with three addresses is ringed. 2 – the blue send button at the bottom left is ringed.'
      marked: [Send]
    tip: In your sent email, Gmail shows you all the addresses. The people who got it don't see them.
---
Do the same when you send prices to clients or an invitation to the whole street. Each person's address is their own business. When people need to see each other and talk together, for example in a work team, put them in “To”.
