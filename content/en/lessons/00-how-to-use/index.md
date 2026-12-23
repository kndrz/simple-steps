---
id: 00-how-to-use
status: published
translatedFrom: {lang: lt, source: "20ebededad9b", practice: "834b28dfb606"}
order: 0
reviewed: 2026-12-20
group: internet
title: How this website works
summary: How to get back to the lesson from another website, and where help waits when you are stuck.
minutes: 3
recipe: app-tour
level: start
teaches: [this-website]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - An **Open …** button opens the website in a new tab, and the lesson stays open.
  - To come back, press the tabs button, then the lesson tab.
  - Stuck? Press **Stuck?** at the top. It has help for the step, a ready question for AI and a way to ask a person.
  - The website remembers where you stopped. No account needed.
explain:
  image: media/shared/explain/stepping-stones.svg
  alt: A person stands on a stepping stone in a stream. The two stones behind have green ticks. The stone under the person is yellow. One more stone and the far bank are ahead.
  lines:
    - A lesson is a row of stepping stones across a stream.
    - One stone at a time. Forward when ready, back whenever you like.
    - Nobody is timing you, and nobody is waiting behind you.
    - Leave halfway, and your stone is still marked when you return.
steps:
  - title: Switch between the lesson and the website
    kind: do
    only: [android]
    comeBack: true
    open: https://www.wikipedia.org
    text: |
      The **Open wikipedia.org** button opens the website in a new tab, and this lesson stays open.

      To come back, press the square with a number (1), then this lesson's tab (2). To go to the website, press its tab (3).

      Try it: press the button and come back here.
    image:
      src: media/shared/how-to-use/new-tab-android.svg
      alt: 'Three Android phones. 1: the square with the number of tabs ringed. 2 and 3: the open tabs, the lesson''s and the website''s, each ringed. 4: the list of apps.'
    tip: |
      Many lessons have a button like this. The tabs bring you back, even after you open many pages on the website. In Samsung Internet, the tabs button is at the bottom.

      Did an app open, not the browser? Swipe up from the bottom edge, hold, then press the browser (4). Three buttons along the bottom of the screen? The one with a square or three lines opens the list of apps.
  - title: Switch between the lesson and the website
    kind: do
    only: [iphone]
    comeBack: true
    open: https://www.wikipedia.org
    text: |
      **Open wikipedia.org** opens the website in a new tab.

      To come back, press **⋯** at the bottom right (1), **All Tabs** (2) and this lesson's tab (3). To go to the website, press its tab (4).

      Try it: press the button and come back here.
    image:
      src: media/shared/how-to-use/new-tab-iphone.svg
      alt: 'Three iPhones. 1: ⋯ at the bottom ringed, a menu above it. 2: the row with two squares ringed. 3 and 4: the open tabs, the lesson''s and the website''s, each ringed. 5: the list of apps.'
      marked: [⋯, All Tabs]
    tip: |
      Many lessons have a button like this. Phone on its side? The tabs are in a row at the top: press the one you need.

      Did an app open, not Safari? Swipe up from the bottom edge, hold, then press Safari (5). A round button under the screen? Press it twice for the list of apps.
    # Chrome, Firefox and Edge on an iPhone (src/lib/open-link.ts › BROWSER_WAYS): their tabs key, a square
    # with a number, is at the bottom ("Switch tabs" in Chrome: https://support.google.com/chrome/answer/2391819?co=GENIE.Platform%3DiOS).
    browsers:
      iphoneOther:
        text: |
          The **Open wikipedia.org** button opens the website in a new tab, and this lesson stays open.

          To come back, press the square with a number at the bottom (1), then this lesson's tab (2). To go to the website, press its tab (3).

          Try it: press the button and come back here.
        image:
          src: media/shared/how-to-use/new-tab-iphone-other.svg
          alt: 'Three iPhones. 1: the square with a number in the bar at the bottom ringed. 2 and 3: the open tabs, the lesson''s and the website''s, each ringed. 4: the list of apps.'
        tip: |
          Many lessons have a button like this. Phone on its side? The square with a number is in the bar at the top.

          Did an app open, not your browser? Swipe up from the bottom edge, hold, then press your browser (4). A round button under the screen? Press it twice for the list of apps.
  - title: Switch between the lesson and the website
    kind: do
    only: [windows, mac, chromebook]
    comeBack: true
    open: https://www.wikipedia.org
    text: |
      The **Open wikipedia.org** button opens the website in a new tab, next to this lesson's tab at the top.

      To come back, press this lesson's tab (1). To go to the website, press its tab (2).

      Try it: press the button and come back here.
    image:
      src: media/shared/how-to-use/new-tab-computer.svg
      alt: 'Two browser windows. 1: a website in a new tab, the lesson''s tab next to it ringed. An arrow leads to the second window: the lesson again. 2: the website''s tab next to it ringed.'
    tip: Many lessons have a button like this. Doing the task in another program, not the browser? Press the browser's icon at the bottom of the screen (on a Mac, in the Dock).
  - title: Stuck? Press “Stuck?”
    kind: read
    text: |
      At the top of the screen there is always a **Stuck?** button.

      It holds help for this step, a ready question for AI and a way to send the step to a person. Try it: press it now.
    image:
      src: media/en/00-how-to-use/4.webp
      alt: A screenshot of a lesson. An arrow points at the “Stuck?” button at the top right of the screen.
---
This lesson is short. Every other lesson works the same way.
