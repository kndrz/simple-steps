---
# Device lesson: find any setting with the search box in Settings. Not learner text.
# Why: lessons and guides say "Settings › … › …", but the rows differ by maker and version. Even the Pixel's help
# names one section two ways on one page. The search finds a row by its name. Lessons 27, 33, 37 and 84 already
# search this way on Android.
# Facts (read 2026-12-26):
# - iPhone (Apple's iPhone User Guide, "Find settings on iPhone", https://support.apple.com/guide/iphone/iph079e1fe9d/ios):
#   tap the search field, enter a term such as "volume", then tap the setting. iOS 27: the search field is at the
#   bottom of the Settings screen, with the results above it; the iOS 26 version of the page puts it at the top.
#   Hence "at the bottom or the top" in the text, and iOS 27 in the drawing.
# - Android: "Search for and select Font size" (Google's Android accessibility help 11183305); the search box with a
#   magnifier at the top of Settings, as in lessons 27 and 37. Samsung: "tap the Search icon" (Samsung's "How to use
#   Settings Search on Galaxy devices", 2026-11-04); its magnifier is at the top right.
# - The example word "bright": Pixel "Brightness level" and "Adaptive brightness" (Pixel help 6111557), iPhone
#   "Display & Brightness". In Lithuanian, Samsung names it with another word than Google and Apple; a fork checks
#   its own language's words.
# Pictures: drawings without words, shared by every language (media/shared/settings/; Android: lesson 27's
# media/shared/basics/settings-search.svg).
id: 134-search-settings
status: published
translatedFrom: {lang: lt, source: "6a0c3802d016", practice: "5ac1e4ae6d7e"}
order: 374
group: device
reviewed: 2026-12-26
unverified: "Nobody tried these searches on a real phone; where Samsung puts its magnifier comes from its help page"
title: Find a setting with the search box
summary: A row named in a lesson is called something else on your phone, or sits elsewhere? The search in Settings finds it from a few letters.
minutes: 2
recipe: how-to
level: start
teaches: [settings-search]
skills: {settings-search: Find a setting with the search box}
platforms: [android, iphone]
short:
  - Open **Settings** and press the search box with the magnifier.
  - On an Android phone it's at the top; on an iPhone, at the bottom or the top. Can't see it? Swipe the list down.
  - Type the first letters of a word, such as “bright”, and press the line it finds.
  - Nothing found? Try another word, because makers name the same thing differently.
steps:
  - title: Where is that row?
    kind: read
    text: |
      A lesson says: “Settings › Display & Brightness”. Your phone may have no such row, because makers name the same thing differently.
    compare:
      - text: Open every row in turn
        why: It takes long. Settings has hundreds of rows, some hidden deeper.
        good: false
      - text: Ask AI where it is
        why: It can help, but AI often describes the way on another phone.
        good: false
      - text: Search in Settings
        why: That works. Type a few letters, and the phone shows the row wherever it is.
        good: true
  - title: Find the brightness
    kind: do
    only: [android]
    away: true
    text: Open **Settings** and press the magnifier at the top (1). Type “bright” and press the line it finds (2).
    image:
      src: media/shared/basics/settings-search.svg
      alt: 'Two Android phones. 1: the search field with a magnifying glass at the top of Settings, circled. 2: after typing, the first line found, circled.'
      marked: [magnifier]
      unmarked: {Settings: earlier}
    tip: On a Samsung, the magnifier is at the top right. Nothing found? Type a shorter word, or another one.
  - title: Find the brightness
    kind: do
    only: [iphone]
    away: true
    text: Open **Settings** and press the search box (1) at the bottom or the top of the screen. Can't see it? Swipe the list down. Type “bright” and press the line it finds (2).
    image:
      src: media/shared/settings/search-iphone.svg
      alt: 'Two iPhones. 1: the search box with a magnifier at the bottom of Settings, outlined. 2: after typing, the first line found above the box, outlined.'
      marked: [search box]
      unmarked: {Settings: earlier}
    tip: The results show while you type, so a few letters are enough. Nothing found? Type a shorter word, or another one.
  - title: Search for your own word
    kind: do
    away: true
    text: Press the back arrow at the top left to return to the search. Press the cross at the end of the box (1) to delete the word. Type what you want to find, such as “font” or “sound”.
    image:
      src: media/shared/settings/search-clear.svg
      alt: 'A search box, enlarged: a magnifier, a typed word and 1: the cross at the end of the box, outlined. Below the box, two lines found.'
      marked: [cross]
    tip: Type the start of a word. A setting's name may use a longer form of it, and “bright” also finds “Brightness”.
---
The search helps in other lessons too. When the way to a setting is different on your phone, search for its last word. For “Settings › Display › Font size”, type “font”.
