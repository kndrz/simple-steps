---
# Phone lesson: the screen suddenly grey or like a negative – switch off colour inversion and colour correction
#   (Android), invert and colour filters (iPhone). Not learner text.
# Why: colour settings get switched on by accident (a search, a shortcut, the side button), and the phone seems
#   broken. One switch brings the colours back.
# Facts (read 2026-12-28):
# - Android accessibility help 6151800: Accessibility > Colour and motion > Colour inversion > Use colour inversion.
# - The same help, 6006972: Colour correction > Use colour correction; one of its modes is Greyscale.
# - Pixel help 7169926: Bedtime mode can turn the screen grey (Greyscale).
# - Samsung help: Accessibility > Vision enhancements – Colour inversion, Colour correction, Colour filter; sleep mode
#   can also turn the screen grey.
# - Apple iPhone User Guide iph3e2e1fb0 (iOS 27): Settings > Accessibility > Display & Text Size – Smart Invert,
#   Classic Invert, Colour Filters.
# Pictures: wordless drawings (media/shared/colours/).
id: 395-screen-colours
status: published
unverified: "lines on Samsung and other phones may have other names; the settings screens are drawn from the help pages"
translatedFrom: {lang: lt, source: "562674f7ddfc", practice: "f66185b1a554"}
order: 664
group: device
reviewed: 2026-12-28
title: Screen grey or like a negative? Get the colours back
summary: A grey screen, or one that looks like a negative, almost always comes from one setting. You'll find it and switch it off.
minutes: 3
recipe: how-to
level: everyday
teaches: [screen-colours]
uses: [settings-search]
skills: {screen-colours: Get the usual screen colours back}
platforms: [android, iphone]
short:
  - Your phone isn't broken – a colour setting is on. You can switch it off.
  - On Android, go to “Settings” › “Accessibility” › “Colour and motion”. Switch off colour inversion and colour correction.
  - On an iPhone, go to “Settings” › “Accessibility” › “Display & Text Size”. Switch off invert and colour filters.
  - Screen grey only in the evening? That's bedtime mode – find it with the settings search.
steps:
  - title: What it looks like
    kind: read
    text: The screen can suddenly turn grey or look like a negative – white turns black, and faces turn strange colours. These settings are for people who see better that way. If you don't need them, switch them off.
    image:
      src: media/shared/colours/grey-negative.svg
      alt: 'Two phones. On the left, the home screen in shades of grey. On the right, the same screen with inverted colours: a brown background and app signs in unusual colours.'
  - title: Inverted colours
    kind: do
    away: true
    only: [android]
    text: Open “Settings”, press **Accessibility** (1), then “Colour and motion” › “Colour inversion”. Switch off **Use colour inversion** (2).
    image:
      src: media/shared/colours/invert-android.svg
      alt: 'Two phones. 1 – in the settings list, a line with a person sign, circled. 2 – on the next screen, the top line with a switch that is on, circled.'
      marked: [Accessibility, Use colour inversion]
    tip: Can't find it? Type “inversion” in the settings search.
  - title: Grey screen
    kind: do
    away: true
    only: [android]
    text: In the same place (“Colour and motion”), press “Colour correction” and switch off **Use colour correction** (1).
    image:
      src: media/shared/colours/correction-android.svg
      alt: 'A phone. 1: the top line with a switch that is on is circled; below it, four lines to choose from, with circles.'
      marked: [Use colour correction]
    tip: Screen grey only in the evening? That's bedtime mode. Type “bedtime mode” in the settings search and switch off “Greyscale”.
  - title: Inverted colours
    kind: do
    away: true
    only: [iphone]
    text: Open “Settings” › “Accessibility” and press **Display & Text Size** (1). Switch off **Smart Invert** and **Classic Invert** (2).
    image:
      src: media/shared/colours/invert-iphone.svg
      alt: 'Two iPhone screens. 1 – in the list, a line with two letters A in a blue square, circled. 2 – on the next screen, two lines with switches that are on, circled.'
      marked: [Display & Text Size, Smart Invert, Classic Invert]
  - title: Grey screen
    kind: do
    away: true
    only: [iphone]
    text: In the same list, press “Colour Filters” and turn off the switch at the top (1).
    image:
      src: media/shared/colours/filters-iphone.svg
      alt: 'An iPhone screen. 1: the top line with a switch that is on is circled; below it, four lines.'
    tip: Colours changed after you pressed the side button three times? Press it three times again.
---
Colours back, but the screen is too dark? Maybe [dark mode](lesson:205-dark-mode) is on, or it needs [more brightness](lesson:236-screen-brightness).
