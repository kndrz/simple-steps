---
# Device lesson: bigger words on the whole computer (menus, folders, file names). Not learner text.
# Lesson 27 (the words on the phone) is next door.
# Facts (read 2026-12-26):
# - Windows: the Windows key and U open the accessibility page of Settings; "Select Text size. Drag the Text size
#   slider to the right … select Apply"; it changes "title bars, menus, and icon texts"; everything at once: Display ›
#   Scale; on Windows 10 the same keys open a page with the slider already on it
#   (https://support.microsoft.com/en-us/accessibility/windows/make-text-and-apps-bigger and
#   https://support.microsoft.com/en-us/accessibility/windows/change-the-size-of-text-in-windows).
# - Mac: Apple menu › System Settings › Accessibility in the sidebar › Display › scroll down to Text › "Text size" ›
#   the slider to the right; it changes the desktop, app sidebars and the apps listed, and the menu next to an app
#   gives it a size of its own (https://support.apple.com/guide/mac-help/mchld786f2cd/mac). "Menu bar size" › Large,
#   then log out and in again (https://support.apple.com/guide/mac-help/unac089/mac). Everything at once: Displays ›
#   Larger Text (https://support.apple.com/guide/mac-help/mchlbc4c53ca/mac). macOS 12 and older say System
#   Preferences (version 12.0 of the first page).
# - Chromebook: the time at the bottom right › Settings › Device › Displays › "Display and text size"
#   (https://support.google.com/chromebook/answer/1060909?hl=en). That it is a slider: Google's page for developers
#   (https://developers.google.com/chromeos/app-development/learn/optimizing-games-display.md). Ctrl, Shift and +
#   make everything bigger, with 0 the size resets (https://support.google.com/chromebook/answer/6320705?hl=en).
#   "Display settings" on the accessibility page changes the same size
#   (https://support.google.com/chromebook/answer/177893?hl=en); this way is shorter and described to its end.
# - Where the gear sits in the Chromebook's panel, the layout of the windows and the colours are the drawings' own.
# Translating: take the names in bold from your language's help pages; Lithuanian keeps the Mac's English words
# because macOS has no Lithuanian interface, and your language may have its own.
# Pictures: drawings without words, shared by every language (media/shared/textsize/).
id: 179-bigger-computer-text
status: published
translatedFrom: {lang: lt, source: "19d829462744", practice: "acfd467c0434"}
order: 419
group: device
reviewed: 2026-12-26
unverified: the names of the buttons and the way to them come from the help pages of Microsoft, Apple and Google; nobody has checked them on a real computer yet
title: Make the words bigger on the computer
summary: Are the names of menus, folders and files too small? One slider in Settings makes them bigger on the whole computer.
minutes: 3
recipe: how-to
level: everyday
teaches: [computer-text-size]
skills: {computer-text-size: Make the words on a computer bigger}
platforms: [windows, mac, chromebook]
short:
  - On a Windows computer, press the Windows key and U together, then click **Text size**. After changing the size, click **Apply**.
  - On a Mac, click the apple, then **System Settings**, **Accessibility**, **Display** and **Text size**.
  - On a Chromebook, click the time, the gear, then **Device** and **Displays**.
  - Drag the slider there to the right and the words grow. Too big? Drag it to the left.
steps:
  - title: The same folder, before and after
    kind: read
    text: On the left, the menu and the file names are small; on the right, the same ones are bigger. Your computer can do the same.
    image:
      src: media/shared/textsize/before-after.svg
      alt: Two windows with the same list of files. On the left the words are small, then an arrow, on the right they are big.
  - title: Open the settings
    kind: do
    only: [windows]
    away: true
    text: Press the key with the Windows sign (1) and the letter U (2) together. The settings page “Accessibility” opens. It is useful for everyone.
    image:
      src: media/shared/textsize/keys-windows.svg
      alt: 'A keyboard. 1: the key with four small squares in the bottom row, outlined. 2: the letter U in a row of letters, outlined.'
    tip: Hold the Windows key down first, then press U briefly.
  - title: Open the settings
    kind: do
    only: [mac]
    away: true
    text: At the top left of the screen, click the apple (1). In the list, choose **System Settings** (2).
    image:
      src: media/shared/textsize/open-mac.svg
      alt: 'The top of a computer screen. 1: the apple sign in the left corner, outlined. 2: the second line of the list that opened, outlined.'
      marked: [System Settings]
    tip: See “System Preferences”, on an older Mac? Click **Displays**, choose **Scaled**, then **Larger Text**. You won't need the next steps.
  - title: Open the settings
    kind: do
    only: [chromebook]
    away: true
    text: At the bottom right of the screen, click the time (1). At the bottom right of the panel that opens, click the gear (2).
    image:
      src: media/shared/textsize/open-chromebook.svg
      alt: 'A computer screen. 1: the time at the bottom right, outlined. 2: the gear at the bottom right of the panel that opened above it, outlined.'
    tip: Keys open the panel too. Press Alt, Shift and S together.
  - title: Find the text size
    kind: do
    only: [windows]
    away: true
    text: Click **Text size** (1). No such line, but you can already see a slider? Go on to the next step.
    image:
      src: media/shared/textsize/find-windows.svg
      alt: 'The settings window. 1: the line with a letter A at the top of the list on the right, outlined.'
      marked: [Text size]
    tip: People whose computer has Windows 10 see the slider straight away.
  - title: Find the display settings
    kind: do
    only: [mac]
    away: true
    text: On the left of the window, click **Accessibility** (1), then **Display** on the right (2).
    image:
      src: media/shared/textsize/find-mac.svg
      alt: 'The settings window. 1: the line with a person in a circle on the left, outlined. 2: the line with a sun on the right, outlined.'
      marked: [Accessibility, Display]
    tip: Can't see the line? Scroll the list on the left down.
  - title: Find the display settings
    kind: do
    only: [chromebook]
    away: true
    text: On the left of the window, click **Device** (1), then **Displays** on the right (2).
    image:
      src: media/shared/textsize/find-chromebook.svg
      alt: 'The settings window. 1: the line with a laptop on the left, outlined. 2: the line with a screen on the right, outlined.'
      marked: [Device, Displays]
  - title: Make the words bigger
    kind: do
    only: [windows]
    away: true
    text: Drag the slider (1) to the right until the sample is comfortable to read. Then click **Apply** (2).
    image:
      src: media/shared/textsize/slider-windows.svg
      alt: 'The settings window, with a sample of text at the top. 1: the knob of the slider under it, outlined, an arrow to the right. 2: a dark button, outlined.'
      marked: [Apply]
    tip: Only the sample grows? That's how it works. All the words change when you click “Apply”.
  - title: Make the words bigger
    kind: do
    only: [mac]
    away: true
    text: Scroll down and click **Text size** (1). In the window that opens, drag the slider (2) to the right. No such line? On the left, click **Displays** and choose **Larger Text**.
    image:
      src: media/shared/textsize/slider-mac.svg
      alt: 'The settings window. 1: a line on the right, outlined. 2: the knob of the slider in the window that opened over it, outlined, an arrow to the right.'
      marked: [Text size]
      unmarked: {Displays: later, Larger Text: later}
    tip: Want everything bigger, not only the words? **Displays** and **Larger Text** do that too.
  - title: Make the words bigger
    kind: do
    only: [chromebook]
    away: true
    text: Find **Display and text size**. Drag the slider there (1) a little to the right. The words grow, and so does everything else.
    image:
      src: media/shared/textsize/slider-chromebook.svg
      alt: 'The settings window with a screen sign. 1: the knob of the slider between a small and a big letter A, outlined, an arrow to the right.'
      marked: [Display and text size]
    tip: Keys are quicker. Press Ctrl, Shift and + together.
  - title: Check that it's comfortable
    kind: do
    only: [windows]
    away: true
    text: Open a folder and read the file names. Too big? In the settings, drag the same slider (1) to the left and click **Apply** (2) again.
    image:
      src: media/shared/textsize/back-windows.svg
      alt: 'The settings window with a big sample of text. 1: the knob of the slider, outlined, an arrow to the left. 2: a dark button, outlined.'
      marked: [Apply]
    tip: Are the words in some program still small? In the settings, click **Display** and choose a bigger number next to **Scale**. Then everything grows.
  - title: Check that it's comfortable
    kind: do
    only: [mac]
    away: true
    text: Read the file names on the desktop. Too big? Drag the same slider (1) to the left. To change one app only, use the list, next to the app's name (2).
    image:
      src: media/shared/textsize/back-mac.svg
      alt: 'The text size window. 1: the knob of the slider, outlined, an arrow to the left. 2: the box next to the first app in the list, outlined.'
    tip: Is the menu at the top of the screen still small? Where you found “Text size”, choose “Large” next to “Menu bar size”. Then restart the computer.
  - title: Check that it's comfortable
    kind: do
    only: [chromebook]
    away: true
    text: Open your email or your files and read a little. Too big? In the settings, drag the same slider (1) to the left.
    image:
      src: media/shared/textsize/back-chromebook.svg
      alt: 'The settings window with a screen sign. 1: the knob of the slider, nearer the big letter A, outlined, an arrow to the left.'
    tip: Keys bring back the size you started with. Press Ctrl, Shift and 0 together.
---
Is only one web page small? In the browser, press Ctrl and + together (on a Mac, Cmd and +). Ctrl or Cmd and 0 brings it back.

You can change the size whenever you like. For the mouse pointer, see [lesson 107](lesson:107-bigger-pointer); for your phone, [lesson 27](lesson:27-bigger-text).
