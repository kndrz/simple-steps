---
# Everyday lesson: move photos, contacts and apps to a new phone. Not learner text.
# Facts checked 2026-12-25:
# - Android (https://support.google.com/android/answer/13761358): both phones charged, internet (Wi-Fi is best);
#   on the new phone "Start", Wi-Fi; asked for a cable: a cable, or "No cable?" › "Next" › the old phone's PIN; on
#   the old phone "Next", check the codes match, "Copy", choose, "Copy". You can copy only once, best during setup;
#   it takes from minutes to hours. Not copied: downloads, apps from outside Google Play, some apps' data
#   (WhatsApp uses its own backup).
# - iPhone (https://support.apple.com/102659): the current device unlocked, on Wi-Fi, Bluetooth on; turn on the new
#   one and place it near; "follow the onscreen instructions"; choose how to transfer; keep them near each other
#   and plugged in until it is done. The pages give no button names, so the lesson names none. From Android: on
#   the iPhone "From Android", on the Android phone the Move to iOS app.
# - Translators: take the words from Google and Apple help pages in your language.
# Pictures: wordless drawings shared by every language (media/shared/new-phone/*.svg).
id: 63-new-phone
status: published
countryChecked: [step 7 warning]
translatedFrom: {lang: lt, source: "8cd26cf1d57f", practice: "caaa6d39a53d"}
unverified: the phone words come from help pages, not from a real screen
order: 290
group: device
reviewed: 2026-12-25
title: Move to a new phone
summary: A new phone? It takes your photos, contacts and apps from the old one by itself.
minutes: 5
recipe: how-to
level: everyday
teaches: [move-phone]
skills: {move-phone: Move everything to a new phone}
platforms: [android, iphone]
short:
  - 'Charge both phones and put them side by side. If you can, open this lesson on a computer: both phones will be busy.'
  - Turn on the new one and follow its screen.
  - On the old one, press the button in the window that pops up, and confirm.
  - Wait until it is done; it can take an hour.
  - Don’t wipe the old phone until you have checked the new one.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 7 warning: the sign-in and bank apps that must be set up again on a new phone
steps:
  - title: How it works
    kind: read
    text: 'The new phone (2) copies everything from the old one (1) by itself: photos, contacts, apps. They must be side by side and on Wi-Fi. Nothing disappears from the old one.'
    image:
      src: media/shared/new-phone/two-phones.svg
      alt: 'Two phones with an arrow and a Wi-Fi sign between them. 1: on the left, the old one with apps. 2: on the right, the new one with a spinning circle.'
  - title: Get ready
    kind: do
    sensitive: false
    away: none
    text: 'Charge both phones, old (1) and new (2). Turn on Wi-Fi and Bluetooth on the old one. Remember the old phone’s code and your Google or Apple password. Have a computer or tablet? Open this lesson there: both phones will be busy.'
    image:
      src: media/shared/new-phone/charge.svg
      alt: 'Two phones on chargers with a Wi-Fi sign between them. 1: on the left, the old one. 2: on the right, the new one.'
    tip: 'Your number is on the SIM card. Move it to the new phone, or follow its eSIM offer. Use WhatsApp? Back up its chats on the old one now: WhatsApp › Settings › Chats.'
  - title: Turn on the new one
    kind: do
    only: [android]
    away: true
    text: Turn on the new one, press “Start” and join Wi-Fi. Asked for a cable? Press **No cable?** (1), then “Next”, and type the old phone’s code. A Samsung shows a QR code? Scan it with the old one.
    image:
      src: media/shared/new-phone/android-no-cable.svg
      alt: 'A new phone’s setup window with a picture of a plug. 1: the button without a frame at the bottom left, circled.'
      marked: ['No cable?']
    tip: The old one is an iPhone? Follow the new phone’s screen; it offers a way.
  - title: Turn on the new one
    kind: do
    only: [iphone]
    away: true
    text: 'Unlock the old phone and turn on the new one beside it. On the old one, press the button in the window that pops up (1). Its camera opens: hold the old phone over the blue swirl on the new one. Then type the old code there.'
    image:
      src: media/shared/new-phone/iphone-old-card.svg
      alt: 'The old iPhone with a window popped up at the bottom. 1: the blue button at the bottom of the window, circled.'
    tip: No window? Turn on Bluetooth and restart both phones. Don’t choose to set up without another device. The old one is an Android phone? On the new iPhone choose “From Android”, and on the Android phone open the Move to iOS app.
  - title: Copy and wait
    kind: do
    only: [android]
    away: true
    text: A window pops up on the old one. Press **Next** and check that the codes on both match. Then press **Copy** (1). Asked what to copy? Leave everything ticked and go on. Wait until it is done, with the phones side by side on the charger.
    image:
      src: media/shared/new-phone/android-copy.svg
      alt: 'The old phone with a window popped up at the bottom. 1: the yellow button at the bottom right, circled.'
      marked: [Copy]
      unmarked: {Next: earlier}
    tip: Nothing popped up on the old one? Open the Google app and search for “set up my device”.
  - title: Copy and wait
    kind: do
    only: [iphone]
    away: none
    text: On the new one, choose to move straight from the old iPhone (1). Wait until it is done, with the phones side by side on the charger.
    image:
      src: media/shared/new-phone/iphone-choose.svg
      alt: 'A window on the new iPhone with two choices. 1: the top one, with an arrow, circled.'
  - title: Check it
    kind: do
    sensitive: false
    away: none
    text: On the new one, open your photos and contacts (1). Everything there? You have moved.
    image:
      src: media/shared/new-phone/new-home-check.svg
      alt: 'The new phone’s home screen. 1: the first two apps, photos and contacts, circled.'
    warning: Bank and ID apps often need setting up again, with the old phone’s help. Keep the old one until they work, and a few weeks more.
    tip: Pair headphones and a watch again.
---
Before you give away or sell the old phone, wipe it: [Erase your phone before you sell it or give it away](lesson:200-erase-phone) shows how.
