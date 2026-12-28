---
# Internet lesson: block an email sender in Gmail. Not learner text.
# Translated from the Lithuanian lesson. Why: a former colleague, a pushy seller or a stranger keeps writing; only a
# newsletter can be unsubscribed from, and once blocked, a person's emails go to spam.
# Facts (read 2026-12-27): Gmail help (8151; computer, Android, iPhone): open the email, at the top right next to
# Reply click or tap More (three dots), then "Block "{sender}""; future emails from the sender go to the Spam
# folder; to unblock, the same menu, "Unblock "{sender}"". Next door: 43 (block a number), 190 (unsubscribe from
# shop emails), 147 (spam).
# Pictures: wordless drawings (media/shared/blocksender/): the email and menu on a phone; on a computer.
id: 332-block-sender
status: published
order: 601
group: internet
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "11ccb9a79ce3", practice: "be4f787ce4a5"}
title: Someone keeps emailing you? Block the sender
summary: A pushy seller or a stranger keeps writing? In Gmail you can block the sender, and their emails go to spam.
minutes: 2
recipe: how-to
level: everyday
teaches: [block-sender]
skills: {block-sender: Block an email sender}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Open an email from that person.
  - Next to the reply arrow, press the three dots.
  - Choose **Block** with the sender's name.
  - Their future emails go to spam.
steps:
  - title: When you can't unsubscribe
    kind: read
    text: A former colleague, a pushy seller or a stranger keeps writing, though you don't want them to. It isn't a newsletter, so unsubscribing won't work.
    compare:
      - text: Delete their email every time
        why: Possible, but the emails still land in your inbox.
        good: false
      - text: Block the sender
        why: Good. Their emails go straight to spam.
        good: true
  - title: Block on a phone
    kind: do
    only: [android, iphone]
    away: true
    text: In the Gmail app, open an email from that person. Next to the reply arrow, press the three dots (1), then **Block** (2).
    image:
      src: media/shared/blocksender/phone.svg
      alt: 'Two phones. On the left, an open email; 1: the three dots next to the reply arrow are marked. On the right, a menu; 2: a line with a crossed-circle sign is marked.'
      marked: [Block]
  - title: Block on a computer
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://mail.google.com/, label: mail.google.com, name: Gmail}
    text: Gmail opens. Open an email from that person.
    there: Next to the reply arrow, click the three dots (1), then **Block** (2).
    image:
      src: media/shared/blocksender/computer.svg
      alt: 'A browser window with an open email. 1: the three dots next to the reply arrow are marked. Below, a menu; 2: a line with a crossed-circle sign is marked.'
      marked: [Block]
---
A blocked person's emails go to the Spam folder. Changed your mind? Open their email and choose “Unblock …” in the same menu.

To stop shop emails, see [“Too many shop emails? Unsubscribe”](lesson:190-unsubscribe). To block an unwanted phone number, see [“Block an unwanted number”](lesson:43-block-number).
