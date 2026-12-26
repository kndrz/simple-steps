---
# Everyday lesson: erase an old phone before selling it or giving it away. Not learner text. Next door: lesson 63 (move to a
# new phone) and lesson 36 (photo backup). Signing out a phone that is no longer in your hands is another lesson.
# Why: photos and messages stay on a phone that is sold, and a phone tied to an account is locked for its new owner.
# This is the one lesson that deletes everything, so the order is: the new phone works › the cards › the account › the way to
# the erase page (a safe place to stop) › the last button in a step of its own.
# Facts (every page read 2026-12-26):
# - Samsung (https://www.samsung.com/ae/support/mobile-devices/how-do-i-delete-all-of-my-personal-information-from-my-device/):
#   remove every Google account; Settings › General management › Reset › Factory data reset › Delete all, with your PIN,
#   password or pattern; the reset does not clear an SD card. Reset comes before Delete all, and the phone turns on by itself and
#   offers to be set up; it needs the internet
#   (https://www.samsung.com/uk/support/mobile-devices/how-do-i-perform-factory-reset-on-my-mobile-device/, 2 December 2026).
#   Accounts and backup › Manage accounts › the account › Remove account, twice; the account itself is not deleted
#   (https://www.samsung.com/us/support/answer/ANS10002868/). Signed in to a Samsung account: its password is asked for
#   (https://www.samsung.com/lt/support/mobile-devices/perform-a-factory-reset-on-samsung-galaxy-device/).
# - Google (https://support.google.com/android/answer/6088915?hl=en): all data is erased; charge to at least 70%; up to an
#   hour; after a recent password change wait 24 hours. Removing the account turns device protection off; otherwise only
#   the owner can use the erased phone (https://support.google.com/android/answer/9459346?hl=en). Other phones: Passwords &
#   accounts › the account › Remove account (https://support.google.com/android/answer/7664951?hl=en). Pixel: System ›
#   Reset options › Erase all data (https://support.google.com/pixelphone/answer/4596836?hl=en).
#   The iPhone's last button (https://support.apple.com/en-us/109511): after the passcode, "Erase [device]"; the guide calls it
#   "Continue". With Find My on, it may ask for the Apple Account password.
# - Motorola: you may need to erase the eSIM when you give the phone away; that does not cancel the plan; a SIM tool in the
#   hole pops the tray out (https://help.motorola.com/hc/3700/16/na/en-us/CGT1507043258.html).
# - Apple (https://support.apple.com/guide/iphone/erase-iphone-iph7a2a9399b/ios): Settings › General › Transfer or Reset
#   iPhone › Erase All Content and Settings › passcode or Apple Account password › Continue; erase or keep the eSIM.
#   Before you sell (https://support.apple.com/en-us/109511, December 17, 2026): unpair an Apple Watch; erase the eSIM too;
#   erasing turns off iCloud, Find My and Activation Lock; what is in iCloud stays. Items deleted by hand disappear from
#   iCloud and every device. SIM tray: a paper clip in the hole, without force (https://support.apple.com/en-us/109357).
#   Away from home it may want a face or finger instead of the passcode (https://support.apple.com/en-us/120340).
#   Moving to another make of phone: turn iMessage off (https://support.apple.com/en-us/102455).
# - Translators: take the button names from Samsung's, Google's and Apple's help pages in your language.
# Pictures: wordless drawings shared by every language (media/shared/erase/): check-new (the new phone), cards-android and
# cards-iphone (the hole and the tray), photos-by-hand (question 1), account-android (the way to removing the account), reset-android and
# reset-iphone (the way to the erase page), erase-android and erase-iphone (the last buttons and the welcome screen).
id: 200-erase-phone
status: published
unverified: "nobody erased a real phone: the button names come from Samsung's, Google's and Apple's help pages; not seen on a real screen: the layouts in the drawings, the welcome screen, whether a Samsung asks about the eSIM, and when an iPhone asks for the code (Apple's pages differ)"
countryChecked: [step 1 tip]
translatedFrom: {lang: lt, source: "5fcc7fcbd689", practice: "88bc82e0714c"}
order: 470
group: device
reviewed: 2026-12-26
title: Erase your phone before you sell it or give it away
summary: Selling or giving away your old phone? First make sure everything is on the new one, then erase the old one so nobody else gets your photos and messages.
minutes: 5
recipe: how-to
level: everyday
teaches: [erase-phone]
skills: {erase-phone: Erase a phone before giving it away}
uses: [move-phone, photo-backup]
platforms: [android, iphone]
short:
  - Once a phone is erased, nothing on it comes back. First check your photos, contacts and messages on the new one, and sign in to your bank there.
  - Take the SIM and memory cards out of the old phone. Read this lesson on another device.
  - On a Samsung, remove your Google account, then open **Settings**, **General management**, **Reset**, **Factory data reset**.
  - On an iPhone, open **Settings**, **General**, **Transfer or Reset iPhone**, **Erase All Content and Settings**.
  - Before the last button, look once more. Is it really the old phone in your hand?
country:
  step 1 tip: the sign-in and bank apps that must work on the new phone first
steps:
  - title: Check the new phone first
    kind: do
    away: none
    sensitive: false
    text: Don't read this on the old phone. On the new one, open photos, contacts and messages (1), call someone (2) and sign in to your bank. Something doesn't work? Don't erase yet. First [move everything](lesson:63-new-phone) and [save your photos](lesson:36-photo-backup).
    image:
      src: media/shared/erase/check-new.svg
      alt: 'The new phone’s home screen. 1: three apps at the top, circled: photos, contacts and messages. 2: the green phone sign at the bottom, circled.'
    tip: Check WhatsApp and every app that gives you sign-in codes too. If you erase the old phone too early, you may be locked out of your bank.
  - title: Take the cards out of the old one
    kind: do
    only: [android]
    away: none
    sensitive: true
    text: Charge the old phone and keep it on Wi-Fi. Press the hole (1). Take out the SIM (2) and memory card (3), which isn't erased. Have your passwords ready.
    image:
      src: media/shared/erase/cards-android.svg
      alt: 'The edge of a phone and its card tray, pulled out. 1: a small hole with a pin in it, circled. 2: the white SIM card in the tray, circled. 3: the black memory card beside it, circled.'
    tip: Use a paper clip, without force. No card? You may have moved it already, or your number is an eSIM, inside the phone.
  - title: Take the card out of the old one
    kind: do
    only: [iphone]
    away: none
    sensitive: true
    text: Charge the old phone and keep it on Wi-Fi. Press a paper clip into the hole (1) and take out the SIM card (2). Have the code and Apple password ready.
    image:
      src: media/shared/erase/cards-iphone.svg
      alt: 'The side of a phone and its card tray, pulled out. 1: a small hole with a pin in it, circled. 2: the white SIM card in the tray, circled.'
    tip: Don't use force. No card? You may have moved it already, or your number is an eSIM, inside the phone.
  - title: Remove your Google account
    kind: do
    only: [android]
    away: true
    sensitive: true
    text: Otherwise the phone may lock for its new owner. On the old one, open **Settings**, **Accounts and backup**, **Manage accounts** (1). Press your Google account (2), then **Remove account** twice (3). The account itself stays.
    image:
      src: media/shared/erase/account-android.svg
      alt: 'Three Android screens. 1: the top line with a person sign, circled. 2: in a list, the line with the letter G, circled. 3: at the bottom of the account page, the button with a bin, circled.'
      marked: [Manage accounts, Remove account]
      unmarked: {Settings: earlier, Accounts and backup: earlier}
    tip: Several Google accounts? Remove them all. A Samsung account too? Remove it as well. Not a Samsung? In Settings, look for “Passwords & accounts”.
  - title: Open the erase page
    kind: do
    only: [android]
    away: true
    text: On the old phone, open **Settings** again. Press **General management** (1), **Reset** (2) and **Factory data reset** (3). Nothing is erased yet. Only wanted to look? Stop here.
    image:
      src: media/shared/erase/reset-android.svg
      alt: 'Three Android settings screens. 1: the line with sliders, circled. 2: on the next screen, the bottom line, circled. 3: on the third, the last line, circled.'
      marked: [General management, Reset, Factory data reset]
      unmarked: {Settings: earlier}
    tip: Not a Samsung? Look for “System”, then “Reset options” and “Erase all data”.
  - title: Open the erase page
    kind: do
    only: [iphone]
    away: true
    text: On the old phone, open **Settings**. Press **General** (1), scroll to the bottom and press **Transfer or Reset iPhone** (2). Nothing is erased yet. Only wanted to look? Stop here.
    image:
      src: media/shared/erase/reset-iphone.svg
      alt: 'Two iPhone settings screens. 1: the line with a cogwheel, circled. 2: on the next screen, the very last line, circled.'
      marked: [General, Transfer or Reset iPhone]
      unmarked: {Settings: earlier}
    tip: Have an Apple Watch? Unpair it first. Is the new phone not an iPhone? First turn off iMessage in the old one's settings, so you get all your messages.
  - title: Erase the old phone
    kind: do
    only: [android]
    away: none
    sensitive: true
    warning: Nothing comes back after this. Is it really the old phone in your hand?
    text: Press **Reset** (1), type the phone's code and press **Delete all** (2). If asked, type your Samsung password. A welcome screen means it is done.
    image:
      src: media/shared/erase/erase-android.svg
      alt: 'Three Android screens. 1: a blue button under a list, circled. 2: on the next screen, a red button, circled. On the third, a welcome with a tick.'
      marked: [Reset, Delete all]
    tip: It can take up to an hour, so leave it on the charger. Asked about the eSIM? Your number already works on the new phone, so erase it too. At the end don't sign in, just turn the phone off.
  - title: Erase the old phone
    kind: do
    only: [iphone]
    away: none
    sensitive: true
    warning: Nothing comes back after this. Is it really the old phone in your hand?
    text: Press **Erase All Content and Settings** (1), then **Continue** (2). Type the code and, if asked, your Apple Account password, which turns off Find My. Last, press **Erase iPhone** (3).
    image:
      src: media/shared/erase/erase-iphone.svg
      alt: 'Three iPhone screens. 1: the last line at the bottom, circled. 2: on the next screen, a blue button under a list, circled. 3: on the third, in a small window that appeared, the bottom button, circled.'
      marked: [Erase All Content and Settings, Continue, Erase iPhone]
    tip: Asked about the eSIM? Your number already works on the new phone, so erase it too. Do it at home, as elsewhere the phone may ask for your face or finger. A welcome screen means it is done. Don't sign in, just turn the phone off.
---
The phone is empty and ready for someone new.
