---
# Computer lesson: hide a window (minimise it) and get it back, and move from window to window. Not learner text.
# Why: beginners click the line by mistake and think the window, or this lesson, is gone. The computer twin of lesson 98
# (go back to another open app); lessons 106 (two windows side by side), 103 (bring back a tab) and 169 (the mouse) are
# next door.
# Sources (read 2026-12-26):
# - Windows: "The Alt + Tab keyboard shortcut allows you to quickly switch between open applications" (Microsoft,
#   "How to multitask in Windows", https://support.microsoft.com/windows/b4fa0333-98f8-ef43-e25c-06d4fb1d6960); the
#   taskbar "is usually located at the bottom of the screen"
#   (https://support.microsoft.com/topic/2b024363-851c-4d23-bb0d-800b58d194b2). At a window's top right: minimise,
#   maximise, close.
# - Mac: the yellow button at the top left minimises (Command-M); closing a window "doesn't quit the app";
#   Command-Tab switches apps (Apple, "Move and arrange app windows on Mac",
#   https://support.apple.com/guide/mac-help/mchlp2469/mac). A minimised window goes to an area at the right of the
#   Dock, or into the app's icon when "Minimize windows into application icon" is on
#   (https://support.apple.com/guide/mac-help/mchlp1119/mac). Command-Tab does not move between windows of one app, so
#   the second window is Finder, not a new browser window.
# - Chromebook: "Minimize window: At the top right, select Minimize"; "Press and hold Alt, then tap Tab until you get to
#   the window you want to open" (Google, "Multitask with windows & tabs", https://support.google.com/chromebook/answer/177891).
# - Ctrl and N open a new window in Chrome, Edge and Firefox.
# - The Mac dots are never told apart by colour alone: the lesson says where each one is (left, middle, right).
# Pictures: drawings without words (media/shared/window/): a screen with a window, its line key and the browser's
# icon in the bar at the bottom; the same on a Mac with the three dots and the Dock with the small window picture before
# the bin; a keyboard with Alt and Tab and a screen with the window switcher; a Mac keyboard with Command and Tab and the
# Dock with the smiling face; both kinds of window keys (for the check).
id: 180-hide-window
status: published
translatedFrom: {lang: lt, source: "033de09ed767", practice: "5a2649eb835b"}
order: 420
group: device
reviewed: 2026-12-26
title: Hide a window and get it back
summary: A window vanished? Most likely it's only hidden at the bottom. Learn to get it back and to move from one window to another.
minutes: 3
recipe: how-to
level: start
teaches: [hide-window]
skills: {hide-window: Hide a window and get it back}
platforms: [windows, mac, chromebook]
short:
  - "Windows and Chromebook: the line at a window's top right hides it, and the cross closes it. To switch windows, hold Alt and press Tab."
  - "Mac: the yellow dot at a window's top left hides it, and the red one closes it. To switch apps, hold Command and press Tab."
  - A hidden window waits in the bar at the bottom. Click its icon and it comes back.
steps:
  - title: Hide or close?
    kind: read
    text: A window is in the way now, but you'll need it again soon. What do you do with it?
    compare:
      - text: Hide it, and it waits in the bar at the bottom
        why: Right. A hidden window stays open; you just don't see it.
        good: true
      - text: Close it and open it again later
        why: You can, but what you were typing or reading may be lost.
        good: false
      - text: Make it fill the screen
        why: Then it covers even more.
        good: false
  - title: Hide this window and get it back
    kind: do
    only: [windows, chromebook]
    away: none
    text: At the top right of the window, click the line (1); the window with this lesson hides. Then, in the bar at the bottom, click the browser's icon (2), and the lesson comes back.
    image:
      src: media/shared/window/window-hide.svg
      alt: 'A screen with a window and a bar at the bottom. 1, the line at the top right of the window is outlined. 2, the first icon in the bar, a globe, is outlined, with an arrow down to it.'
    tip: No keys at the top? The browser fills the screen; press F11 (on a Chromebook, the full-screen key in the top row). F11 does nothing? Hold Fn and press F11.
  - title: Hide this window and get it back
    kind: do
    only: [mac]
    away: none
    text: At the top left of the window, click the middle, yellow dot (1). The window with this lesson drops into the bar at the bottom. There, on the right, click its small picture (2), and the lesson comes back.
    image:
      src: media/shared/window/window-hide-mac.svg
      alt: 'A screen with a window and a bar at the bottom. 1, the middle, yellow dot at the window''s top left is outlined. 2, at the right of the bar, before the bin, the window''s small picture is outlined.'
    tip: No small picture? Click the browser's icon in that bar. The yellow dot is grey? The window fills the screen; click the green one first.
  - title: Move from window to window
    kind: do
    only: [windows, chromebook]
    away: true
    text: Hold Ctrl and press N; a new, empty window opens. Hold Alt (1) and press Tab (2), and you're back in the lesson. Go back to the empty window the same way, and close it with its cross.
    image:
      src: media/shared/window/window-switch.svg
      alt: 'A keyboard and a screen. 1, the Alt key at the bottom is outlined. 2, the left key of the second row, with an arrow, is outlined. On the screen, a dark strip with two windows, the first one outlined.'
    tip: More windows? Hold Alt and keep pressing Tab until the one you want is outlined, then let go.
  - title: Move from window to window
    kind: do
    only: [mac]
    away: true
    text: Click the smiling face, Finder, at the far left of the bottom bar (1); a folder window opens. Hold Command (2) and press Tab (3) to get back to the lesson. Close the folder window later with its red dot.
    image:
      src: media/shared/window/window-switch-mac.svg
      alt: 'A keyboard and a screen. 1, the first icon in the screen''s bar, a smiling face, outlined. 2, a key with a looped sign in the bottom row, outlined. 3, a key with an arrow in the second row, outlined.'
    tip: More apps? Hold Command and keep pressing Tab until the one you want is picked, then let go.
---
Still can't find a window? Hold Alt and keep pressing Tab until you see it (on a Mac, Command and Tab). Closed a browser tab by mistake? [Bring it back](lesson:103-reopen-tab).
