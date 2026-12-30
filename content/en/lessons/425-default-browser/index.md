---
# Lesson: make Chrome the default browser on a Windows computer. Not learner text.
# Translated from the Lithuanian lesson. Why: links from emails and programs open in another browser (usually Edge),
#   without your bookmarks and saved passwords, and people think they are gone. One setting in Windows Settings is
#   enough. Next door: 321 (a file opens in the wrong program), 96 (bookmarks), 153 (saved passwords), 211 (how to
#   open Settings).
# Facts (read 2026-12-28):
# - Chrome Help, "Make Chrome your default browser" (https://support.google.com/chrome/answer/95417, computer):
#   Windows 11: Start, Settings, Apps, Default apps; under "Set defaults for applications", search for Chrome and select
#   Google Chrome; at the top, next to "Make Google Chrome your default browser", select Set default.
# - Microsoft Support in the source language (updated 2026-10-04, for Windows 11 and 10): Apps > Default apps (also
#   written Programs > Default programs there), "Set defaults for applications", and next to "Make Microsoft Edge your
#   default browser" the button Set default.
# - Opening Settings (the Windows sign, the Settings cog): as in lesson 211.
# - Nobody has seen Windows Settings on a real screen, so it carries unverified.
# Pictures: new wordless drawings (media/shared/defaultbrowser/). No country facts.
id: 425-default-browser
status: published
unverified: The Windows Settings words come from Microsoft's help page; nobody has seen them on a real screen
order: 694
group: internet
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "38ba4d3273c8", practice: "1d83ebeaed37"}
title: Links open in the wrong browser? Make Chrome the default
summary: You click a link in an email, and another browser opens, without your bookmarks and passwords? In Windows Settings, you'll make Chrome the default in a minute.
minutes: 3
recipe: how-to
level: confident
teaches: [default-browser]
skills: {default-browser: Choose your default browser}
platforms: [windows]
short:
  - At the bottom, click the Windows sign, then **Settings**.
  - On the left, choose **Apps**, then **Default apps**.
  - In the search, type “Chrome”, click **Google Chrome**, then **Set default**.
  - Now links from emails and programs will open in Chrome.
steps:
  - title: Why it happens
    kind: read
    text: |
      You click a link in an email, and another browser opens, without your bookmarks and saved passwords. They haven't gone anywhere; Windows simply opens links in another browser. What do you do?
    compare:
      - text: Copy the link into Chrome every time
        why: It works, but you'll have the bother every time.
        good: false
      - text: Make Chrome the default browser
        why: Right. You do it once.
        good: true
  - title: Open Default apps
    kind: do
    away: true
    text: At the bottom, click the Windows sign, then the **Settings** cog. On the left, click **Apps** (1); on the right, **Default apps** (2).
    image:
      src: media/shared/defaultbrowser/settings.svg
      alt: 'The Settings window. 1: in the menu on the left, a line with a four-squares sign, outlined. 2: on the right, in a list, a line with a tick, outlined.'
      marked: [Apps, Default apps]
      unmarked: {Settings: earlier}
    tip: The lines are called “Programs” and “Default programs”? They're the same; click them.
  - title: Choose Chrome
    kind: do
    away: true
    text: In the search box, type “Chrome” and click **Google Chrome** (1). At the top, next to “Make Google Chrome your default browser”, click **Set default** (2).
    image:
      src: media/shared/defaultbrowser/chrome.svg
      alt: 'Two windows. On the left, a search box with a word typed in, and 1: a line with a round icon, outlined. On the right, at the top, 2: a button, outlined.'
      marked: [Google Chrome, Set default]
    tip: The search found nothing? Scroll down the list of apps to Google Chrome.
  - title: Check
    kind: read
    text: |
      Click a link in an email; it will open in Chrome. You don't need to delete the other browser.
---
A file opens in the wrong program? The lesson [“A file opens in the wrong program? Choose the right one”](lesson:321-open-with) helps.

Keep the websites that matter in Chrome's bookmarks. The lesson [“Save a website so you can find it fast”](lesson:96-bookmark) shows how.
