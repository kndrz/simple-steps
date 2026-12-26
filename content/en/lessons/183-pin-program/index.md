---
# Computer lesson: pin a program to the bar at the bottom of the screen, so it is always one click away. Not learner
# text.
# Why: after closing a program, beginners can't find it again. A pinned icon stays in the bar after the program
# closes. Lesson 180 (hide a window and get it back) is next door.
# Sources (read 2026-12-26):
# - Windows: "If the app is already open, right-click on the icon on the taskbar, then select Pin to taskbar"; to undo
#   it, "Unpin from taskbar" (Microsoft, "Customize the Taskbar in Windows",
#   https://support.microsoft.com/windows/0657a50f-0cc7-dbfd-ae6b-05020b195b07).
# - Mac: "Control-click the app's icon, then choose Options > Keep in Dock"; to remove it, "Drag the item out of the
#   Dock until Remove is shown" (Apple, "Use the Dock on Mac", https://support.apple.com/guide/mac-help/mh35859/mac).
#   The red dot closes only the window and the app keeps running, so the check quits it with Command and Q.
# - Chromebook: the Launcher › find the app › right-click its icon › Pin to Shelf; to undo it, right-click it on the
#   shelf › Unpin (Google, https://support.google.com/chromebook/answer/3113576). The search key, on the left above
#   Shift, opens the same search (https://computerhope.com/issues/ch001861.htm). Google doesn't describe the menu of
#   an open app's icon on the shelf, so the lesson takes the route it describes.
# - All three have a calculator, found by search.
# - On a touchpad, a right-click is a press with two fingers (lesson 169).
# Pictures: drawings without words (media/shared/window/pin-*.svg): the bar at the bottom with the open calculator
# and the menu with the pin line marked; on a Mac, the menu with Options picked and Keep in Dock beside it; on a
# Chromebook, the search with the calculator found; then the calculator closed and its icon still in the bar.
# A fork: the screen words as your language's Windows and Chromebook show them, and the word to search for.
id: 183-pin-program
status: published
translatedFrom: {lang: lt, source: "36937c387b25", practice: "733b16b1f128"}
order: 458
group: device
reviewed: 2026-12-26
unverified: "The Windows, Mac and Chromebook menu words follow help pages; no one has seen the menus on a real computer"
title: Pin a program to the bar at the bottom
summary: Closed a program and can't find it again? Pin it to the bar at the bottom, and it waits there for good.
minutes: 3
recipe: how-to
level: start
teaches: [pin-program]
skills: {pin-program: Pin a program to the bar at the bottom}
uses: [type-text]
platforms: [windows, mac, chromebook]
short:
  - "Windows: open the program. In the bar at the bottom, right-click its icon and choose **Pin to taskbar**."
  - "Mac: open the program. Hold Control, click its icon in the bar at the bottom, and choose **Options** › **Keep in Dock**."
  - "Chromebook: press the key on the left, above Shift, and type the program's name. Right-click its icon and choose **Pin to shelf**."
  - The icon stays in the bar after the program closes. Click it, and the program opens.
steps:
  - title: Where is a program quickest to find?
    kind: read
    text: You use a program every day. How do you open it again quickest once it's closed?
    compare:
      - text: Pin its icon to the bar at the bottom
        why: Yes. The icon stays there after the program closes, and one click is enough.
        good: true
      - text: Search for it every time
        why: It works, but you type its name every time.
        good: false
      - text: Never close its window
        why: The windows pile up, and switching off the computer closes the program anyway.
        good: false
  - title: Pin the calculator
    kind: do
    only: [windows]
    away: true
    text: Press the Windows key, type calculator and press Enter. In the bar at the bottom, right-click the calculator's icon (1). Choose **Pin to taskbar** (2).
    image:
      src: media/shared/window/pin-windows.svg
      alt: 'A screen with the calculator open, and a menu. 1, the calculator''s icon in the bar at the bottom is outlined. 2, the middle line of the menu, with a pin sign, is outlined.'
      marked: [Pin to taskbar]
    tip: On a touchpad, a right-click is a press with two fingers. The menu says **Unpin from taskbar**? The program is pinned already.
  - title: Pin the calculator
    kind: do
    only: [mac]
    away: true
    text: Hold Command and press Space, type calculator and press Enter. Hold Control and click the calculator's icon in the bar at the bottom (1). Choose **Options** (2) › **Keep in Dock** (3).
    image:
      src: media/shared/window/pin-mac.svg
      alt: 'A screen with the calculator and two menus. 1, the calculator''s icon in the bar is outlined. 2, the menu''s second line, with an arrow, is outlined. 3, the first line of the menu beside it is outlined.'
      marked: [Options, Keep in Dock]
    tip: '**Keep in Dock** has a tick already? The program is pinned already.'
  - title: Pin the calculator
    kind: do
    only: [chromebook]
    away: true
    text: Press the key on the left, above Shift, and type calculator. Right-click the calculator's icon (1) and choose **Pin to shelf** (2).
    image:
      src: media/shared/window/pin-chromebook.svg
      alt: 'A screen with a search box, and a menu. 1, the first line of the search results, with the calculator''s icon, is outlined. 2, the second line of the menu, with a pin sign, is outlined.'
      marked: [Pin to shelf]
    tip: On a touchpad, a right-click is a press with two fingers. No such choice? Delete what you typed and right-click the calculator among all the apps.
  - title: Check it
    kind: do
    only: [windows, chromebook]
    away: true
    text: If the calculator is open, close it with the cross at the top right. Is its icon still in the bar at the bottom (1)? Click it, and the calculator opens.
    image:
      src: media/shared/window/pin-check.svg
      alt: 'A screen with no windows. 1, the calculator''s icon in the bar at the bottom is outlined.'
    tip: Don't need it any more? Right-click the icon and choose **Unpin from taskbar** (on a Chromebook, **Unpin**).
  - title: Check it
    kind: do
    only: [mac]
    away: true
    text: Hold Command and press Q, and the calculator closes. Is its icon still in the bar at the bottom (1)? Click it, and the calculator opens.
    image:
      src: media/shared/window/pin-check-mac.svg
      alt: 'A screen with no windows. 1, the calculator''s icon in the bar at the bottom is outlined.'
    tip: The red dot closes only the window, and the program keeps running. Don't need it any more? Drag the icon up out of the bar until **Remove** shows, then let go.
---
Program open, but its window gone? [Get it back](lesson:180-hide-window).
