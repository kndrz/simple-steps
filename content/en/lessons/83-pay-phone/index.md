---
# Device lesson: paying with the phone at a shop's terminal. Not learner text.
# Why: the card stays at home, the phone is always on you; contactless terminals take a phone.
# Facts (2026-12-25):
# - Android: the Google Wallet app; it needs a screen lock (https://support.google.com/wallet/answer/12059519) and NFC
#   turned on (Samsung: Settings › Connections › NFC and contactless payments). To pay: unlock the phone and hold
#   its back to the terminal.
# - iPhone: the Wallet app, the plus at the top right, the card photographed; to pay: press the side button twice,
#   confirm with your face or code, and hold the top near the terminal (Apple Pay help).
# - The bank confirms the card (a code by text or in the bank's app); not every bank supports it.
# Nobody checked the apps' button names on a real phone, so the steps point at signs, hence unverified:.
# A fork: name the wallet apps and help pages in your language.
# Pictures: drawings without words, shared by every language (media/shared/pay/): the wallet app with a blue key
# with a plus at the bottom (Android) or a plus at the top right (iPhone), and the camera framing the card; paying,
# the card on screen with contactless waves, a green tick (Android), the side button (iPhone). No words, every text
# is a bar.
id: 83-pay-phone
status: published
translatedFrom: {lang: lt, source: "f9c62cd41fda", practice: "87584fc57886"}
order: 311
group: services
reviewed: 2026-12-25
sensitive: true
unverified: "The wallet apps' screens are drawn in general; nobody checked where their buttons sit or what they are called on a real phone"
title: Pay with your phone in a shop
summary: Left your card at home? Add it to your phone once; from then on, you pay by holding the phone to the terminal.
minutes: 5
recipe: how-to
level: everyday
teaches: [pay-phone]
uses: [install-app]
skills: {pay-phone: Pay with your phone in a shop}
platforms: [android, iphone]
short:
  - On Android, open Google Wallet; on an iPhone, Wallet.
  - Add your bank card and confirm with the code from your bank.
  - To pay, unlock the phone and hold it to the terminal.
  - A beep or a tick means it's paid.
steps:
  - title: Add your card
    kind: do
    only: [android]
    away: true
    text: Open Google Wallet (not there? Install it from the Play Store). At the bottom, press the button with a plus (1) and choose a card. Point the camera at your card (2) and confirm with the code from your bank.
    image:
      src: media/shared/pay/pay-add-android.svg
      alt: 'Two phones. 1, at the bottom, a key with a plus, outlined. 2, in the camera view, a bank card, outlined.'
    tip: It asks whether to make it the default? Press “Yes”. Your bank won't let you add the card? Ask them; not every bank supports it.
  - title: Add your card
    kind: do
    only: [iphone]
    away: true
    text: Open Wallet. At the top right, press the plus (1) and choose a bank card. Point the camera at your card (2) and confirm with the code from your bank.
    image:
      src: media/shared/pay/pay-add-iphone.svg
      alt: 'Two phones. 1, at the top right, a plus, outlined. 2, in the camera view, a bank card, outlined.'
    tip: Your bank won't let you add the card? Ask them; not every bank supports it. You can't pay in a shop with an iPad; use your phone.
  - title: Pay
    kind: do
    only: [android]
    away: true
    text: At the till, unlock the phone. Hold its back to the terminal (1) and keep it there until you see a tick (2).
    image:
      src: media/shared/pay/pay-tap-android.svg
      alt: 'Two phones. 1, under the card, the contactless waves, outlined. 2, on the other phone, a green tick, outlined.'
    tip: The terminal doesn't react? Turn on NFC; search for “NFC” in Settings.
  - title: Pay
    kind: do
    only: [iphone]
    away: true
    text: At the till, press the side button twice (1) and look at the screen. Hold the top of the phone to the terminal (2) and keep it there until a tick shows.
    image:
      src: media/shared/pay/pay-tap-iphone.svg
      alt: 'Two phones. 1, on the right, the side button, outlined. 2, on the other phone, under the card, the contactless waves, outlined.'
    tip: An iPhone with a round button at the bottom? Rest your finger on that button while you hold the phone to the terminal.
  - title: Check the payment
    kind: do
    away: true
    text: Open the wallet app and press your card. The latest payment is at the top of the list (1). Check the amount.
    image:
      src: media/shared/pay/pay-check.svg
      alt: 'A phone with a card and a list of payments under it. 1, the top payment, outlined.'
    tip: No list of payments? Check in your bank's app. You see a payment you didn't make? Call your bank at once.
    warning: Never tell anyone your card number or the bank's code, even if they write or call as your bank.
---
The seller doesn't see your card number, and in a shop the phone won't pay until you unlock it.
