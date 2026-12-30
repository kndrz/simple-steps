---
# Device lesson: install a program on a computer from a safe place, the computer's app store. Not learner text.
# Why this lesson: the computer twin of lesson 34 (an app on a phone). The first lines of a search are often ads, and
#   an ad sometimes leads to a fake site with a fake program. The store is the easiest way, with no new account.
#   Next door: 34 (an app on a phone), 53 (a downloaded file), 176 (remove a program).
# Facts (read 2026-12-27):
# - Windows: Microsoft Store, "Get trusted apps and games from Microsoft Store on Windows"
#   (https://support.microsoft.com/help/4027119). The label of the main button on a program's page is not on Microsoft's
#   pages we read, so the text says "the blue button".
# - Mac: "Enter one or more words in the search field at the top-left corner of the App Store window"; "click the button
#   that shows the price of the app or Get" (https://support.apple.com/guide/app-store/fir9b2ea074e). That "Install"
#   follows "Get" is not on the page: unverified.
# - Chromebook: "Play Store" and "Install", as in lesson 34 (docs/ui-labels.md).
# - Ads in a search: Google marks a paid result "Sponsored" (docs/ui-labels.md). Criminals buy search ads that pose as a
#   real program and show above the real site; the advice is to scroll past the ads to the official site
#   (BleepingComputer, 2022-12-28,
#   https://www.bleepingcomputer.com/news/security/hackers-abuse-google-ads-to-spread-malware-in-legit-software/).
# - A caller "from the bank" who asks you to install a program: the same one-line rule as lesson 34.
# Pictures: wordless drawings shared by every language (media/shared/install-program/).
id: 237-install-program
status: published
order: 506
group: device
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "88e851b6cbbb", practice: "75f367983049"}
unverified: "Nobody has seen on a real screen the label of the Microsoft Store's blue button, or the Mac's Install button after Get"
title: Install a program on your computer safely
summary: Need a new program? The safest place to get it is your computer's app store, where you can see who made it.
minutes: 4
recipe: how-to
level: everyday
teaches: [install-program]
skills: {install-program: Install a program on a computer from its store}
platforms: [windows, mac, chromebook]
short:
  - Get programs from your computer's app store. On Windows it's Microsoft Store, on a Mac the App Store, on a Chromebook the Play Store.
  - Type the program's name in the search box.
  - Under the name, check that the real maker made the program, not someone with a similar name.
  - Click the install button and wait.
  - Lines in a search marked **Sponsored** are ads. Sometimes they lead to a fake site.
steps:
  - title: Where do you get it?
    kind: read
    text: |
      A friend recommended a program. You typed its name and the word “download” in a search.
    compare:
      - text: 'The first line, marked **Sponsored**'
        why: It's an ad. Sometimes it leads to a fake site that installs something else.
        good: false
      - text: A site with a similar name, full of download buttons
        why: A similar name doesn't mean it's the maker's site.
        good: false
      - text: The computer's app store
        why: Right. The store checks its programs, and you see the maker under the name.
        good: true
  - title: Open the store
    kind: do
    only: [windows]
    away: true
    text: At the bottom, click the store sign, a bag with coloured squares (1). In the search box at the top (2), type the program's name and press Enter.
    image:
      src: media/shared/install-program/store-windows.svg
      alt: 'A screen. 1: on the bar at the bottom, the bag sign is outlined. 2: at the top of the window that opens, the search box is outlined.'
    tip: No bag? Click the Windows sign, type “Store” and open Microsoft Store.
  - title: Check the maker and install
    kind: do
    only: [windows]
    away: true
    text: Click the program in the list. Under the name, check that the real maker made it (1), not someone with a similar name. Then click the blue button (2) and wait.
    image:
      src: media/shared/install-program/get-windows.svg
      alt: 'The store page of a program. 1: under the name, the name of the maker, in blue, is outlined. 2: a wide blue button is outlined.'
    tip: Nothing to install? Just look where the maker is written. You'll find an installed program later by clicking the Windows sign.
  - title: Open the store
    kind: do
    only: [mac]
    away: true
    text: At the bottom, click **App Store**, a blue sign with a white letter A (1). In the search box at the top left (2), type the program's name and press Enter.
    image:
      src: media/shared/install-program/store-mac.svg
      alt: 'A screen. 1: in the row of apps at the bottom, a blue sign with the letter A is outlined. 2: at the top left of the window that opens, the search box is outlined.'
      marked: [App Store]
    tip: The sign isn't at the bottom? At the top left, click the apple, then “App Store”.
  - title: Check the maker and install
    kind: do
    only: [mac]
    away: true
    text: Click the program in the list. Under the name, check that the real maker made it (1), not someone with a similar name. Click **Get** (2), then **Install**.
    image:
      src: media/shared/install-program/get-mac.svg
      alt: 'The store page of a program. 1: under the name, the name of the maker, in grey, is outlined. 2: a small round button is outlined.'
      marked: [Get]
      unmarked: {Install: later}
    tip: The computer asks for a password? Type your Apple Account password. Nothing to install? Just look where the maker is written.
  - title: Open the store
    kind: do
    only: [chromebook]
    away: true
    text: At the bottom, click **Play Store**, a coloured triangle (1). In the search box at the top (2), type the program's name and press Enter.
    image:
      src: media/shared/install-program/store-chromebook.svg
      alt: 'A screen. 1: on the bar at the bottom, a coloured triangle is outlined. 2: at the top of the window that opens, the search box is outlined.'
      marked: [Play Store]
    tip: No triangle at the bottom? Click the circle at the bottom left to open the list of all apps.
  - title: Check the maker and install
    kind: do
    only: [chromebook]
    away: true
    text: Click the program in the list. Under the name, check that the real maker made it (1), not someone with a similar name. Click **Install** (2) and wait.
    image:
      src: media/shared/install-program/get-chromebook.svg
      alt: 'The store page of a program. 1: under the name, the name of the maker, in green, is outlined. 2: a wide green button is outlined.'
      marked: [Install]
    tip: The store asks you to sign in? Use the same Google account you sign in to the computer with. Nothing to install? Just look at the maker.
---
The program isn't in the store? Download it only from the maker's own site. Type its address yourself, or scroll past the lines marked **Sponsored** in a search. [Find a downloaded file](lesson:53-find-download) shows where the file goes.

A caller you don't know tells you to install a program? Hang up. [A caller says to install a program? Hang up](lesson:197-remote-access-scam) explains why. To remove a program you no longer need, see [Remove a program you don't need from the computer](lesson:176-remove-program).
