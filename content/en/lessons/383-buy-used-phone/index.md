---
# Safety lesson: before buying a used phone, check that it has been erased and freed from the previous owner's
#   account. Not learner text.
# Translated from the Lithuanian lesson. Why: a phone still tied to someone else's Google Account or Apple Account asks
#   for their password after it's erased, and without it the phone can't be used; the money is gone.
# Facts (read 2026-12-28):
# - Apple Support, "If you want to buy a preowned iPhone" (https://support.apple.com/104999, 2026-03-16): when you turn
#   it on, you should see the Lock Screen, the Hello screen or the iPhone Locked to Owner screen; Hello means it has
#   been erased; on the Lock Screen, ask the seller to erase it; on Locked to Owner, ask the seller to enter their
#   password, otherwise don't buy it ("Don't buy an iPhone if Activation Lock is enabled"); if it won't turn on, charge
#   it, and if it won't charge, don't buy it; test Wi-Fi, the buttons, the camera, the speakers and the microphone; if
#   bought online, return it.
# - Android Help (https://support.google.com/android/answer/9459346): after a reset, a protected phone can be used only
#   by signing in to a Google Account that was on it before; otherwise you "won't be able to use the device at all";
#   the protection turns off when the account is removed from the phone.
# Nobody has seen the setup screens' words in this language (unverified), so the steps describe them.
# Pictures: new wordless drawings in media/shared/usedphone/.
# Next door: 200 (erase a phone before selling it: the seller's side), 226 (IMEI), 63 (a new phone), 162 (selling
#   scam).
id: 383-buy-used-phone
status: published
unverified: "Nobody has seen the setup screens' words in this language"
order: 652
group: safe
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "6ea35d7950d2", practice: "8fc2cc4bf2f1"}
title: Buying a used phone? Before you pay, check that it has been erased
summary: A phone still tied to the previous owner's account may not work at all. Meet the seller, turn the phone on and check it there.
minutes: 4
recipe: stay-safe
level: everyday
teaches: [buy-used-phone]
uses: [spot-scam]
skills: {buy-used-phone: Check a used phone before you buy it}
platforms: [android, iphone]
short:
  - Turn the phone on and check it before you pay.
  - An erased phone shows a greeting screen with a list of languages. You see a lock screen? Ask the seller to erase the phone in front of you.
  - The phone asks for the previous owner's account password? Don't buy it until the seller enters it.
  - Put in your own SIM card and make a call. Try the camera and charging.
steps:
  - title: Why it's worth checking
    kind: read
    text: A phone can stay tied to the owner's Google Account or Apple Account. Once erased, such a phone asks for the owner's password. Without it, the phone can't be used.
    image:
      src: media/shared/usedphone/idea.svg
      alt: 'A phone with a padlock and a person sign on the screen. Next to it, money crossed out with a red cross.'
  - title: What do you do?
    kind: read
    text: 'The seller says: “The phone has been erased. I don''t remember the password, but you won''t need it anyway.”'
    compare:
      - text: Buy it; the price is good
        why: If the phone asks for the seller's password, you can't use it, and nobody will give your money back.
        good: false
      - text: Turn the phone on and check it there
        why: Good. In a few minutes you'll know whether the phone has really been erased.
        good: true
  - title: Turn the phone on
    kind: do
    away: none
    text: Hold down the side button (1). An erased phone shows a greeting screen with a list of languages (2). You see a lock screen? Ask the seller to erase the phone in front of you.
    image:
      src: media/shared/usedphone/on.svg
      alt: 'Two phones. 1: on the left, the side button, outlined. 2: on the right, the greeting screen with a waving hand and a list of languages, outlined.'
    tip: The phone won't turn on? Plug in a charger. It won't charge? Don't buy it.
  - title: Start the setup
    kind: do
    only: [android]
    away: none
    sensitive: true
    text: Start the setup and connect to Wi-Fi. The phone asks for the previous owner's Google Account (1)? Let the seller enter their password. If they don't, don't buy it.
    image:
      src: media/shared/usedphone/account-android.svg
      alt: 'A phone with a setup screen. 1: the account and password boxes under a padlock sign, outlined.'
    tip: The phone lets you sign in to your own account? All is well; it was erased properly.
  - title: Start the setup
    kind: do
    only: [iphone]
    away: none
    sensitive: true
    text: Start the setup and connect to Wi-Fi. The phone asks for the previous owner's Apple Account password (1)? Let the seller enter it. If they don't, don't buy it.
    image:
      src: media/shared/usedphone/lock-iphone.svg
      alt: 'An iPhone with a setup screen. 1: the padlock sign and the password box, outlined.'
    tip: You bought the phone online and it shows this screen? Return it to the seller.
  - title: Try the phone
    kind: do
    away: none
    text: Put in your own SIM card (1) and call someone (2). Try the camera and plug in a charger.
    image:
      src: media/shared/usedphone/test.svg
      alt: 'Two phones. 1: on the left, the SIM card tray pulled out with a card in it, outlined. 2: on the right, the call screen with a red button, outlined.'
    tip: Everything works? Only then pay.
---
The seller offers to send the phone by post if you pay in advance? Choose to meet instead; you can check the phone there.

Selling your old phone? Erase it first; the lesson [“Erase your phone before you sell it or give it away”](lesson:200-erase-phone) shows how.
