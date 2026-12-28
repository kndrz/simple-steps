---
# Browser lesson: Chrome on a computer shows the page's QR code, and the phone's camera scans it: the same page opens
#   on the phone. Not learner text.
# Why: a recipe, a form or an address is found on the computer but needed in the kitchen, the shop or on the road.
#   The code moves the page without a cable, a sign-in or typing the address.
#   Neighbours: 44 (scan a QR code), 258 (WhatsApp on the computer), 182 (tabs).
# Facts (read 2026-12-28):
# - Chromium's strings (chrome/app/generated_resources.grd, main branch): the page's menu
#   IDS_CONTEXT_MENU_GENERATE_QR_CODE_PAGE "Create QR Code for this page" ("Create QR Code for this Page" on a Mac);
#   the window's title IDS_BROWSER_SHARING_QR_CODE_DIALOG_TITLE "Scan QR Code"; its keys "Download" and "Copy"; the
#   app menu IDS_CAST_SAVE_AND_SHARE_MENU "Cast, save, and share", with IDS_APP_MENU_CREATE_QR_CODE "Create QR code".
# - The window's tooltip (IDS_BROWSER_SHARING_QR_CODE_DIALOG_TOOLTIP): a QR scanner app or some camera apps on the
#   phone scan the code. The code holds only the page's address (up to a character limit), so a sign-in does not
#   move to the phone.
# Pictures: wordless drawings (media/shared/pageqr/).
id: 496-page-qr
status: published
translatedFrom: {lang: lt, source: "a31736071aab", practice: "695ca3950da4"}
order: 765
group: internet
reviewed: 2026-12-28
title: Need the page on your phone? Show its QR code
summary: Found a recipe or a form on the computer, but you need it on your phone? Chrome shows the page's QR code, and the phone's camera opens the same page.
minutes: 2
recipe: how-to
level: everyday
teaches: [page-qr]
uses: [scan-qr]
skills: {page-qr: Move a page from the computer to the phone}
platforms: [windows, mac, chromebook]
short:
  - On the computer, right-click an empty spot on the page.
  - In the menu, choose “Create QR Code for this page”. A square code appears.
  - Point the phone's camera at the code and press the link that appears.
  - The same page opens on the phone. You sign in to your account there separately.
steps:
  - title: Make the code
    kind: do
    away: browser
    text: Try making a code for this page. Right-click an empty spot on the page (1). In the menu, click **Create QR Code for this page** (2).
    image:
      src: media/shared/pageqr/menu.svg
      alt: 'A browser on a computer with a recipe. 1: an empty spot on the page is ringed, with a menu next to it. 2: a line in the menu is ringed.'
      marked: [Create QR Code for this page]
    tip: Using a touchpad? Instead of the right button, press the touchpad with two fingers at once.
  - title: Scan it with the phone
    kind: do
    away: true
    text: A window with the code appears (1). On the phone, open the camera and point it at the code. Press the link that appears (2).
    image:
      src: media/shared/pageqr/scan.svg
      alt: 'A laptop showing a window with a square code (1). In front of it, a phone: its camera shows the code, and the link under it is ringed (2).'
    tip: No link? Move the phone further from the screen, so the camera sees the whole code.
  - title: The page on the phone
    kind: read
    text: The same page is now open on the phone (1). On the computer, close the code window with its cross (2). Does the page need a sign-in? Sign in on the phone yourself; the code only carries the address.
    image:
      src: media/shared/pageqr/done.svg
      alt: 'The same recipe is open on a phone (1). Next to it, a laptop: the cross in the corner of the window with the code is ringed (2).'
---
Right-clicking is awkward? At the top right, click the three dots, then **Cast, save, and share** and **Create QR code**.

The phone won't read the code? There are more tips in the [QR code lesson](lesson:44-scan-qr).
