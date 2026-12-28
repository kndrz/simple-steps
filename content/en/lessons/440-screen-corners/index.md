---
# Computer lesson: a click in a corner of the screen hides every window (the Windows show-desktop corner), or moving
#   the pointer to a corner opens a note or something else (Mac Hot Corners). Bring the windows back and turn the
#   corner off. Not learner text.
# Why: a corner is easy to touch by mistake, and it looks as if the work vanished or something opens by itself.
#   Neighbours: 426 (the bar at the bottom is gone), 106 (two windows side by side).
# Facts (read 2026-12-28):
# - Microsoft Support "Customize the taskbar in Windows" (https://support.microsoft.com/help/12385): section "Taskbar
#   behaviors"; checkbox "Select the far corner of the taskbar to show the desktop"; this small area minimizes all
#   open windows, and selecting it again restores them. Keyboard shortcuts list: Windows logo key + D shows and hides
#   the desktop.
# - Apple Mac User Guide mchlp3000: "System Settings" > "Desktop & Dock" > "Hot Corners"; each corner's pop-up menu
#   holds an action; "Done". The bottom-right corner opens a Quick Note from the start. Apple doesn't say how to turn
#   a corner off; MacRumors (turn off quick notes) and others: choose the dash "-" in the menu.
# Pictures: wordless drawings (media/shared/corners/).
id: 440-screen-corners
status: published
unverified: "the Mac dash in a corner's menu isn't from Apple's help; the screens are drawn from the help pages"
translatedFrom: {lang: lt, source: "aa5a7ca196d3", practice: "17a42345ad99"}
order: 709
group: device
reviewed: 2026-12-28
title: A click in the corner hid your windows? Bring them back
summary: You clicked in a corner of the screen and every window vanished? Or something opens when the pointer reaches a corner? That's a corner action. One click brings the windows back, and you can turn the corner off.
minutes: 3
recipe: how-to
level: everyday
teaches: [screen-corners]
uses: [mouse-touchpad]
skills: {screen-corners: Sort out the screen corner actions}
platforms: [windows, mac]
short:
  - The windows aren't gone, only hidden. On Windows, click the same corner again, and they come back.
  - So it doesn't happen again, open “Taskbar behaviors” in the taskbar settings and untick the last line.
  - On a Mac, open “System Settings” › “Desktop & Dock” › “Hot Corners”. In the menu of the corner you don't want, choose the dash “–”.
steps:
  - title: What it looks like
    kind: read
    text: On Windows, a click in the very bottom-right corner of the screen hides every window and leaves an empty desktop. On a Mac, moving the pointer to a corner can open a note or something else. These are corner actions. They delete nothing.
    image:
      src: media/shared/corners/seen.svg
      alt: 'Two laptops. Left: an empty desktop, the pointer at the very right end of the bar. Right: a yellow note in the bottom-right corner, with the pointer there too.'
  - title: Bring the windows back
    kind: do
    away: true
    only: [windows]
    text: Click the very right end of the taskbar, past the clock (1). All the windows come back where they were.
    image:
      src: media/shared/corners/windows-corner.svg
      alt: 'A laptop with an empty desktop. 1: the very right end of the bar at the bottom is ringed, with the pointer there.'
    tip: The Windows key and D do the same. Press them once to hide the windows, and again to bring them back.
  - title: Turn the corner off
    kind: do
    away: true
    only: [windows]
    text: In the taskbar settings, open **Taskbar behaviors** (1). Untick the last line, **Select the far corner of the taskbar to show the desktop** (2).
    image:
      src: media/shared/corners/windows-settings.svg
      alt: 'A Settings window. 1: on the right, an open section is ringed. 2: at its bottom, the last line with a ticked box is ringed.'
      marked: [Taskbar behaviors, Select the far corner of the taskbar to show the desktop]
    tip: To open the taskbar settings, right-click the taskbar and choose “Taskbar settings”.
  - title: Open the corner settings
    kind: do
    away: true
    only: [mac]
    text: Open “System Settings” › “Desktop & Dock”. At the bottom of the page, click **Hot Corners** (1).
    image:
      src: media/shared/corners/mac-dock.svg
      alt: 'A settings window. 1: on the right, below the list of switches, a button is ringed.'
      marked: [Hot Corners]
  - title: Turn the corner off
    kind: do
    away: true
    only: [mac]
    text: You'll see four menus, one for each corner of the screen. In the menu of the corner where something opens, choose the dash “–” (1). Then click **Done** (2).
    image:
      src: media/shared/corners/mac-corners.svg
      alt: 'A window with a small screen picture in the middle and four menus around it. 1: the bottom-right menu with a dash is ringed. 2: the blue button at the bottom right is ringed.'
      marked: [Done]
    tip: On a new Mac, the bottom-right corner opens a note from the start. Want to keep the corner? Choose another action in its menu.
---
The bar with your apps at the bottom is gone? [Here's how to bring it back](lesson:426-taskbar-gone).
