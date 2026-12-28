---
# Computer lesson: the bar with the apps at the bottom is gone (the Windows taskbar, the Mac Dock, the Chromebook
#   shelf); show it and turn off auto-hide. Not learner text.
# Why: with auto-hide on, the bar shows only when the pointer reaches the very bottom of the screen. It looks as if
#   the Start button and every app vanished. Neighbours: 183 (pin a program), 53 (the same tip).
# Facts (read 2026-12-28):
# - Microsoft Support "Customize the taskbar in Windows" (https://support.microsoft.com/help/12385): right-click the
#   taskbar > "Taskbar settings"; section "Taskbar behaviors"; checkbox "Automatically hide the taskbar"; to see a
#   hidden taskbar, move the pointer to the bottom of the screen or touch it.
# - Apple Mac User Guide mchlp1119: "System Settings" > "Desktop & Dock" > "Automatically hide and show the Dock"; the
#   pointer at the screen edge shows a hidden Dock. Mac keyboard shortcuts (https://support.apple.com/102650):
#   "Option-Command-D: Show or hide the Dock".
# - Chromebook Help 3113576: right-click the shelf > "Always show shelf" (the opposite is "Autohide shelf");
#   "Shelf position" > "Left", "Bottom", "Right".
# Pictures: wordless drawings (media/shared/taskbar/).
id: 426-taskbar-gone
status: published
unverified: "the order of the Chromebook menu lines wasn't checked on a real screen; the screens are drawn from the help pages"
translatedFrom: {lang: lt, source: "041b0923077d", practice: "1797941f1309"}
order: 695
group: device
reviewed: 2026-12-28
title: The bar with your apps is gone? Bring it back
summary: The bar with the app icons at the bottom of the screen is gone? It's still there, only hiding. Move the pointer to the bottom of the screen to see it, and set it to stay visible in Settings.
minutes: 3
recipe: how-to
level: everyday
teaches: [taskbar-back]
uses: [mouse-touchpad]
skills: {taskbar-back: Bring back the bar at the bottom of the screen}
platforms: [windows, mac, chromebook]
short:
  - The bar isn't gone, only hiding. Move the pointer to the very bottom of the screen, and it shows up.
  - On Windows, right-click the bar and choose “Taskbar settings”. Then untick “Automatically hide the taskbar”.
  - On a Mac, hold Option and Command, then press D.
  - On a Chromebook, right-click the bar and choose “Always show shelf”.
steps:
  - title: What it looks like
    kind: read
    text: The bar with the app icons is gone from the bottom of the screen. It isn't gone. Auto-hide came on. Now the bar shows only when the pointer reaches the very bottom of the screen. It hides again when the pointer moves up.
    image:
      src: media/shared/taskbar/gone.svg
      alt: 'A laptop with a window open. There is no bar at the bottom of the screen, only the background picture.'
  - title: Open the bar's settings
    kind: do
    away: true
    only: [windows]
    text: Move the pointer to the very bottom of the screen, and the bar shows up (1). Right-click it and choose **Taskbar settings** (2).
    image:
      src: media/shared/taskbar/windows-menu.svg
      alt: 'A laptop. 1: the bar that showed up at the bottom of the screen is ringed. 2: in the menu above it, the second line with a gear sign is ringed.'
      marked: [Taskbar settings]
    tip: No mouse? Click the touchpad with two fingers.
  - title: Keep the bar visible
    kind: do
    away: true
    only: [windows]
    text: Click **Taskbar behaviors** (1) and untick **Automatically hide the taskbar** (2). The bar stays visible from now on.
    image:
      src: media/shared/taskbar/windows-settings.svg
      alt: 'A Settings window. 1: on the right, an open section is ringed. 2: below it, the first line with a ticked box is ringed.'
      marked: [Taskbar behaviors, Automatically hide the taskbar]
  - title: Bring the bar back with keys
    kind: do
    away: true
    only: [mac]
    text: Hold down Option (1) and Command (2), then press D (3). The bar stays visible from now on. Option has the sign ⌥, and Command has the sign ⌘.
    image:
      src: media/shared/taskbar/mac-keys.svg
      alt: 'A keyboard. 1: in the bottom row, the key with the sign ⌥ is ringed. 2: next to it, the key with the sign ⌘ is ringed. 3: two rows up, the key D is ringed.'
    tip: The same keys hide the bar again. You can also use the menu. Open “System Settings” › “Desktop & Dock” and turn off “Automatically hide and show the Dock”.
  - title: Bring the shelf back
    kind: do
    away: true
    only: [chromebook]
    text: On a Chromebook, this bar is called the shelf. Move the pointer to the very bottom of the screen, and the shelf shows up (1). Right-click it and choose **Always show shelf** (2).
    image:
      src: media/shared/taskbar/chromebook-menu.svg
      alt: 'A laptop. 1: the dark bar with round icons that showed up at the bottom of the screen is ringed. 2: in the menu above it, the first line is ringed.'
      marked: [Always show shelf]
    tip: The shelf moved to the side of the screen? Right-click it and choose “Shelf position” › “Bottom”.
---
Want your own apps waiting in the bar? [Pin them there](lesson:183-pin-program).
