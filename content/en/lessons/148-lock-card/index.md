---
# Device lesson: lock a lost bank card in the bank's app. Not learner text.
# Why: a lost wallet means panic and phone calls; most bank apps lock (freeze) a card at once and unlock it when it turns up.
# A stolen card must be blocked for good and a new one ordered. Lesson 67 (pay a bill in the app) is next door.
# Sources (read 2026-12-26): bank and card-provider help pages that describe locking (freezing) a card in the app and
# unlocking it, and blocking a stolen card for good; the lt lesson lists the ones read. Some banks call the reversible
# lock "Block" too, so the tip says the app tells you before you confirm.
# Nobody saw a signed-in app, and every bank names things differently, so the steps show the place and the sign.
# Pictures: drawings without words, shared by every language (media/shared/card/card-*.svg).
id: 148-lock-card
status: published
translatedFrom: {lang: lt, source: "b443b616181f", practice: "1cc829d3fd88"}
order: 388
group: services
reviewed: 2026-12-26
unverified: "Nobody saw a signed-in bank app: the cards sign, the padlock button and the red line are drawn in general, not after one bank"
title: Lost your card? Lock it in the app
summary: No wallet? Lock your card in the bank's app in a minute, and unlock it when it turns up.
minutes: 2
recipe: how-to
level: everyday
sensitive: true
teaches: [lock-card]
skills: {lock-card: Lock a lost card}
platforms: [android, iphone]
short:
  - In your bank's app, press the cards sign and the lost card.
  - Press the button with a padlock. The card turns grey, and nobody can pay with it.
  - Found it? The same button unlocks it.
  - Stolen? Block it for good, and the bank makes you a new one.
steps:
  - title: Find the card
    kind: do
    away: true
    text: Open your bank's app and sign in. Press the cards sign (1), usually at the bottom, sometimes at the top right, then the lost card (2).
    image:
      src: media/shared/card/card-find.svg
      alt: 'Two phones in a bank app. 1, in the bottom bar, the card sign is outlined. 2, on the next screen, a blue card is outlined.'
    tip: Every bank's app looks a little different. Look for the word “Cards”.
  - title: Lock it
    kind: do
    away: true
    text: Press the button with a padlock (1) and confirm. The card turns grey (2), and nobody can pay with it.
    image:
      src: media/shared/card/card-lock.svg
      alt: 'Two phones. 1, a round button with a padlock under the card is outlined. 2, on the next screen, a grey card with a padlock is outlined.'
    tip: Your bank may call it “Lock”, “Freeze”, “Block temporarily” or just “Block”. Before you confirm, the app says whether you can unblock it.
  - title: Unlock it
    kind: do
    away: true
    text: Now press the same padlock button (1). The card gets its colour back (2) and works as before.
    image:
      src: media/shared/card/card-unlock.svg
      alt: 'Two phones. 1, the padlock button under the grey card is outlined. 2, on the next screen, the card, blue again, is outlined.'
    tip: You do the same when you find a lost card.
  - title: Only if the card was stolen
    kind: read
    text: Card stolen? Only then press the red line (1); it can’t be undone. Don’t press it now.
    image:
      src: media/shared/card/card-block.svg
      alt: 'A phone with a grey card. 1, a red line at the bottom is outlined.'
    tip: This line is often called “Report stolen” or “Terminate card”. Open the bank’s website in a new tab, not from an ad.
    warning: Phone gone too? Call your bank; the number is on its website or the back of another card. Your bank never asks for your PIN on the phone.
---
A card blocked for good can’t be unlocked again; the bank makes you a new one. A locked card works again as soon as you unlock it.
