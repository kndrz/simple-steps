---
# Internet lesson: a ticket, a recipe or another page saved on the phone as a PDF file. Not learner text.
# Neighbours: 57 (print on a computer; PDF is only its fallback), 129 (a paper page to PDF), 53 (find a file), 96 (bookmark).
# Facts (pages opened and read 2026-12-26):
# - Android, Chrome (https://support.google.com/chrome/answer/1069693?hl=en&co=GENIE.Platform%3DAndroid): "At the top right, tap More
#   › Share", "Select Print", "At the top, select a printer", "To save your print preview as a PDF, tap Save as PDF", "Choose where
#   to save the PDF file on your device".
# - Samsung: https://www.samsung.com/us/support/answer/ANS10003387/, "Tap Select printer at the top of the screen, and then tap Save as
#   PDF. Tap the yellow PDF icon that appears, choose a location to store the PDF, and then tap Save"; in Samsung Internet, three
#   lines, then "Print/PDF" (https://www.samsung.com/nz/support/mobile-devices/print-from-samsung-phone/, 2024-05-09).
# - iPhone, iOS 27 (https://support.apple.com/guide/iphone/iphfd5b616b5/ios): the Page Menu button › Share › Markup › the Done button
#   (blue, with a tick) › "Save File To" › a name › Save. In the Bottom and Top layouts, the Share button at once. iOS 26 (version 26 of
#   the same page): More (three dots) in place of the Page Menu, and More › Done in the window. This guide does not mention a way
#   through Print, so the lesson does not teach one.
# - The Page Menu is to the left of the search field, and On My iPhone is a place on the phone itself
#   (https://support.apple.com/lt-lt/guide/iphone/iphb3100d149/27/ios/27, read in Lithuanian); files on the phone are in Files › Browse ›
#   On My [device] (https://support.apple.com/lt-lt/102570, the same).
# - No internet: Airplane Mode in Control Center; Wi-Fi can be turned back on in it
#   (https://support.apple.com/guide/iphone/travel-with-iphone-iphb771143ee/ios); Control Center opens from the top-right edge, on an
#   iPhone SE from the bottom (https://support.apple.com/lt-lt/guide/iphone/iph59095ec58/ios). Android: swipe down from the top; Wi-Fi may
#   stay on too (https://support.google.com/pixelphone/answer/2819583).
# - Tickets shown only in an app: an airline's help page answered 403 and was not read, so the lesson only says to read the ticket.
# - The practice is this lesson's own page (away: none in steps 2 and 3). The window that opens covers it, so step 2 only finds the
#   button and step 3 asks to read everything first.
# Pictures: wordless drawings shared by every language (media/shared/savepdf/): menu-*, the browser's menu (1), its share row (2)
# and the share window with a printer or a pencil (3); save-*, the PDF window and choosing the place; open-*, the files app and the
# new PDF at the top of the list; plane-*, the controls with a plane (1) and the file open, with a plane sign at the top;
# ticket-plain, a ticket open with an empty place for the code, without marks (for a question).
id: 214-save-as-pdf
status: published
translatedFrom: {lang: lt, source: "9e340c28a87a", practice: "7105b46df6e1"}
unverified: "The names of the buttons and the steps come from Google, Samsung and Apple help pages; nobody checked on a real phone how the share window is laid out, where the PDF button is, the words “Downloads” and “Save” in Android's folder window, or how this lesson's page looks once saved"
order: 484
group: internet
reviewed: 2026-12-26
title: Save a ticket or a web page as a PDF
summary: A ticket, a recipe or a set of rules stays on your phone and opens without the internet, even if the website changes.
minutes: 5
recipe: how-to
level: everyday
teaches: [save-pdf]
skills: {save-pdf: Save a web page on your phone as a PDF}
uses: [find-download]
platforms: [android, iphone]
short:
  - 'On an Android phone, in Chrome: the three dots, **Share**, **Print**, then **Save as PDF** and the round PDF button.'
  - 'On an iPhone, in Safari: **Share**, **Markup**, the tick, then **Save File To**.'
  - You will find the file in the Files app (My Files on a Samsung phone).
  - Open it and check that all the pages and the ticket's code are there.
  - Some tickets must be shown in the seller's app, so read what the ticket says.
steps:
  - title: When does a PDF help?
    kind: read
    text: A PDF file is a copy of the page on your phone. For a ticket, a copy is not always enough, so read what the ticket says.
    compare:
      - text: A recipe from a website
        why: That works. It opens without the internet, even if the website changes.
        good: true
      - text: A ticket with a code
        why: That works if the file shows the code and all the pages.
        good: true
      - text: A ticket that says “Show it in the app”
        why: Won't do. Your PDF may be refused, so open the seller's app.
        good: false
  - title: Find “Print”
    kind: do
    only: [android]
    away: none
    onPhone: true
    text: Press the three dots at the top (1), then **Share** (2). Swipe the bottom row of buttons left until you see **Print** (3). Don't press it yet. Swipe the window down.
    image:
      src: media/shared/savepdf/menu-android.svg
      alt: 'Two phones. 1: the three dots at the top right of the browser, outlined. 2: the menu row with an arrow pointing up, outlined. 3: the button with a printer in the share window, outlined.'
      marked: [Share, Print]
    tip: Using Samsung Internet? Press the three lines and look for “Print/PDF”. You don't need to own a printer.
  - title: Find “Markup”
    kind: do
    only: [iphone]
    away: none
    onPhone: true
    text: In Safari, press the lines left of the address (1), then **Share** (2). Scroll to **Markup** (3), but don't press it yet. Swipe the window down. No lines? Press the three dots or the square with an arrow.
    image:
      src: media/shared/savepdf/menu-iphone.svg
      alt: 'Two iPhones. 1: the short lines at the bottom, left of the address, outlined. 2: the menu row with an arrow pointing up, outlined. 3: the row with a pencil in the share list, outlined.'
      marked: [Share, Markup]
    tip: The square with an arrow pointing up is “Share” itself, so after it scroll straight to “Markup”.
  - title: Save this page
    kind: do
    only: [android]
    away: none
    onPhone: true
    text: Read it all first, as the window will cover the lesson. Press the dots, “Share” and **Print** again. At the top, choose **Save as PDF** (1). Press the round PDF button (2), the “Downloads” folder and **Save** (3).
    image:
      src: media/shared/savepdf/save-android.svg
      alt: 'Two phones. 1: the row with a PDF sign at the top of the print window, outlined. 2: the round PDF button, outlined. 3: the blue button at the bottom of the folder window, outlined.'
      marked: [Save as PDF, Save]
      unmarked: {Print: earlier}
    tip: No “Downloads” folder? Press the three lines at the top left. Can't see the lesson? Press Back.
  - title: Save this page
    kind: do
    only: [iphone]
    away: none
    onPhone: true
    text: Read it all first, as the window will cover the lesson. Open “Share” again and press **Markup**. Then the tick (1), **Save File To** (2), **On My iPhone** (3) and **Save** (4). No tick? Press the three dots, then “Done”.
    image:
      src: media/shared/savepdf/save-iphone.svg
      alt: 'Two iPhones. 1: the tick at the top left, outlined. 2: the menu row with a folder, outlined. 3: the row with a phone in the next window, outlined. 4: the blue button at the top right, outlined.'
      marked: [Save File To, On My iPhone, Save]
      unmarked: {Markup: earlier}
    tip: No “On My iPhone”? In that window, press “Browse” or the back arrow until you see the list of places.
  - title: Open the saved file
    kind: do
    only: [android]
    away: true
    text: Open the “Files” app (“My Files” on Samsung), then **Downloads** (1). Press the new PDF file (2). Is the whole page there? If it's a ticket, check that all its pages and its code are there.
    image:
      src: media/shared/savepdf/open-android.svg
      alt: 'Two phones. 1: the tile with an arrow down in the files app, outlined. 2: the first row in the list of files, with a PDF sign, outlined.'
      marked: [Downloads]
    tip: No file? It may be in another folder. Open the files app and look among the recent files.
  - title: Open the saved file
    kind: do
    only: [iphone]
    away: true
    text: Open the “Files” app. Press **Browse** (1), then **On My iPhone** (2). Press the new PDF file (3). Is the whole page there? If it's a ticket, check that all its pages and its code are there.
    image:
      src: media/shared/savepdf/open-iphone.svg
      alt: 'Two iPhones. 1: the folder sign at the bottom right, outlined. 2: the row with a phone in the list of places, outlined. 3: the first row in the list of files, with a PDF sign, outlined.'
      marked: [Browse, On My iPhone]
    tip: No file? You may have saved it elsewhere. Go back to the list of places and look in “iCloud Drive”.
  - title: Try it without the internet
    kind: do
    only: [android]
    away: true
    text: Swipe down twice from the top of the screen and press the airplane button (1). Wi-Fi still on? Turn it off too. Open the file again. It works. Then turn the internet back on to go on.
    image:
      src: media/shared/savepdf/plane-android.svg
      alt: 'Two phones. 1: the blue button with a plane in the quick settings, outlined. On the other phone the saved page is open, with a plane sign at the top.'
      marked: [Airplane mode]
    tip: Nobody can call you while airplane mode is on, so remember to turn it off.
  - title: Try it without the internet
    kind: do
    only: [iphone]
    away: true
    text: Swipe down from the top right edge and press the plane (1). A phone with a Home button? Swipe up from the bottom. Open the file again. It works. Then turn the plane off to go on.
    image:
      src: media/shared/savepdf/plane-iphone.svg
      alt: 'Two iPhones. 1: the round orange button with a plane at the top left of the controls, outlined. On the other phone the saved page is open, with a plane sign at the top.'
      marked: [plane]
    tip: Wi-Fi still on? Press its sign in the same window too. Nobody can call you while the plane is on.
---
Save your own ticket the same way: open its page and repeat steps 3 and 4. To find the file again later, see [“Find a downloaded file”](lesson:53-find-download).
