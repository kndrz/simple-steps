---
# Phone lesson: brightness is all the way up, but the screen stays dark; an extra dimming is on (Extra dim on
#   Android, Reduce White Point on an iPhone); turn it off. Not learner text.
# Why: the extra dimming darkens the screen more than the brightness slider can; turned on by accident, it makes the
#   screen look broken, and the slider no longer helps. Neighbour: 236 (the brightness slider).
# Facts (read 2026-12-28):
# - Android Accessibility Help 11183305 ("Change text & display settings"): Pixel 9 and earlier, Settings >
#   Accessibility > turn Extra dim on or off; on Pixel 10 and later, Extra dim is part of the brightness slider in
#   Quick Settings (no separate switch).
# - Apple iPhone User Guide iph3e2e1fb0: Settings > Accessibility > Display & Text Size; "Turn on Reduce White Point
#   to reduce the intensity of bright colors."
# Pictures: wordless drawings (media/shared/extradim/).
id: 429-screen-dim
status: published
unverified: "the Samsung name of this feature wasn't checked; the screens are drawn from the help pages"
translatedFrom: {lang: lt, source: "c6b7aa85ca84", practice: "813b8320433a"}
order: 698
group: device
reviewed: 2026-12-28
title: The screen is dark even at full brightness? Turn off the dimming
summary: Brightness is set all the way up, but the screen still looks dark? An extra dimming is most likely on. One switch in Settings brings back the usual brightness.
minutes: 2
recipe: how-to
level: everyday
teaches: [extra-dim-off]
uses: [screen-brightness]
skills: {extra-dim-off: Turn off the extra screen dimming}
platforms: [android, iphone]
short:
  - Brightness is all the way up, but the screen is still dark? An extra dimming is on.
  - On Android, open “Settings” › “Accessibility” and turn off the “Extra dim” switch.
  - On an iPhone, open “Settings” › “Accessibility” › “Display & Text Size” and turn off the “Reduce White Point” switch.
steps:
  - title: What it looks like
    kind: read
    text: The brightness slider is all the way up, but the screen is still dark. It's like looking through sunglasses. That happens when an extra dimming is on. It darkens the screen more than the slider can, and it easily comes on by accident.
    image:
      src: media/shared/extradim/dark.svg
      alt: 'Two phones with an arrow between them. On both, the brightness slider is all the way up. The left screen is bright, the right one much darker.'
  - title: Turn off the dimming
    kind: do
    away: true
    only: [android]
    text: Open “Settings” and press **Accessibility** (1). Turn off the **Extra dim** switch (2). The screen gets brighter at once.
    image:
      src: media/shared/extradim/android.svg
      alt: 'Two phones. 1: in the Settings list, a line with a person sign is ringed. 2: on the next screen, a line with a switch that is on is ringed.'
      marked: [Accessibility, Extra dim]
    tip: Can't find it? Press the search box at the top of Settings and type “Extra dim”.
  - title: Turn off the dimming
    kind: do
    away: true
    only: [iphone]
    text: Open “Settings” › “Accessibility” and press **Display & Text Size** (1). Scroll down and turn off the **Reduce White Point** switch (2). The screen gets brighter at once.
    image:
      src: media/shared/extradim/iphone.svg
      alt: 'Two phones. 1: in the list, the third line with a letters sign is ringed. 2: on the next screen, a line with a switch that is on is ringed.'
      marked: [Display & Text Size, Reduce White Point]
---
Is the screen simply too dark or too bright? [Change the brightness with the slider](lesson:236-screen-brightness).
