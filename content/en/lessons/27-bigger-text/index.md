---
# A first-steps lesson: bigger words on the whole phone. Not learner text.
# Facts checked 2026-12-23:
# - Android: "open the Settings app. Search and select Font size. … move the slider left or right"; "The font
#   size setting doesn't apply to some apps" (https://support.google.com/accessibility/android/answer/11183305).
#   The words are the system's own: packages/apps/Settings, values/strings.xml (android.googlesource.com, main):
#   settings_label "Settings", title_font_size "Font size", display_settings "Display". Phone makers name the
#   way to this line differently, so the step teaches the search.
# - iPhone: Settings > Display & Brightness > Text Size, drag the slider; larger still: Settings > Accessibility >
#   Display & Text Size > Larger Text (https://support.apple.com/102453, page dated 2023-08-22). The words are
#   those of iOS 26.7.1 (applelocalization.com), with "Larger Accessibility Sizes" for the switch.
# Every picture is a drawing without words, shared by all languages (media/shared/basics/).
# Translating: write the names in bold as your language's phones show them (the two sources above have them).
id: 27-bigger-text
status: published
translatedFrom: {lang: lt, source: "4ed4c9d403c6", practice: "5544b4a7d350"}
order: 27
group: device
reviewed: 2026-12-23
title: Make the words on your phone bigger
summary: Are the words on your phone too small? Make them bigger in Settings, in a few minutes. Practise first on a copy of a phone's settings.
minutes: 3
recipe: how-to
practiceFirst: true
level: start
teaches: [text-size]
platforms: [android, iphone]
short:
  - Open **Settings**, the app with a gear.
  - On an Android phone, press the magnifying glass, type **Font size** and open that line.
  - On an iPhone, press **Display & Brightness**, then **Text Size**.
  - Drag the slider to the right and the words grow. Too big? Drag it to the left.
explain:
  diagram: before-after
  before: [book-open]
  after: [{show: book-open, look: amber}]
  alt: A grey open book, an arrow, and the same book in yellow.
  lines:
    - It is like the same book, printed in larger letters.
    - The words are the same. Only the letters are bigger.
    - Fewer lines fit on the screen, so you scroll a little more.
steps:
  - title: Practise on a copy of a phone's settings
    kind: do
    text: |
      Try it right away, on a copy of a phone's settings.

      Then the next steps, on your own phone.
  - title: Open Settings
    kind: do
    away: true
    text: |
      Now for real. On your phone's home screen, press the gear: **Settings**. Not on the first screen? Swipe to the next one.
    image:
      src: media/shared/basics/home-settings.svg
      alt: A phone's home screen with app icons. The icon with a gear is circled.
      marked: [Settings]
    tip: You can also look in the list of all apps.
  - title: Search for the font size
    kind: do
    only: [android]
    away: true
    text: |
      Each phone maker names the lines its own way, so search. At the top of Settings, press the magnifying glass (1). Type **Font size** and press the line with these words (2).
    image:
      src: media/shared/basics/settings-search.svg
      alt: 'Two Android phones. 1: the search field with a magnifying glass at the top of Settings, circled. 2: after typing, the first line found, circled.'
      marked: [Font size]
    tip: No search? Look for the line **Display**. The font size is often in there.
  - title: Open the text size
    kind: do
    only: [iphone]
    away: true
    text: |
      In Settings, press **Display & Brightness** (1), then **Text Size** (2).
    image:
      src: media/shared/basics/settings-text-size.svg
      alt: 'Two iPhones. 1: in Settings, the line with a sun, circled. 2: on the page that opens, the line under the two small phones, circled.'
      marked: [Display & Brightness, Text Size]
  - title: Drag the slider
    kind: do
    away: true
    text: |
      Put your finger on the knob of the slider (1) and drag it to the right. The words on the screen grow at once.

      Too big? Drag the knob to the left. You can change the size whenever you like.
    image:
      src: media/shared/basics/text-size-slider.svg
      alt: 'Two phones. Left: small words, and the knob of the slider circled (1), between a small and a big letter A. Right: the knob dragged to the right, the words big.'
    tip: |
      On an iPhone the slider is at its end and the words are still too small? In Settings, press **Accessibility**, **Display & Text Size**, **Larger Text** and switch on **Larger Accessibility Sizes**. Then drag the slider on that page to the right.

      A few apps choose the size of their words themselves. There it stays as it was.
---
The new size holds in messages, in Settings and in most apps.
