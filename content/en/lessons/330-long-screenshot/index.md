---
# Phone lesson: one long screenshot – a whole page in one picture. Not learner text.
# Why: an order confirmation, a recipe or a long chat doesn't fit on one screen, so people take ten screenshots.
#   The phone can take one long one. The basics are lesson 31.
# Facts (read 2026-12-27):
# - Android (Google help 9075928): "These steps work on devices running Android 12 and up, on most screens that
#   allow you to scroll"; the power and volume down buttons together; at the bottom, "Capture more" (AOSP SystemUI,
#   screenshot_scroll_label); choose what to keep with the frame; save. The save button's word in Lithuanian was not
#   found, so the text points to its place.
# - Samsung (Samsung help, 2022-07-28): right after the screenshot, the scroll capture sign (arrows pointing down) in
#   the toolbar; each press scrolls down; to finish, press beside the toolbar; the screenshot goes to the gallery.
# - iPhone: the side and volume up buttons (lesson 31); at the top of the screenshot view, "Full Page" – "capture an
#   entire webpage in Safari" (Apple guide); the tick (lesson 31) › "Save to Photos" – since iOS 17 (Fox News,
#   2024-05-27; AppleInsider, 2024-03-07: also "Save PDF to Files"). The Lithuanian word for "Full Page" was not
#   found, so the text points to its place.
# Pictures: wordless drawings (media/shared/longshot/; the buttons – lesson 31's media/shared/basics/).
id: 330-long-screenshot
status: published
unverified: "the Android long screenshot frame and the iPhone whole-page tab not seen on a real phone in Lithuanian"
translatedFrom: {lang: lt, source: "5029bc436c2f", practice: "8baf9482f70f"}
order: 599
group: device
reviewed: 2026-12-27
title: A whole long page in one screenshot
summary: A recipe or an order confirmation won't fit on the screen? Your phone takes one long screenshot, from top to bottom.
minutes: 3
recipe: how-to
level: everyday
teaches: [long-screenshot]
uses: [screenshot]
skills: {long-screenshot: Take a long screenshot of a whole page}
platforms: [android, iphone]
short:
  - Take a screenshot as usual.
  - On an Android phone, press **Capture more** at the bottom, pull the frame down to the end and save.
  - On an iPhone, press the screenshot and choose the whole page at the top. Then press the tick and save it to Photos.
  - The long screenshot goes into your photos, like an ordinary one.
steps:
  - title: Too long for one screen
    kind: read
    text: An order confirmation or a recipe is longer than the screen. How do you keep all of it?
    compare:
      - text: Take several screenshots, scrolling down
        why: You can, but they scatter among your photos, and it's easy to miss a part.
        good: false
      - text: Keep just the link
        why: The page may change or disappear.
        good: false
      - text: Take one long screenshot
        why: Right. The whole page in one picture.
        good: true
  - title: Take a screenshot
    kind: do
    only: [android]
    away: browser
    text: Open a long page, for example a recipe. Press the volume down button (1) and the power button (2) at the same time, then let go.
    image:
      src: media/shared/basics/screenshot-android.svg
      alt: 'The top of an Android phone, seen from the front. Two buttons on its right edge are circled: 1, the lower end of the long volume button; 2, the short power button under it.'
  - title: Capture more
    kind: do
    only: [android]
    away: browser
    text: A small screenshot appears at the bottom of the screen with buttons under it. Press **Capture more** (1).
    image:
      src: media/shared/longshot/capture-android.svg
      alt: 'A page on a phone, a small copy of it at the bottom left. 1 – under it, on the right of the row of buttons, a button with two arrows pointing down is ringed.'
      marked: [Capture more]
    tip: No such button? On a Samsung phone, press the sign with arrows pointing down – each press adds one more screen. When it's enough, press beside the toolbar.
  - title: Choose how much to keep
    kind: do
    only: [android]
    away: browser
    text: The whole page appears, made small. Pull the frame's lower edge down as far as you need (1). Then press the save button at the top left (2).
    image:
      src: media/shared/longshot/crop-android.svg
      alt: 'On a phone, the whole page shrunk into a narrow strip. 1 – the lower edge of a light frame is ringed, with an arrow pointing down from it. 2 – at the top left, a blue button is ringed.'
  - title: Take a screenshot
    kind: do
    only: [iphone]
    away: browser
    text: In the Safari browser, open a long page, for example a recipe. Press the side button and the volume up button at the same time, and let go at once. The screenshot stayed small in the corner? Press it.
    image:
      src: media/shared/basics/screenshot-iphone.svg
      alt: The top of an iPhone, seen from the front. Two buttons are circled, the volume up button on its left edge and the side button on its right edge.
      marked: [side button, volume up button]
  - title: Choose the whole page
    kind: do
    only: [iphone]
    away: browser
    text: At the top, press the second tab – the whole page (1). Then press the tick (2) and **Save to Photos**.
    image:
      src: media/shared/longshot/full-iphone.svg
      alt: 'The screenshot view on a phone. Two tabs at the top, 1 – the second is ringed. 2 – at the top right, the tick is ringed. On the right, a narrow strip of the whole page.'
      marked: [whole page, tick]
      unmarked: {Save to Photos: later}
    tip: No tabs? You can keep the whole page in the Safari browser, but not in every app.
---
The long screenshot goes into your photos, like an ordinary one. Before you send it to anyone, look it over. It shows everything that was on the page, even your address and order number. The long screenshot button only appears where the page can scroll. [Lesson 31](lesson:31-take-screenshot) shows how to take an ordinary screenshot. Need a document, not a picture? [Save the page as a PDF](lesson:214-save-as-pdf).
