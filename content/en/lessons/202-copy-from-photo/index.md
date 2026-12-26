---
# Everyday lesson: copy a number or words from paper with the phone's camera. Not learner text.
# Why: a long contract, serial or account number is easy to get wrong when you type it.
# Neighbours: 25 (copy and paste), 40 (another language, AI), 97 (what is this thing), 129 (a page into a PDF).
# Facts (pages opened and read 2026-12-26):
# - Android: https://support.google.com/websearch/answer/14516623?hl=en : "open the Google app. In the search bar, tap Google Lens.
#   Under “Search with your camera,” tap Search", "tap Shutter", "To find the “Select text” button, tap the text", "Tap Select text,
#   you’ll find a menu around the text": "Copy". The same in the Google app on an iPhone (add &co=GENIE.Platform%3DiOS).
# - https://support.google.com/websearch/answer/7539151 : "To copy text, tap and select the words you'd like to copy."
# - iPhone: https://support.apple.com/guide/iphone/iphcf0b71b0e/ios (Live Text): open Camera, "After the yellow frame appears around
#   detected text, tap" the sign (lines inside a cornered frame), touch and hold the text, grab points, "Copy"; the switch is
#   Settings › Camera › "Show Detected Text".
# - Languages: https://www.apple.com/ios/feature-availability/ , section Live Text, lists the languages it reads.
# - Models and photos: https://support.apple.com/en-us/120004 : "iPhone XS, iPhone XR, or later with iOS 15 or later"; in Photos,
#   touch and hold a word, then "Copy".
# - What gets mixed up: the documentation of the text reader Dynamsoft lists 0, O, o and 1, I, l as sets of confusable characters
#   (https://www.dynamsoft.com/capture-vision/docs/core/parameters/reference/text-line-specification/confusable-characters-correction.html).
# Translating: look for your language in Apple's list. If it is missing, say so in the iPhone step and keep that step to numbers,
# as Apple does not say that digits are read whatever the language.
# Pictures: wordless drawings shared by every language (media/shared/lens/copy-*.svg), with made-up numbers: copy-open-android (the
# search box with the Lens sign, the Lens page), copy-shoot-android and copy-point-iphone (a page and the phone over it),
# copy-select-* (the number and the menu that copies), copy-check (paste and compare), copy-differ (for the test: two numbers differ).
id: 202-copy-from-photo
translatedFrom: {lang: lt, source: "06bc16c7c4e4", practice: "439a80d7c7be"}
status: published
order: 472
group: life
reviewed: 2026-12-26
unverified: "Nobody has tried copying text with Google Lens or the iPhone's camera on a real phone for this lesson; the words and signs come from Google and Apple help pages"
title: Copy a number from paper with your phone's camera
summary: A long contract or product number? Your phone reads it, and all you do is paste it and check it.
minutes: 4
recipe: how-to
level: everyday
teaches: [copy-from-paper]
uses: [take-photo, copy-paste]
skills: {copy-from-paper: Copy a number or words from paper}
platforms: [android, iphone]
short:
  - On an Android phone, open the Google app, press the coloured camera sign and take a photo of the number.
  - On an iPhone, point the camera at the number and press the sign with lines.
  - Select the number, press **Copy** and paste it where you need it.
  - Compare the pasted number with the paper, one character at a time. The phone can mix up 0 and O, or 1 and l.
steps:
  - title: The phone reads, you check
    kind: read
    text: A contract says S20805-1172. The phone may read it correctly, or it may slip. Get a paper with a long number ready, but not a bank card or a password.
    compare:
      - text: S20805-1172
        why: Every character is the same as on the paper.
        good: true
      - text: S2O805-1172
        why: The letter O stands in place of a zero.
        good: false
      - text: S20805-ll72
        why: Two small letters l stand in place of the ones.
        good: false
  - title: Open Google Lens
    kind: do
    only: [android]
    away: true
    text: Open the Google app. In the search box, press the coloured camera sign (1), then the search with your camera (2).
    image:
      src: media/shared/lens/copy-open-android.svg
      alt: 'Two Android phones. 1: the coloured camera sign at the right of the search box, circled. 2: on the next screen, the big dark button with a camera, circled.'
    tip: The phone asks if it may use the camera? Allow it, or it can't see the paper.
  - title: Take a photo of the number
    kind: do
    only: [android]
    away: true
    sensitive: true
    text: Hold the phone over the paper so that the whole number is in view and sharp. Press the big round button (1).
    image:
      src: media/shared/lens/copy-shoot-android.svg
      alt: 'A sheet of paper with the number 20805 1172, and an Android phone that shows the same sheet. 1: the big round button at the bottom of the screen, circled.'
    tip: Blurry? Move the paper into better light and hold the phone straight above it.
  - title: Copy the number
    kind: do
    only: [android]
    away: true
    sensitive: true
    text: Press the number in the photo (1), then the button that selects text (2). Once the number is selected, press **Copy** (3).
    image:
      src: media/shared/lens/copy-select-android.svg
      alt: 'Two Android phones with a photo of the sheet. 1: the number, circled. 2: the button with a text sign at the bottom, circled. 3: by the selected number, the menu choice with two sheets, circled.'
      marked: [Copy]
    tip: Too much or too little selected? Drag the markers to the start and the end of the number. Words copy the same way.
  - title: Point the camera at the number
    kind: do
    only: [iphone]
    away: true
    sensitive: true
    text: Open Camera and point it at the number. When a yellow frame appears, press the sign with lines (1). It can't read words in every language. If yours isn't on Apple's list, copy only numbers this way.
    image:
      src: media/shared/lens/copy-point-iphone.svg
      alt: 'A sheet of paper with the number 20805 1172, and an iPhone that shows the number in a yellow frame. 1: the round sign with three lines at the bottom right, circled.'
    tip: No frame? In Settings, under Camera, switch on “Show Detected Text”. You need an iPhone XS, XR or newer. For words in other languages, try Google Lens in the Google app.
  - title: Copy the number
    kind: do
    only: [iphone]
    away: true
    sensitive: true
    text: Hold your finger on the number (1). Only part of it selected? Drag the markers to its start and end. Press **Copy** (2).
    image:
      src: media/shared/lens/copy-select-iphone.svg
      alt: 'Two iPhones that show the sheet. 1: the number, circled. 2: above the number selected in blue, the first choice of a dark menu, circled.'
      marked: [Copy]
    tip: The markers are the small circles at the start and the end of the selected text.
  - title: Paste it and compare
    kind: do
    away: true
    sensitive: true
    text: In a message or form, hold your finger in the box and press **Paste** (1). Compare every character with the paper (2). The phone can mix up 0 and O, or 1 and l. Check account numbers and payments twice.
    image:
      src: media/shared/lens/copy-check.svg
      alt: '1: above an empty box, the first choice of a dark menu, circled. 2: the number on the paper and the same number in the box, both circled and joined by an arrow.'
      marked: [Paste]
    tip: Found a mistake? Press right after the wrong character, delete it and type the right one. Only trying it out? Paste the number into a message to someone close and don't send it.
---
Is the number already in a photo? On an iPhone, open the photo in Photos and hold your finger on the number. On an Android phone, you can choose the photo in Google Lens instead of taking a new one.
