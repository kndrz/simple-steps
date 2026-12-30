---
# Device lesson: find out which song is playing. Not learner text.
# Why this lesson: a song on the radio, in a shop or at a party; nobody knows its name, and the phone tells you in a few
#   seconds, free. A happy quick win.
# Facts (read 2026-12-27):
# - Android (Google help, https://support.google.com/websearch/answer/7554088): in the search bar, tap the microphone,
#   then Search a song; play, hum, whistle or sing the tune. The search bar is in the Google app and on many phones'
#   Home screen.
# - iPhone: Shazam is Apple's own app (https://support.apple.com/118570; the same page shows Control Center's Recognize
#   Music button, which must be added first). Siri doesn't speak every language, so the lesson teaches the app. Get,
#   as in lesson 34. Nobody has seen Shazam's screen in every language, so the step shows the big button.
# Pictures: wordless drawings shared by every language (media/shared/song/).
id: 251-song-search
status: published
order: 520
group: life
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "22bc1041bcfc", practice: "be69e4a50ee0"}
unverified: "Shazam's screen is drawn from Apple's help pages, not from a real screen"
title: What song is this? Let the phone tell you
summary: A song you like is playing, but you don't know what it's called? The phone will tell you in a few seconds.
minutes: 2
recipe: how-to
level: everyday
teaches: [song-search]
uses: [install-app]
skills: {song-search: Find out which song is playing}
platforms: [android, iphone]
short:
  - On an Android phone, press the microphone in the search bar, then “Search a song”.
  - On an iPhone, install the free Shazam app and press the big button.
  - Hold the phone close to the sound. In a few seconds you'll see the song's name.
steps:
  - title: When will the phone recognise a song?
    kind: read
    text: The phone listens for a few seconds and compares the song with millions of others. It needs to hear the music clearly.
    compare:
      - text: The music is clear, and the phone is in your hand
        why: This works. You'll see the name in a few seconds.
        good: true
      - text: Lots of people are talking loudly around you
        why: It may not recognise it. Hold the phone close to the speaker.
        good: false
      - text: The phone is in your pocket
        why: In a pocket the phone hears badly. Take it out and hold it closer to the sound.
        good: false
  - title: Press the microphone
    kind: do
    away: true
    only: [android]
    text: On the Home screen, press the microphone in the search bar (1), then **Search a song** (2).
    image:
      src: media/shared/song/song-google.svg
      alt: 'Two phone screens. First: the Home screen with a search bar at the bottom, 1: the microphone circled. Second: a listening screen, 2: a button with a music note circled at the bottom.'
      marked: [Search a song]
    tip: No search bar? Open the Google app; the bar is at the top.
  - title: Install Shazam
    kind: do
    away: true
    only: [iphone]
    text: Open the App Store and search for “Shazam”. Check that the developer is Apple (1), then press **Get** (2).
    image:
      src: media/shared/song/song-store-iphone.svg
      alt: "An app's page in the store. Enlarged on the right: 2: the blue button under the name, 1: lower down, the developer with a person sign, circled."
      marked: [Get]
    tip: Already have the app? Skip this step.
  - title: Let the phone listen
    kind: do
    away: true
    only: [android]
    text: Bring the phone close to the sound (1). In a few seconds you'll see the song's name and the artist (2).
    image:
      src: media/shared/song/song-listen.svg
      alt: "1: a radio circled, with sound going to a phone showing a music note. On another phone: the song's picture and, under it, 2: the name and the artist circled."
    tip: Has the song ended? Hum the tune; Google can recognise that too.
  - title: Press the big button
    kind: do
    away: true
    only: [iphone]
    text: Open Shazam and press the big button (1). The first time, let it use the microphone. In a few seconds you'll see the song's name (2).
    image:
      src: media/shared/song/song-shazam.svg
      alt: "Two phone screens. First: a blue background, 1: a big round button circled in the middle. Second: the song's picture and, under it, 2: the name and the artist circled."
    tip: Not recognised? Bring the phone close to the speaker and press again.
---
Press the name to find the song online and listen to it again.

You only need to install Shazam once. Next time, just open it and press the button.
