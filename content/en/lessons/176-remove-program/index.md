---
# Computer lesson: remove a program you don't need. Not learner text. Lesson 33 (room on a phone) and lesson 105
# (a deleted file) are next door.
# Why: trial programs and ones nobody opens take up room, and deleting the icon leaves the program where it was.
# Facts (every page read 2026-12-26):
# - Windows (https://support.microsoft.com/en-us/windows/uninstall-or-remove-apps-and-programs-in-windows-4b55f974-2cc6-2d2b-d092-5905080eaf98,
#   Windows 10 and 11, no date): Start > Settings > Apps > Installed apps; the app, More > Uninstall. The other way:
#   Start > All apps, right-click the app, Uninstall. Some apps can't be uninstalled from Settings, some are part of
#   Windows. "More" is three dots on the screen. The page names neither the second Uninstall (to confirm) nor a
#   program's own window on this way.
# - Mac (https://support.apple.com/en-us/102610, June 8, 2026): quit the app first; Applications in the sidebar of a
#   Finder window; select the app, then File > Move to Trash; it may ask for an administrator's name and password,
#   usually the ones you log in with; the room is free once the Trash is emptied; apps the Mac needs (Mail, Music)
#   can't be deleted; deleting an app doesn't cancel its subscription. An app with its own uninstaller: best removed
#   with it. Quit: Command-Q (https://support.apple.com/en-us/102650). The Trash: its icon in the Dock > Empty at the
#   upper right > Empty Trash; what is emptied is gone for good
#   (https://support.apple.com/guide/mac-help/delete-files-and-folders-on-mac-mchlp1093/mac).
# - Chromebook (https://support.google.com/chromebook/answer/2589434?hl=en): the Launcher in the corner, right-click the
#   app, "Uninstall or Remove from Chrome", then Uninstall.
# - The icon is not the program: in a Mac's Dock "Only the alias is removed; the actual item remains on your Mac"
#   (https://support.apple.com/guide/mac-help/open-apps-from-the-dock-mh35859/mac). For a shortcut on the Windows
#   desktop no Microsoft page that opens was found; it is commonly known.
# - Subscriptions: Google Play says the same as Apple (https://support.google.com/googleplay/answer/7018481).
# Translating: take the Windows and Chromebook words from the help pages in your language (the same addresses).
# Pictures: drawings without words, shared by every language (media/shared/programs/): the way to the list of programs
# and removing one on each computer, emptying a Mac's Trash; for question 1, an icon with an arrow and a bin.
id: 176-remove-program
status: published
translatedFrom: {lang: lt, source: "ee84fcdac1d8", practice: "03031072c8cf"}
order: 416
group: device
reviewed: 2026-12-26
title: Remove a program you don't need from the computer
summary: Is your computer full of programs you never open? Deleting the icon isn't enough. Here is how to remove the program itself.
minutes: 4
recipe: how-to
level: everyday
teaches: [remove-program]
skills: {remove-program: Remove a program from a computer}
platforms: [windows, mac, chromebook]
short:
  - Deleting the icon leaves the program there. You need to remove the program itself.
  - On a Windows computer, open **Settings**, **Apps**, **Installed apps**. Next to the program, click the three dots and **Uninstall**.
  - On a Mac, choose the program in the **Applications** folder and move it to the Trash (**Move to Trash**).
  - On a Chromebook, right-click the program in the list of programs and choose **Uninstall**.
  - Leave any program you don't recognise.
steps:
  - title: The icon is not the program
    kind: read
    text: Programs you don't need take up room on the computer. You can remove them yourself. Do you pay for one every month? Cancel the subscription separately.
    compare:
      - text: Delete the icon
        why: Only the picture you open the program with goes. The program itself stays.
        good: false
      - text: Install a “cleaner” program
        why: You don't need one. It takes up room itself.
        good: false
      - text: Remove the program
        why: That works. The computer can do it by itself, with nothing to install.
        good: true
  - title: Open Settings
    kind: do
    only: [windows]
    away: true
    text: At the bottom of the screen, click the Windows sign (1). In the window that opens, click the cogwheel, **Settings** (2).
    image:
      src: media/shared/programs/settings-windows.svg
      alt: 'A computer screen. 1: at the bottom, a sign made of four blue squares, outlined. 2: in the window that opened, a cogwheel, outlined.'
      marked: [Settings]
    tip: No cogwheel? In the same window, type “Settings” and press Enter.
  - title: Open the list of programs
    kind: do
    only: [windows]
    away: true
    text: On the left of the window, click **Apps** (1), then **Installed apps** on the right (2). The list of all your programs opens.
    image:
      src: media/shared/programs/list-windows.svg
      alt: 'The settings window. 1: on the left, the line with four small squares, outlined. 2: on the right, the top line with a list sign, outlined.'
      marked: [Apps, Installed apps]
    tip: No “Installed apps” line? Click the Windows sign and find the program in the list. Right-click it and choose **Uninstall**. A list opened? Click the program, then **Uninstall** and **Uninstall** again.
  - title: Remove the program
    kind: do
    only: [windows]
    sensitive: true
    away: true
    text: Find a program you don't need, and leave any you don't recognise. On its line, click the three dots (1), **Uninstall** (2) and **Uninstall** again (3). Asked whether to allow changes? Click **Yes**. If the program's own window opens, follow what it says.
    image:
      src: media/shared/programs/remove-windows.svg
      alt: 'The list of programs. 1: three dots at the end of one line, outlined. 2: the line in the menu that opened, outlined. 3: the blue button in a small window, outlined.'
      marked: [Uninstall]
      unmarked: {Yes: later}
    tip: Asked for a password or PIN? Type the one you sign in to the computer with. It can't be uninstalled? It may be part of Windows, so leave it.
  - title: Open the programs folder
    kind: do
    only: [mac]
    away: true
    text: Is the program you don't need open? Quit it first. In the Dock, click the two-coloured face (1). On the left of the window that opens, click **Applications** (2).
    image:
      src: media/shared/programs/list-mac.svg
      alt: 'A computer screen. 1: the two-coloured face at the left of the Dock, outlined. 2: on the left of the window that opened, the line with four small squares, outlined.'
      marked: [Applications]
    tip: To quit a program fully, click its window, then hold down Cmd and press Q.
  - title: Move the program to the Trash
    kind: do
    only: [mac]
    away: true
    sensitive: true
    text: Click the program you don't need (1). Leave any you don't recognise. At the top of the screen, click **File** (2), then **Move to Trash** (3). If it asks for a password, type your Mac's.
    image:
      src: media/shared/programs/remove-mac.svg
      alt: 'The programs folder. 1: one program, outlined. 2: the second menu word at the top of the screen, outlined. 3: in the menu that opened, the line with a bin sign, outlined.'
      marked: [File, Move to Trash]
    tip: Is there another one beside it with the word “Uninstall”? Double-click that one, and it removes everything itself.
  - title: Empty the Trash
    kind: do
    only: [mac]
    away: true
    text: Only now does the room become free. At the end of the Dock, click the Trash (1). Is there anything in it you need? Once emptied, it can't come back. Click **Empty** (2), then **Empty Trash** (3).
    image:
      src: media/shared/programs/empty-mac.svg
      alt: 'The Trash window. 1: the bin at the end of the Dock, outlined. 2: a button at the top right of the window, outlined. 3: the red button in a small window, outlined.'
      marked: [Empty, Empty Trash]
    tip: Is there something you need? Put it back first, as lesson 105 shows.
  - title: Open the list of programs
    kind: do
    only: [chromebook]
    away: true
    text: At the bottom left, click the circle (1). The list of all your programs opens. Find a program you don't need.
    image:
      src: media/shared/programs/list-chromebook.svg
      alt: 'A computer screen. 1: the circle at the bottom left, outlined. Above it, the open list of programs.'
    tip: Too many programs? Type the name in the search box at the top of the list.
  - title: Remove the program
    kind: do
    only: [chromebook]
    away: true
    text: Right-click the program you don't need (1). Leave any you don't recognise. Choose **Uninstall** (2) or **Remove from Chrome**, then **Uninstall** again (3). The program disappears from the list.
    image:
      src: media/shared/programs/remove-chromebook.svg
      alt: 'The list of programs. 1: one program, outlined. 2: the line in the menu that opened, outlined. 3: the blue button in a small window, outlined.'
      marked: [Uninstall, Remove from Chrome]
    tip: No mouse? Click the touchpad with two fingers.
---
Not sure what a program is for? Leave it, and first ask someone who knows computers.
