---
# Device lesson: set the phone to your own language. Not reader text.
# Why this lesson: a phone bought abroad, handed down or set up by a shop can speak a language the learner can't
# read, and then no lesson's words match the screen. One setting, no sign-in.
# The key point: the menus are still in a foreign language, so the steps lean on signs (gear, globe, plus) and on
# the language list writing every language in its own words.
# Facts (2026-12-26):
# - Pixel (Android 16): Settings › System › Languages & region › Add a language › the language › menu › Move up ›
#   Change (AT&T's Pixel 10 Pro Fold guide, https://www.att.com/device-support/article/141478/google/pixel-10-pro-fold/).
#   Older versions call the line "Languages"; the globe sign is the same.
# - Samsung (One UI, Android 11 to 16): Settings › General management › Language › Add language › the language ›
#   region › Set as default (https://www.samsung.com/kz_ru/support/mobile-devices/how-to-change-system-language).
# - iPhone: Settings › General › Language & Region (https://support.apple.com/guide/iphone/set-the-language-and-region-iphce20717a3/13.0/ios);
#   "Add Language…" below the list, then the phone asks which one to use ("Use …" on top).
# - The Settings search finds the line only in the phone's current language, so the step gives the English letters
#   ("lang") and the tip the way by signs.
# Pictures: drawings without words, shared by every language (media/shared/language/); every name is a bar.
id: 128-phone-language
status: published
translatedFrom: {lang: lt, source: "6c5bc4c84f6a", practice: "4f7df0c4f873"}
order: 368
group: device
reviewed: 2026-12-26
unverified: "The menu words come from Google's (through a carrier), Samsung's and Apple's help; nobody checked them on a real phone"
title: Set your phone to your own language
summary: Your phone speaks a foreign language? Add yours in the settings and make it the main one.
minutes: 3
recipe: how-to
level: start
teaches: [phone-language]
skills: {phone-language: Change the phone's language}
platforms: [android, iphone]
short:
  - Open the settings; their sign is a gear.
  - On Android, type “lang” in the search and press the first result.
  - On an iPhone, press the line with a gear, then the line with a globe.
  - Add your language (the list writes it in its own words) and make it the main one.
steps:
  - title: What to look for when you can't read the menu
    kind: read
    image:
      src: media/shared/language/lang-signs.svg
      alt: 'Three signs side by side: a gear, a globe and a plus.'
    text: |
      The signs are the same in every language: the gear means settings, the globe means languages, the plus means add.
      Every language in the list is in its own words, so you’ll find yours. Pressed the wrong thing? The ‹ arrow at the top left takes you back; nothing is deleted.
  - title: Find the languages
    kind: do
    only: [android]
    away: true
    text: Open **Settings** and press the magnifying glass (1). Type “lang” and press the first result (2). No such letters, or the search finds nothing? Press “Stuck?” at the top of this lesson.
    image:
      src: media/shared/language/lang-find-android.svg
      alt: 'Two Android phones. 1: at the top of Settings, the search box with a magnifying glass, circled. 2: in the search results, the first line with a globe sign, circled.'
      marked: [magnifying glass]
      unmarked: {Settings: earlier}
    tip: It also works without the search. At the bottom of Settings, open the line with an “i” in a circle, then the line with a globe. On a Samsung, open the line with sliders, then the very first line.
  - title: Add your language
    kind: do
    only: [android]
    away: true
    text: Press the line with a plus sign (1). Find your language in the list and press it (2).
    image:
      src: media/shared/language/lang-add-android.svg
      alt: 'Two phones. 1: below the line of one language, the line with a plus sign, circled. 2: on the next screen, in the list of languages, one line, circled.'
    tip: Asked for a country? Pick yours. Your language isn't there? Press the three dots at the top right, then the line that appears.
  - title: Make it the main one
    kind: do
    only: [android]
    away: true
    text: The phone asks whether to change the language, so press the right button (1). No question? Press the three dots next to your language and the first line (2), then the right button again.
    image:
      src: media/shared/language/lang-top-android.svg
      alt: 'Two phones. 1: in a box with two buttons, the right one, circled. 2: on the next screen, the three dots next to the second language and, in the list that opens, the first line, circled.'
    tip: On a Samsung there are no three dots; press your language in the list, then the button at the bottom. Picked the wrong language? Repeat the same steps; the signs stay the same.
  - title: Open the languages
    kind: do
    only: [iphone]
    away: true
    text: Open **Settings** and press the line with a grey gear (1). Then press the line with a blue globe (2).
    image:
      src: media/shared/language/lang-open-iphone.svg
      alt: 'Two iPhone screens. 1: in the Settings list, the line with a gear sign, circled. 2: on the next screen, the line with a blue globe sign, circled.'
      marked: [grey gear, blue globe]
      unmarked: {Settings: earlier}
    tip: No globe? An older iPhone system may show no signs here. Then look in the middle of the list, in the biggest group of lines.
  - title: Add your language
    kind: do
    only: [iphone]
    away: true
    text: Below the list of languages, press the blue line (1). Find your language and press it (2).
    image:
      src: media/shared/language/lang-add-iphone.svg
      alt: 'Two iPhone screens. 1: below the line of one language, a blue line, circled. 2: on the next screen, in the list of languages, one line, circled.'
    tip: There is a search at the top of the list; type the first letters of your language.
  - title: Choose it
    kind: do
    only: [iphone]
    away: true
    text: Two buttons appear at the bottom. Press the top one (1). The screen goes dark for a moment and comes back in your language.
    image:
      src: media/shared/language/lang-use-iphone.svg
      alt: 'An iPhone screen with two buttons at the bottom, one above the other. 1: the top one, circled.'
    tip: Pressed the bottom one? Your language stays in the list; drag it to the top. Picked the wrong language? Repeat the same steps; the signs stay the same.
---
Apps usually switch to the same language. One that doesn't, doesn't have that language. A keyboard with your language's own letters is in lesson 69.
