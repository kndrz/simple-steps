---
# Browser lesson: sound plays in one of Chrome's tabs: find it by the speaker sign and mute the site from the tab's
#   menu. Not learner text.
# Why: many tabs are open, an ad or a video plays in one of them, and people turn down the whole computer.
#   Neighbours: 182 (tabs), 137 (the computer's sound), 394 (reload a page).
# Facts (read 2026-12-28):
# - Chromium's strings (chrome/app/generated_resources.grd, main branch), messages IDS_TAB_CXMENU_SOUND_MUTE_SITE and
#   IDS_TAB_CXMENU_SOUND_UNMUTE_SITE: "Mute site" and "Unmute site" for one tab ("Mute Site" on a Mac).
# - A tab that plays sound shows a speaker sign. A muted site stays quiet in all its tabs and stays muted until it
#   is unmuted (the site's sound setting).
# Pictures: wordless drawings (media/shared/mutesite/).
id: 490-mute-site
status: published
translatedFrom: {lang: lt, source: "3f709a65d4ba", practice: "8398efad8a66"}
order: 759
group: internet
reviewed: 2026-12-28
title: Sound is playing, but you can't find where? Mute that site
summary: Lots of tabs open, and an ad plays in one of them? Find the speaker sign and mute just that site.
minutes: 3
recipe: how-to
level: everyday
teaches: [mute-site]
uses: [browser-tabs]
skills: {mute-site: Mute one site in the browser}
platforms: [windows, mac, chromebook]
short:
  - A tab that plays sound shows a speaker sign.
  - Right-click that tab and choose “Mute site”.
  - Need the sound again? In the same menu, choose “Unmute site”.
steps:
  - title: Where it plays
    kind: read
    text: When a video or an ad plays in a tab, a speaker sign shows on that tab (1). That's how you find where the sound comes from.
    image:
      src: media/shared/mutesite/sound.svg
      alt: 'A browser on a computer with four tabs. 1: the speaker sign on the third tab is ringed.'
  - title: Mute the site
    kind: do
    away: browser
    text: Try it with this lesson's tab. Right-click it (1). In the menu, click **Mute site** (2).
    image:
      src: media/shared/mutesite/menu.svg
      alt: 'A browser on a computer with a tab menu. 1: the tab with a speaker sign is ringed. 2: a line in the middle of the menu is ringed.'
      marked: [Mute site]
    tip: Using a touchpad? Instead of the right button, press the touchpad with two fingers at once.
  - title: Turn the sound back on
    kind: do
    away: browser
    text: Right-click that tab again (1). In the menu, click **Unmute site** (2).
    image:
      src: media/shared/mutesite/unmute.svg
      alt: 'A browser on a computer with a tab menu. 1: the tab with a crossed-out speaker is ringed. 2: a line in the middle of the menu is ringed.'
      marked: [Unmute site]
    tip: A muted site stays quiet in all its tabs, and next time too, until you unmute it.
---
Can't hear anything, even where the sound is on? Check [the computer's sound](lesson:137-computer-sound). How to open, switch and close tabs: [the tabs lesson](lesson:182-browser-tabs).
