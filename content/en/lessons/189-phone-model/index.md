---
# Device lesson: find your phone's model in the settings. Not learner text.
# Why: a seller (a case, a charger) and a repair shop ask for the model first, and a search online needs it. It is
# stored in the phone's settings, with no sign-in.
# Facts (read 2026-12-26):
# - Android (Pixel): "Open your phone's Settings app", "Tap About phone" (Pixel help,
#   https://support.google.com/pixelphone/answer/10402530). Samsung: Settings › About phone (or About device), which
#   shows "phone number, IMEI, model number, and serial number" (updated 2026-12-07,
#   https://www.samsung.com/au/support/mobile-devices/how-to-find-phone-model-number-serial-number-or-imei-number/).
#   On a Pixel the line "Model" is further down: "Tap About phone. Scroll down until you find "IMEI" or "Model.""
#   (https://support.google.com/store/answer/3333000). No source gives that line's name for every maker, so the text
#   does not name it: it shows the place, at the top, where the phone's name is (unchanged, it is the model), and
#   the tip sends the learner further down.
# - iPhone: Settings › General › About, with the lines Model Name and Model Number (iPhone User Guide, "Get information
#   about your iPhone", https://support.apple.com/guide/iphone/iph3dd5fc7e/ios; "Open the Settings app, then tap
#   General. Tap About.", https://support.apple.com/106343). iOS 26.7.1 strings (applelocalization.com):
#   GeneralSettingsUI · ProductModelName "Model Name"; the Settings search finds it (PreferencesManifests · MODEL_NAME).
# - Screenshot: the same words as lesson 31 (its facts are there): Android, the volume down and power buttons and
#   "Screenshot"; iPhone, the side and volume up buttons, and on a full-screen screenshot the tick and "Save to Photos".
# - Test question 2: the iPhone 13 Pro has three cameras on the back, the iPhone 13 two; the screens are the same
#   size (https://support.apple.com/108044).
# Translating: take Settings › About phone from Google's Pixel help (?hl=<code>) and General › About › Model Name from
# Apple's iPhone User Guide in your language.
# All pictures are wordless drawings shared by every language (media/shared/phonemodel/).
id: 189-phone-model
status: published
order: 429
group: device
reviewed: 2026-12-26
translatedFrom: {lang: lt, source: "edb00e6f77f2", practice: "d43fac370286"}
unverified: "Nobody has read the Android model line's name in this language: the step shows its place, at the top, where the phone's name is"
title: Find your phone's model name
summary: Buying a case or a charger, or taking your phone in for repair? The first question is which model it is. It's in your phone's settings.
minutes: 3
recipe: how-to
level: everyday
teaches: [phone-model]
uses: [screenshot]
skills: {phone-model: Find your phone's model name}
platforms: [android, iphone]
short:
  - On an Android phone, open the **Settings** app and press **About phone** at the bottom of the list. The model is near the top.
  - On an iPhone, open the **Settings** app, press **General**, then **About**. The model is on the line “Model Name”.
  - Take a screenshot of that page. In a shop or at a repair shop, just show it.
  - To search online, use the whole name, for example “Galaxy A16 case”.
steps:
  - title: The seller asks for the model
    kind: read
    text: 'You''re buying a case. The seller asks: “Which phone is it for?” What do you say?'
    compare:
      - text: A black Samsung
        why: Samsung makes dozens of models, and their cases differ.
        good: false
      - text: A big one with three cameras
        why: Many phones look like that, and a case has to fit to the millimetre.
        good: false
      - text: “Galaxy A16”, the model from the settings
        why: That works. With the exact model, the seller finds a case and a charger that fit.
        good: true
  - title: Find the model
    kind: do
    only: [android]
    away: true
    sensitive: true
    text: Open the **Settings** app. Scroll to the bottom of the list and press **About phone** (1). The model is near the top (2), for example “Galaxy A16”.
    image:
      src: media/shared/phonemodel/model-android.svg
      alt: 'Two Android phones. Left, the settings list; 1: at the bottom, the line with an “i” in a circle, outlined. Right, the phone information; 2: the name under the phone sign, outlined.'
      marked: [About phone]
      unmarked: {Settings: earlier}
    tip: A name you chose yourself at the top? Scroll down. The model is on one of the lines below too.
  - title: Find the model
    kind: do
    only: [iphone]
    away: true
    sensitive: true
    text: Open the **Settings** app. Press **General** (1), then **About** (2). The model is on the line “Model Name” (3).
    image:
      src: media/shared/phonemodel/model-iphone.svg
      alt: 'Three iPhone screens. 1: in Settings, the line with a grey cogwheel, outlined. 2: on the next, the first line with an “i”, outlined. 3: on the third, the third line with a name on the right, outlined.'
      marked: [General, About]
      unmarked: {Settings: earlier}
    tip: Can't find it? In Settings, press the search at the bottom of the screen (on an older iPhone, at the top). Type “model” and press the line that appears.
  - title: Take a screenshot
    kind: do
    only: [android]
    away: true
    sensitive: true
    text: While you can see the model, press the volume down (1) and power (2) buttons at the same time. The screenshot is saved in your photos. In a shop, just show it.
    image:
      src: media/shared/phonemodel/shot-android.svg
      alt: 'An Android phone from the front, the phone information on its screen. Two buttons on its right edge, outlined: 1, the lower end of the long volume button; 2, the short power button under it.'
    warning: 'Show it to the seller, but don''t post it online: it may show your phone number and IMEI.'
    detour: {lesson: 31-take-screenshot, label: 'Not sure how to take a screenshot?'}
    tip: Nothing happened? Hold the power button for a few seconds, then press **Screenshot**.
  - title: Take a screenshot
    kind: do
    only: [iphone]
    away: true
    sensitive: true
    text: While you can see the model, press the side (1) and volume up (2) buttons at the same time. Let go at once. The screenshot fills the screen? Press the tick at the top, then **Save to Photos**.
    image:
      src: media/shared/phonemodel/shot-iphone.svg
      alt: 'An iPhone from the front, the About page on its screen. 1: the side button on its right edge, outlined. 2: the volume up button on its left edge, outlined.'
      marked: [side, volume up]
      unmarked: {Save to Photos: later}
    warning: 'Show it to the seller, but don''t post it online: it shows the serial number.'
    detour: {lesson: 31-take-screenshot, label: 'Not sure how to take a screenshot?'}
    tip: An iPhone with a round Home button? Press the Home button and the side button at the same time.
  - title: Search by the model
    kind: do
    open: {url: https://www.google.com, name: Google}
    text: Now find a case or a charger for your model with a Google search.
    there: There, type the model and the word “case” (1), then press the search key (2).
    image:
      src: media/shared/phonemodel/search.svg
      alt: 'A phone with a search page, google.com at the top. 1: the search box with two typed words, outlined. 2: the blue key with a magnifying glass at the bottom right of the keyboard, outlined.'
    tip: Need a charger? Type “charger” instead of “case”. The product's description should name your model.
---
The model isn't a secret: you can tell it to any seller or repair shop. Say the whole name, with “Pro”, “Plus” or “Ultra” if it has them. A case made for another model won't fit.
