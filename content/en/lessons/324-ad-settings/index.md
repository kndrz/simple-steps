---
# Internet lesson: turn off personalised Google ads (My Ad Center). Not learner text.
# Translated from the Lithuanian lesson. Why: people think the phone listens, because ads follow what they looked at
# or searched for; turning off personalised ads in the Google account stops ads built on their activity.
# Facts (read 2026-12-27): Google's help (My Ad Center, 12155154 and 12155964): "My Ad Center" is at
# myadcenter.google.com; you can turn personalised ads on or off in Google services at any time; with them off,
# Google doesn't use the information saved in your account, and ads are based on general factors (the time of day,
# the topic of the page or video you're on). Nobody has seen the switch's words or the confirm key on a real screen.
# Next door: 257 (cookie windows), 156 (app permissions), 130 (browsing history).
# Pictures: wordless drawings (media/shared/adcenter/): the page with the switch; the confirm box and the switch off.
id: 324-ad-settings
status: published
order: 593
group: internet
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "fb10db9f1ab1", practice: "9646ff832bd7"}
unverified: "“My Ad Center” and “Personalised ads” come from Google's help; nobody has seen the switch or the “Turn off” key on a real screen"
title: Ads follow you around? Turn off personalised ads
summary: You looked at shoes, and for days you see shoe ads everywhere? You can turn off personalised ads in your Google account.
minutes: 2
recipe: how-to
level: everyday
teaches: [ad-settings]
skills: {ad-settings: Turn off personalised ads}
platforms: [android, iphone]
short:
  - Press **Open myadcenter.google.com** below and sign in to your Google account.
  - At the top, turn off the **Personalised ads** switch.
  - Confirm by pressing **Turn off**.
  - You'll still see ads, but they won't be chosen by what you searched for and watched.
open: {url: https://myadcenter.google.com/, label: myadcenter.google.com, name: Google}
steps:
  - title: Why ads follow you around
    kind: read
    text: Google chooses ads by what you searched for and watched. So after you look at shoes, shoe ads keep showing for days.
    compare:
      - text: Delete your browsing history every time
        why: It helps only partly. Google also chooses ads by your account.
        good: false
      - text: Turn off personalised ads in your account
        why: Good. You'll still see ads, but they won't be chosen by your searches.
        good: true
  - title: Open the ad settings
    kind: do
    open: {url: https://myadcenter.google.com/, label: myadcenter.google.com, name: Google}
    text: My Ad Center opens. Asked to sign in? Sign in to your Google account.
    there: At the top, turn off the **Personalised ads** switch (1).
    image:
      src: media/shared/adcenter/page.svg
      alt: 'A phone with a page open. 1: a blue switch, turned on, is marked at the top. Below it, cards with ads.'
      marked: [Personalised ads]
  - title: Confirm
    kind: do
    text: A box opens. Press **Turn off** (1). The switch turns grey.
    image:
      src: media/shared/adcenter/confirm.svg
      alt: 'Two phones. On the left, a box over the page; 1: a key at the bottom right is marked. On the right, the same page with the switch grey.'
      marked: [Turn off]
    tip: Changed your mind? You can turn the same switch back on at any time.
---
You won't see fewer ads. They'll be chosen by general things, such as the time of day or the page you're on. On a computer, the page is the same: myadcenter.google.com.

Which apps can use your microphone, camera or location? See [“Which apps hear, see and know where you are”](lesson:156-app-permissions).
