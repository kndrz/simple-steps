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
# - Samsung: Settings > Display > Font size and style, slider (Samsung's support pages, read 2026-12-24). A search
#   for "Font size" finds that line too: its name starts with those words. Not yet tried on a real Samsung or
#   plain Android phone.
# - 2026-12-24, trimmed ("See, Do, Your own, Test"): 5 -> 3 steps. No Try it (it drilled Display > Text Size,
#   while a real Android phone needs Font size), no step of its own to open Settings, the long iPhone extra is
#   step 2's tip.
# Every picture is a drawing without words, shared by all languages (media/shared/basics/). Step 1's
# text-size-before-after.svg: the same message in small and in big letters (the words drawn as bars).
# Translating: write the names in bold as your language's phones show them (the two sources above have them).
id: 27-bigger-text
status: published
translatedFrom: {lang: lt, source: "795b4d4700ec", practice: "88651c09e124"}
order: 27
group: device
reviewed: 2026-12-24
title: Make the words on your phone bigger
summary: Are the words on your phone too small? Make them bigger in Settings, in a few minutes.
minutes: 3
recipe: how-to
level: start
teaches: [text-size]
platforms: [android, iphone]
short:
  - Open **Settings**, the app with a gear.
  - On an Android phone, press the magnifying glass at the top, type **Font size** and open that line.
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
  - title: The same message, before and after
    kind: read
    text: On the left, a message in small letters; on the right, the same one in bigger letters. Your phone can do the same.
    image:
      src: media/shared/basics/text-size-before-after.svg
      alt: Two phones with the same chat. On the left the letters of the messages are small, an arrow, on the right the same messages in big letters.
  - title: Make your words bigger
    kind: do
    only: [android]
    away: true
    text: |
      Open **Settings**, the app with a gear. At the top, press the magnifying glass (1), type **Font size** and open that line (2). Drag the slider to the right.
    image:
      src: media/shared/basics/settings-search.svg
      alt: 'Two Android phones. 1: the search field with a magnifying glass at the top of Settings, circled. 2: after typing, the first line found, circled.'
      marked: [Font size]
      unmarked: {Settings: earlier}
    tip: No gear on the home screen? Swipe up from the bottom to see all your apps. No search? Open the line **Display**. The font size is often in there.
  - title: Make your words bigger
    kind: do
    only: [iphone]
    away: true
    text: |
      Open **Settings**, the app with a gear. Press **Display & Brightness** (1), then **Text Size** (2). Drag the slider to the right.
    image:
      src: media/shared/basics/settings-text-size.svg
      alt: 'Two iPhones. 1: in Settings, the line with a sun, circled. 2: on the page that opens, the line under the two small phones, circled.'
      marked: [Display & Brightness, Text Size]
      unmarked: {Settings: earlier}
    tip: The slider is at its end and the words are still too small? In Settings, press **Accessibility**, **Display & Text Size**, **Larger Text** and switch on **Larger Accessibility Sizes**. Then drag the slider on that page to the right.
  - title: 'Open your messages: is it comfortable?'
    kind: do
    away: true
    text: |
      Open your messages and read a little. Too big? Drag the same slider (1) to the left.
    image:
      src: media/shared/basics/text-size-slider-smaller.svg
      alt: 'Two phones. Left: big words, and the knob of the slider circled (1), near the big letter A. Right: the knob dragged to the left, the words smaller.'
    tip: A few apps choose the size of their words themselves. There it stays as it was. You can change the size whenever you like.
---
The new size holds in messages, in Settings and in most apps.
