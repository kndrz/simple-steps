---
# Lesson: the email you're waiting for isn't among the main ones; Gmail put it in Promotions or Social. Not learner
#   text.
# Translated from the Lithuanian lesson. Why: a ticket, an order confirmation or a bill from a shop "never came",
#   although it sits in another section. Many people never open those sections. Next door: 147 (spam), 114 (find an
#   old email), 441 (an undelivered email).
# Facts (read 2026-12-28):
# - Gmail Help "Organise your emails into categories" (https://support.google.com/mail/answer/3094499), computer: the
#   categories Primary, Social, Promotions, Updates and Forums; drag the email to the right category tab, a
#   confirmation appears at the bottom left, and Undo takes it back.
# - The same help, Android: open the email, press More, then Move to, and choose a category.
# - The help doesn't say that the app's menu lists the categories (Promotions and the rest); the iPhone text wasn't
#   seen and is assumed to match Android, so it is unverified.
# Pictures: new wordless drawings in media/shared/gmailtabs/. No country facts.
id: 448-gmail-tabs
status: published
unverified: "Nobody has seen the Promotions line in the Gmail app's menu, or the iPhone words More and Move to, on a real screen"
order: 717
group: internet
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "28fb117d47f6", practice: "4682eac7bea8"}
title: The email you're waiting for isn't there? Look in Gmail's Promotions
summary: Gmail puts emails from shops and social networks into separate sections, Promotions and Social. A ticket or a bill isn't among your main emails? It may be there.
minutes: 3
recipe: how-to
level: everyday
teaches: [gmail-tabs]
skills: {gmail-tabs: Find an email in Gmail's Promotions and Social}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Gmail puts some emails into the Promotions and Social sections by itself.
  - On a computer, these sections are tabs above the list of emails.
  - On a phone, press the menu at the top left, then **Promotions**.
  - Found an important email? Move it to the **Primary** section.
steps:
  - title: Where do emails go?
    kind: read
    text: |
      Gmail sorts emails by itself. Emails from shops go to Promotions, those from social networks to Social. When you open your mail, you see only Primary (1).
    image:
      src: media/shared/gmailtabs/tabs.svg
      alt: 'A mail window on a computer. Three tabs above the list of emails. 1: the first tab, selected, outlined.'
  - title: What do you do?
    kind: read
    text: |
      You bought a ticket online. The website says the ticket was sent by email, but it isn't among your emails. What do you do?
    compare:
      - text: I buy the ticket again
        why: No. The ticket has probably arrived already, just not where you're looking.
        good: false
      - text: I look in Promotions
        why: Right. Emails from shops often go there.
        good: true
  - title: Open Promotions
    kind: do
    only: [android, iphone]
    away: true
    text: Open the Gmail app. At the top left, press the menu (1), then **Promotions** (2).
    image:
      src: media/shared/gmailtabs/menu-phone.svg
      alt: 'Two phones. 1: the sign of three lines at the top left, outlined. 2: in the list that opens, a line with a tag sign, outlined.'
      marked: [Promotions]
    tip: It isn't there either? Look in **Social** and in the **Spam** folder.
  - title: Open Promotions
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: Open Gmail in the browser. Above the list of emails, click the **Promotions** tab (1).
    image:
      src: media/shared/gmailtabs/tabs-computer.svg
      alt: 'A mail window. 1: above the list of emails, a tab with a tag sign, outlined.'
      marked: [Promotions]
    tip: It isn't there either? Look in the **Social** tab and in the **Spam** folder.
  - title: Move the email to Primary
    kind: do
    only: [android, iphone]
    away: true
    text: Open the email. At the top right, press **More** (1), the three dots, then **Move to** (2), and choose **Primary**.
    image:
      src: media/shared/gmailtabs/move-phone.svg
      alt: 'Two phones with an email open. 1: the three dots at the top right, outlined. 2: a line in the menu that opens, outlined.'
      marked: [More, Move to]
      unmarked: {Primary: later}
  - title: Move the email to Primary
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: Point at the email, press the mouse button and, without letting go, drag the email onto the **Primary** tab (1). Made a mistake? At the bottom left, click **Undo** (2).
    image:
      src: media/shared/gmailtabs/move-computer.svg
      alt: 'A mail window. An email being dragged upwards. 1: the first tab, outlined. 2: a dark notification at the bottom left, outlined.'
      marked: [Primary, Undo]
---
The email isn't in these sections either? It may be in spam; the lesson [“An email didn't arrive? Look in Spam”](lesson:147-email-spam) helps.
