---
# Browser lesson: a coloured update button appears next to Chrome's three dots; clicking it and then "Relaunch to
#   update" closes Chrome and opens it again with the same tabs. Not learner text.
# Why: Chrome downloads updates by itself but installs them only when it restarts; people fear losing their tabs and
#   leave the button for weeks while security fixes wait. Also: how it differs from fake windows on web pages that
#   urge you to "update your browser". Neighbours: 144 (computer updates and fake notices), 394 (reload a page),
#   103 (bring back a closed tab).
# Facts (read 2026-12-28):
# - Chromium's code (chrome/browser/ui/toolbar/app_menu_icon_controller.cc, main branch): in Google Chrome on Windows,
#   Mac and Linux, the button next to the menu shows one of three labels at random: IDS_APP_MENU_BUTTON_UPDATE_ALT1
#   "Finish update", _ALT2 "Relaunch to update", _ALT3 "New Chrome available"; a very old Chrome shows "Update".
# - chrome/browser/ui/toolbar/app_menu_model.cc: at the top of the menu, IDS_RELAUNCH_TO_UPDATE_ALT "Relaunch to
#   update", with "Your tabs will reopen" under it; chrome/browser/ui/browser_commands.cc (MaybeUpdateChrome): on
#   these systems that line restarts the browser at once.
# - The menu's "Help" › "About Google Chrome" (google_chrome_strings.grd) checks for updates; when done it says
#   "Chrome is up to date", and while an update waits it shows a "Relaunch" key.
# - Incognito windows don't reopen after the restart (the text of IDS_UPDATE_RECOMMENDED_ALT).
# Pictures: wordless drawings (media/shared/chromeupdate/).
id: 500-chrome-update
status: published
translatedFrom: {lang: lt, source: "55683e1eca2d", practice: "5f33ff4d58ed"}
order: 769
group: internet
reviewed: 2026-12-28
title: An update button next to Chrome's three dots? Click it, no worries
summary: Chrome downloads its updates by itself but installs them only when it restarts. The button next to the three dots does just that, and your tabs open again.
minutes: 3
recipe: how-to
level: everyday
teaches: [chrome-update]
skills: {chrome-update: Update the Chrome browser}
platforms: [windows, mac]
short:
  - A button appeared next to the three dots at the top right, such as “Finish update”? Chrome itself shows it.
  - Click it, then at the top of the menu, “Relaunch to update”.
  - Chrome closes and, a few seconds later, opens again with the same tabs.
  - A window on a web page urges you to update your browser and download something? That's a scam.
steps:
  - title: A button next to the three dots
    kind: read
    text: When Chrome has downloaded an update, a button appears next to the three dots (1). It says, for example, “Finish update” or “Relaunch to update”.
    image:
      src: media/shared/chromeupdate/seen.svg
      alt: 'A browser on a computer with a few tabs. 1: at the top right, next to the three dots, a coloured button with a label is ringed.'
  - title: Which one to trust?
    kind: read
    text: Two things offer an update. One is the button next to the three dots, the other a window on the page with a “Download” button. Which do you trust?
    compare:
      - text: The button next to the three dots
        why: That works. Chrome itself shows it, and there's nothing to download.
        good: true
      - text: The window on the page
        why: That's scammers posing as the browser. Chrome never asks you to download an update from a website.
        good: false
  - title: Restart it
    kind: do
    away: browser
    text: Click that button (1). At the top of the menu, click **Relaunch to update** (2). Chrome closes and opens again with the same tabs.
    image:
      src: media/shared/chromeupdate/menu.svg
      alt: 'A browser on a computer with the menu open. 1: the coloured button at the top right is ringed. 2: the first line at the top of the menu is ringed.'
      marked: [Relaunch to update]
    tip: Incognito windows don't open again, so finish what you're doing in them first.
  - title: Check it yourself
    kind: do
    away: browser
    text: No button, but you want to check? Click the three dots (1), then **Help** (2) and **About Google Chrome** (3). Chrome looks for updates by itself.
    image:
      src: media/shared/chromeupdate/about.svg
      alt: 'A browser on a computer with the menu and a side list open. 1: the three dots at the top right are ringed. 2: a line at the bottom of the menu is ringed. 3: the first line of the side list is ringed.'
      marked: [Help, About Google Chrome]
    tip: It says Chrome is up to date? All is well. You see a “Relaunch” button? Click it.
---
A window on a website urges you to update your browser or computer? The [computer updates lesson](lesson:144-update-computer) shows how to tell a real update.
