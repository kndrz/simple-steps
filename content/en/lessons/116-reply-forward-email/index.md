---
# Everyday lesson: replying to an email and forwarding it (Gmail). Not learner text.
# Facts checked 2026-12-26 (Gmail Help):
# - Reply ("Reply to messages in Gmail", https://support.google.com/mail/answer/6585): on a phone "At the bottom of
#   the message, tap", on a computer the keys are under the message: Reply ("Send the message to the sender"),
#   Reply all ("Send the message to the sender and anyone in the "To:" and "Cc:" lines"), Forward ("Send the message
#   to another recipient"); "Enter a message"; "Tap Send" (on a phone the arrow at the top, as in lesson 51).
# - Forward ("Forward an email", https://support.google.com/mail/answer/15162918): "At the bottom of the email,
#   click Forward", "In the email, add your recipients", "Click Send".
# - Help calls the field "To:"; the text writes it in quotes, not in bold, as lesson 51 does.
# - A safe practice: the learner forwards an email to themselves, then replies to it; both land in their own inbox.
# - "noreply" addresses: nobody usually reads what is sent to them, hence the line on the cover.
# - Translators: take Gmail's key names from Gmail Help in your language
#   (https://support.google.com/mail/answer/6585?hl=xx).
# Pictures: wordless drawings shared by every language (media/shared/email/email-reply-*.svg,
# email-forward-*.svg).
id: 116-reply-forward-email
status: published
translatedFrom: {lang: lt, source: "c1922c041d3a", practice: "520109b44564"}
order: 356
group: internet
reviewed: 2026-12-26
title: Reply to an email or forward it
summary: An email needs an answer, or someone else should see it? Two keys under the email do it.
minutes: 4
recipe: how-to
level: everyday
teaches: [reply-email]
skills: {reply-email: Reply to an email and forward it}
uses: [email-address, type-text]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Open the email.
  - 'Under it, press **Reply**: the answer goes to whoever sent it.'
  - '**Forward**: someone else gets the same email; type their address.'
  - '**Reply all**: only when everyone the email went to should see your answer.'
  - Type your message and press **Send**.
steps:
  - title: How to send an email on to someone
    kind: read
    text: You got a bill that someone else in the family will pay. How do you send it to them?
    compare:
      - text: Press “Reply”
        why: No. The reply goes to the company that sent the bill.
        good: false
      - text: Copy the bill out into a new email
        why: You can, but it takes a while and it's easy to make a mistake.
        good: false
      - text: Press “Forward”
        why: That works. They get the same email.
        good: true
  - title: Forward an email to yourself
    kind: do
    only: [android, iphone]
    away: true
    text: |
      First you'll forward an email to yourself, so you have one to reply to. In the Gmail app, open any email and press **Forward** (1) at the bottom.

      In the “To” line, type your own address and press **Send** (2).
    image:
      src: media/shared/email/email-forward-phone.svg
      alt: 'Two phones. On the left, an open email; 1: at the bottom, the second key with an arrow to the right, outlined. On the right, a new email; 2: the arrow at the top right, outlined.'
      marked: [Forward, Send]
    tip: Can't see the keys at the bottom? Scroll the email all the way down.
  - title: Forward an email to yourself
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://mail.google.com, name: Gmail}
    text: First you'll forward a Gmail email to yourself, so you have one to reply to.
    there: There, open any email and click **Forward** (1) at the bottom. In the “To” line, type your own address and click **Send**.
    image:
      src: media/shared/email/email-forward-computer.svg
      alt: 'Email in a browser on a computer, an email open. 1: under the email, the second key with an arrow to the right, outlined.'
      marked: [Forward]
    tip: Can't see the keys under the email? Scroll the email all the way down.
  - title: Reply to the email
    kind: do
    only: [android, iphone]
    away: true
    text: |
      In a minute the forwarded email appears at the top of your inbox. Open it and press **Reply** (1) at the bottom.

      Type “Got it” and press **Send** (2). The reply comes to you, because you sent the email.
    image:
      src: media/shared/email/email-reply-phone.svg
      alt: 'Two phones. On the left, an open email; 1: at the bottom, the first key with an arrow to the left, outlined. On the right, the reply; 2: the arrow at the top right, outlined.'
      marked: [Reply, Send]
    tip: No email yet? Wait another minute, and check that you typed the address without a mistake.
  - title: Reply to the email
    kind: do
    only: [windows, mac, chromebook]
    text: |
      In a minute the forwarded email appears at the top of your inbox. Open it and click **Reply** (1) at the bottom.

      Type “Got it” and click **Send**. The reply comes to you, because you sent the email.
    image:
      src: media/shared/email/email-reply-computer.svg
      alt: 'Email in a browser on a computer, an email open. 1: under the email, the first key with an arrow to the left, outlined.'
      marked: [Reply]
      unmarked: {Send: later}
    tip: No email yet? Wait another minute, and check that you typed the address without a mistake.
  - title: Now a real email
    kind: do
    sensitive: true
    only: [android, iphone]
    away: true
    text: Which email needs an answer? Open it, press **Reply** (1), type your answer and press **Send** (2).
    image:
      src: media/shared/email/email-reply-phone.svg
      alt: 'Two phones. On the left, an open email; 1: at the bottom, the first key with an arrow to the left, outlined. On the right, the reply; 2: the arrow at the top right, outlined.'
      marked: [Reply, Send]
    tip: An email to several people? Press “Reply all” only when everyone should see your answer.
  - title: Now a real email
    kind: do
    sensitive: true
    only: [windows, mac, chromebook]
    text: Which email needs an answer? Open it, click **Reply** (1), type your answer and click **Send**.
    image:
      src: media/shared/email/email-reply-computer.svg
      alt: 'Email in a browser on a computer, an email open. 1: under the email, the first key with an arrow to the left, outlined.'
      marked: [Reply]
      unmarked: {Send: later}
    tip: An email to several people? Press “Reply all” only when everyone should see your answer.
---
When you reply, there's no address to look up: the email fills it in. The sender's address has “noreply” in it? Nobody reads replies there, so contact the company another way. In another email app, look for an arrow to the left (reply) and an arrow to the right (forward).
