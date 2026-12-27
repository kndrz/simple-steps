---
id: 00-how-to-use
status: published
translatedFrom: {lang: lt, source: "d3fdcf9a2d84", practice: "3892ce5c8e29"}
order: 0
reviewed: 2026-12-20
group: internet
title: How this website works
summary: Continue, Back, a bigger picture and what to do when you are stuck. After this you know the whole website.
minutes: 5
recipe: app-tour
level: start
teaches: [this-website]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - One step per screen. **Continue** moves on, **Back** goes one step back.
  - Picture too small? Press it and it opens on the whole screen.
  - Stuck? Press **Stuck?** at the top. It has a ready question for AI, or sends the step to a person.
  - The website remembers where you stopped. No account needed.
  - You can't break anything here. Press freely.
explain:
  image: media/shared/explain/stepping-stones.svg
  alt: A person stands on a stepping stone in a stream. The two stones behind have green ticks. The stone under the person is yellow. One more stone and the far bank are ahead.
  lines:
    - A lesson is a row of stepping stones across a stream.
    - One stone at a time. Forward when ready, back whenever you like.
    - Nobody is timing you, and nobody is waiting behind you.
    - Leave halfway, and your stone is still marked when you return.
steps:
  - title: One step per screen
    kind: read
    text: |
      Every lesson has a few short steps. One step per screen. At the top: the step number and the circles (1), then the title of the step (2). At the bottom: the buttons to go on or back (3).

      Go at your own speed. Nothing here has a timer.
    image:
      src: media/en/00-how-to-use/1.webp
      alt: 'A screenshot of a lesson. Marked: 1, the step number and the circles; 2, the title of the step; 3, the “Back” and “Continue” buttons at the bottom.'
    tip: You can't break anything on this website. You can always go back.
  - title: The “Continue” and “Back” buttons
    kind: read
    text: |
      At the bottom of the screen there are always two big buttons.

      Press **Continue** to go to the next step. Press **Back** to read the previous step again.
    image:
      src: media/en/00-how-to-use/2.webp
      alt: A screenshot of a lesson. An arrow points at the yellow “Continue” button at the bottom of the screen. The “Back” button next to it is circled too.
  - title: The circles show where you are
    kind: read
    text: |
      The circles at the top are the lesson's steps. The big yellow one is the step you are on. The green ones, with a tick, are done. The grey ones are not done yet.

      Done with a step? Press **Continue**: its circle turns green and gets a tick.
  - title: Make the picture bigger
    kind: do
    text: |
      If a picture is too small, press it, or the **Make the picture bigger** strip under it. It opens on the whole screen.

      The **Bigger** and **Smaller** buttons change its size. Press **Close the picture** when you want to go back.
    image:
      src: media/en/00-how-to-use/4.webp
      alt: A screenshot of a lesson. An arrow points at the strip “Make the picture bigger” under the picture.
      marked: [Make the picture bigger]
      unmarked: {Bigger: later, Smaller: later, Close the picture: later}
  - title: How to watch a video
    kind: do
    text: |
      Some steps have a short video. Press the **Play** button.

      Captions (subtitles) are shown at the bottom. To watch the video again, press the round arrow, **Show me again**.
    video:
      mp4: media/en/00-how-to-use/5.mp4
      webm: media/en/00-how-to-use/5.webm
      captions: media/en/00-how-to-use/5.vtt
      poster: media/en/00-how-to-use/5-poster.webp
  - title: If you are stuck
    kind: read
    text: |
      At the top of the screen there is a **Stuck?** button.

      It has help for this step and a ready question for AI. It can also send the step to a person.
    image:
      src: media/en/00-how-to-use/6.webp
      alt: A screenshot of a lesson. An arrow points at the “Stuck?” button at the top right of the screen.
    tip: Asking is normal. That is how everyone learns anything.
  - title: Your progress is saved
    kind: read
    text: |
      On this phone or computer, the website remembers which steps you have seen. You don't need to do anything.

      Next time, on the home page, press the yellow button **Continue from step …**. It opens the step where you stopped.
    image:
      src: media/en/00-how-to-use/7.webp
      alt: A screenshot of the home page. An arrow points at the yellow button “Continue from step 6”. Under it, the name of the lesson.
    tip: On another phone or computer, the website does not know these steps. Safari on an iPhone or Mac can delete them after a week without a visit. Your progress card brings them back.
  - title: From the lesson to another website and back
    kind: do
    only: [android]
    comeBack: true
    open: https://www.wikipedia.org
    text: |
      A tab is one open page. This lesson is in a tab of its own.

      Press **Open wikipedia.org**: Wikipedia opens in a new tab.

      To come back, press the square at the top (1), then the lesson's tab, with this website's icon (2). Wikipedia is next to it (3).
    image:
      src: media/shared/how-to-use/new-tab-android.svg
      alt: 'Three Android screens, two enlarged. 1: the tabs square at the top right ringed. 2: the lesson''s tab, with this website''s icon. 3: the other website''s tab, with a globe. 4: the list of apps.'
    tip: |
      Many lessons have a button like this. The tabs bring you back, even after you open many pages on the website. In Samsung Internet, the tabs button is at the bottom.

      Did an app open, not the browser? Swipe up from the bottom edge, hold, then press the browser (4). Three buttons along the bottom of the screen? The one with a square or three lines opens the list of apps.
  - title: From the lesson to another website and back
    kind: do
    only: [iphone]
    comeBack: true
    open: https://www.wikipedia.org
    text: |
      A tab is one open page. This lesson is in a tab of its own.

      Press **Open wikipedia.org**: Wikipedia opens in a new tab.

      To come back, press **⋯** at the bottom right (1), **All Tabs** (2) and the lesson's tab, with this website's icon (3). Wikipedia is next to it (4).
    image:
      src: media/shared/how-to-use/new-tab-iphone.svg
      alt: 'Three iPhone screens, two enlarged. 1: ⋯ at the bottom, a menu above it. 2: the row with two squares. 3: the lesson''s tab, with this website''s icon. 4: the tab with a globe. 5: the list of apps.'
      marked: [⋯, All Tabs]
    tip: |
      Many lessons have a button like this. Phone on its side? The tabs are in a row at the top: press the one you need.

      Did an app open, not Safari? Swipe up from the bottom edge, hold, then press Safari (5). A round button under the screen? Press it twice for the list of apps.
    # Chrome, Firefox and Edge on an iPhone (src/lib/open-link.ts › BROWSER_WAYS): their tabs key, a square
    # with a number, is at the bottom ("Switch tabs" in Chrome: https://support.google.com/chrome/answer/2391819?co=GENIE.Platform%3DiOS).
    browsers:
      iphoneOther:
        text: |
          A tab is one open page. This lesson is in a tab of its own.

          Press **Open wikipedia.org**: Wikipedia opens in a new tab.

          To come back, press the square at the bottom (1), then the lesson's tab, with this website's icon (2). Wikipedia is next to it (3).
        image:
          src: media/shared/how-to-use/new-tab-iphone-other.svg
          alt: 'Three iPhone screens, two enlarged. 1: the tabs square in the bar at the bottom ringed. 2: the lesson''s tab, with this website''s icon. 3: the tab with a globe. 4: the list of apps.'
        tip: |
          Many lessons have a button like this. Phone on its side? The square with a number is in the bar at the top.

          Did an app open, not your browser? Swipe up from the bottom edge, hold, then press your browser (4). A round button under the screen? Press it twice for the list of apps.
  - title: From the lesson to another website and back
    kind: do
    only: [windows, mac, chromebook]
    comeBack: true
    open: https://www.wikipedia.org
    text: |
      Tabs are the labels along the top of the window, each with its own page.

      Press **Open wikipedia.org**: Wikipedia opens in a new tab.

      To come back, press the lesson's tab, with this website's icon (1). Wikipedia stays in its own tab (2).
    image:
      src: media/shared/how-to-use/new-tab-computer.svg
      alt: 'Two browser windows with two tabs. 1: another website open, the lesson''s tab with this website''s icon ringed. An arrow to the second window: the lesson again. 2: the tab with a globe ringed.'
    tip: Many lessons have a button like this. Doing the task in another program, not the browser? Press the browser's icon at the bottom of the screen.
---
This lesson is short. Every other lesson works the same way.
