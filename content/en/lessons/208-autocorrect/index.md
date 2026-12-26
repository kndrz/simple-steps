---
# Device lesson: the phone stops changing names and words of your language into other words. Not learner text.
# Why: auto-correction often turns surnames, street names and words of the learner's own language into
# different words. First the quick undo of one change, then the switch, so it stops for good.
# Facts checked (2026-12-26):
# - Gboard: "To undo any corrections that may have been made automatically, tap Backspace"; the way in: the
#   features menu at the top of the keyboard › More › Settings › Text correction
#   (https://support.google.com/gboard/answer/7068415). Settings at the top of the keyboard, then Text
#   correction (https://support.google.com/gboard/answer/9058584). The switch's name, Auto-correction, as in
#   AOSP LatinIME (auto_correction); the Gboard page does not name it. Picking your own word in the suggestion
#   strip (the tip) was not seen on a real phone.
# - iPhone: Settings › General › Keyboard › Auto-Correction; "In iOS 17 and later, Auto-Correction temporarily
#   underlines words that it corrects", "tap the underlined word and choose an option from the pop-up menu"
#   (https://support.apple.com/104995).
# - Samsung Keyboard (the tip): the way was not checked, so it is described without screen words.
# A fork: check the menu words in your language on a real phone, and use a name or street of your country in
# the example.
# Pictures: drawings without words, shared by every language (media/shared/autocorrect/: undo-android.svg,
# undo-iphone.svg, off-android.svg, off-iphone.svg); step 3 uses media/shared/basics/type-box.svg.
id: 208-autocorrect
status: published
order: 478
group: device
reviewed: 2026-12-26
translatedFrom: {lang: lt, source: "c175e3bcf76e", practice: "3a528c2a04bd"}
unverified: "The words come from Google's and Apple's pages and the system's own strings, but nobody has seen Gboard's switch name, the suggestion strip with your own word or the Samsung Keyboard way on a real phone"
title: Stop your phone changing your words
summary: Your phone changes names and words into other ones? Undo the change, or turn auto-correction off.
minutes: 3
recipe: how-to
level: everyday
teaches: [autocorrect]
skills: {autocorrect: Turn off auto-correction on a phone}
uses: [type-text]
platforms: [android, iphone]
short:
  - Your phone changed a word into another one? Undo it straight away.
  - On Android, press the arrow with a cross; on an iPhone, press the underlined word, then your word above it.
  - It happens too often? Turn auto-correction off in the keyboard settings.
  - From then on, the phone types exactly what you press.
steps:
  - title: Undo one change
    kind: do
    only: [android]
    away: true
    text: The phone changed your word? Straight away, press the arrow with a cross (1). The word you typed comes back.
    image:
      src: media/shared/autocorrect/undo-android.svg
      alt: 'A phone with a message and the keyboard. Enlarged beside it: 1: the key with an arrow and a cross, outlined.'
    tip: Already typing on? Press the changed word and pick your own above the keyboard.
  - title: Undo one change
    kind: do
    only: [iphone]
    away: true
    text: The phone changed your word? Press the underlined word (1). Above it, pick your own word (2).
    image:
      src: media/shared/autocorrect/undo-iphone.svg
      alt: 'A phone with a message and the keyboard. Enlarged beside it: 1: a word underlined in blue, outlined; 2: a small box above it with another word, outlined.'
    tip: The line stays only for a moment. Gone? Delete the word and type it again.
  - title: Turn auto-correction off
    kind: do
    only: [android]
    away: true
    text: While typing, press the cogwheel above the keyboard (1). Press **Text correction** (2) and turn off **Auto-correction** (3).
    image:
      src: media/shared/autocorrect/off-android.svg
      alt: 'Three phones. 1: the cogwheel above the keyboard, outlined. 2: a line in a list, outlined. 3: in the next list, a switch that is on, outlined.'
      marked: [Text correction, Auto-correction]
    tip: No cogwheel? Press the sign of four squares, then “More” and “Settings”. On Samsung Keyboard, the cogwheel opens its settings; look for smart typing and turn off the automatic replacing.
  - title: Turn auto-correction off
    kind: do
    only: [iphone]
    away: true
    text: Open **Settings**, then **General**. Press **Keyboard** (1) and turn off **Auto-Correction** (2).
    image:
      src: media/shared/autocorrect/off-iphone.svg
      alt: 'Two phones. 1: a line in the settings list, outlined. 2: on the next page, a switch that is on, outlined.'
      marked: [Keyboard, Auto-Correction]
      unmarked: {Settings: earlier, General: earlier}
  - title: Type your own word
    kind: do
    away: true
    text: In your messages, type your surname or your street, for example “Oak Lane”. The phone won't change it now.
    image:
      src: media/shared/basics/type-box.svg
      alt: A messages app on a phone. The box under the messages, with a blinking line, is outlined. The keyboard is open below it.
    tip: No need to send it. The word still changes? Maybe another keyboard is on; check its settings.
---
Want the phone to correct again? Turn the same switch back on.
