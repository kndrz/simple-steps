---
# Device lesson: lock a lost bank card in the bank's app. Not learner text.
# Why: a lost wallet means panic and phone calls; most bank apps lock (freeze) a card at once and unlock it when it turns up.
# A stolen card must be blocked for good and a new one ordered. Lesson 67 (pay a bill in the app) is next door.
# Sources (read 2026-12-26): Revolut, Home › the card sign › the card › Freeze, back with Unfreeze; while frozen, payments
# are declined (https://help.revolut.com/lt-LT/help/card-payments-withdrawals/ping-other-card-security-settings/freezing-or-blocking-your-card/);
# Swedbank in Sweden, closing a card for a while in the app (https://www.swedbank.se/privat/kort/stang-ditt-kort-tillfalligt);
# SEB, a card can also be blocked by phone (https://seb.lt/en/private/cards/preventive-protection-payment-cards).
# Nobody saw a signed-in app, and every bank names things differently, so the steps show the place and the sign.
# Pictures: drawings without words, shared by every language (media/shared/card/card-*.svg).
id: 148-lock-card
status: published
translatedFrom: {lang: lt, source: "8c8feb2d9694", practice: "27de5f228d36"}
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
    text: Open your bank's app and sign in. At the bottom, press the cards sign (1), then the lost card (2).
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
    tip: Your bank may call it “Lock”, “Freeze” or “Block temporarily”.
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
    text: Card stolen? Only then press the red line at the bottom (1). Blocking can’t be undone; the bank makes you a new card. Don’t press it now.
    image:
      src: media/shared/card/card-block.svg
      alt: 'A phone with a grey card. 1, a red line at the bottom is outlined.'
    tip: Lost your phone along with the card? Call your bank. The number is on the back of the card and on the bank’s website. Type the address yourself, not through an ad.
---
A blocked card can’t be unlocked again; the bank makes you a new one. A locked card works again as soon as you unlock it.
