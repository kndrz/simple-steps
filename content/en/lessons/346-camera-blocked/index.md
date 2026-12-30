---
# Talk lesson: in a video call in the browser nobody can see or hear you, because you blocked the camera or
# microphone by mistake. Not learner text.
# Translated from the Lithuanian lesson. Why: lesson 119 teaches allowing the camera and microphone when the browser
# asks the first time. Blocked by mistake, the browser stops asking, and a school, doctor or work call has no picture
# or sound.
# Facts (read 2026-12-28): Chrome Help "Use your camera and microphone"
# (https://support.google.com/chrome/answer/2693767?hl=en-GB): blocked sites won't work, "you won't be able to join a
# video call"; for a blocked site, "change the camera or microphone permission to 'Allow'" in site settings. The
# words were read on Chrome's own settings pages (version 159): a site's page with "Permissions", the rows "Camera"
# and "Microphone", the choices "Ask (default)", "Allow", "Block"; "Privacy and security" › "Site settings". The
# box that opens from the sign left of the web address (two slider lines) is drawn by Chrome outside the page, so
# nobody has seen its "Site settings" row: see unverified.
# Next door: 119 (join a meeting), 35 and 185 (video calls on a phone).
# Pictures: wordless drawings (media/shared/camblock/): a call with a crossed-out camera; the site information box;
# the permissions; the call after reloading.
id: 346-camera-blocked
status: published
unverified: "Nobody has seen the “Site settings” row in the box that opens from the sign left of the web address; the other words were read in Chrome's settings"
order: 615
group: talk
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "df98ac73c5f0", practice: "8b65358331a9"}
title: In a video call, nobody can see or hear you? Unblock the camera and microphone
summary: The browser asked about the camera, and you blocked it by mistake? Then the site can't see or hear you. You can give the permission back in a minute.
minutes: 2
recipe: how-to
level: everyday
teaches: [unblock-camera]
uses: [join-meeting]
skills: {unblock-camera: Let a site use the camera and microphone}
platforms: [windows, mac, chromebook]
short:
  - In the call's tab, click the sign with two sliders on the left of the web address.
  - Click **Site settings**.
  - Next to **Camera** and **Microphone**, choose **Allow**.
  - Go back to the call and reload the page.
steps:
  - title: Why they can't see you
    kind: read
    text: The first time a site asks for the camera and microphone, the browser asks you. Once you block them, it stops asking. A crossed-out camera then shows on the right of the address bar (1).
    image:
      src: media/shared/camblock/blocked.svg
      alt: 'A browser window with a video call: the other people show, your box is dark. 1: a crossed-out camera on the right of the address bar is ringed.'
  - title: Open the site's settings
    kind: do
    away: true
    text: In the call's tab, on the left of the address bar, click the sign with two sliders (1). At the bottom of the box that opens, click **Site settings** (2).
    image:
      src: media/shared/camblock/open.svg
      alt: 'A browser window. 1: the sign with two sliders on the left of the address bar is ringed. 2: the bottom row of the box that opens under it is ringed.'
      marked: [Site settings]
    tip: Is the call open in a program, not in the browser? Then the computer gives the permission; see the text at the end of the lesson.
  - title: Allow the camera and microphone
    kind: do
    away: true
    text: That site's permissions open. Next to **Camera**, click the choice and pick **Allow** (1). Do the same next to **Microphone** (2).
    image:
      src: media/shared/camblock/allow.svg
      alt: 'A settings page with a list of permissions. 1: the choice in the row with a camera sign is ringed. 2: the choice in the row with a microphone sign is ringed.'
      marked: [Camera, Allow, Microphone]
  - title: Reload the call's page
    kind: do
    away: true
    text: Go back to the call's tab. At the top left, click the round arrow (1). The page reloads, and they can see and hear you again.
    image:
      src: media/shared/camblock/reload.svg
      alt: 'A browser window with a video call; your box shows a person. 1: the round arrow at the top left, before the address bar, is ringed.'
    tip: The browser asks about the camera again? Click the allow button.
---
Still can't see or hear you? The computer itself may block the camera and microphone. In its privacy settings, let the browser use the camera and microphone. Another program may also be using the camera; close other call programs.

To join a call from a link, see [“Join a meeting from a link”](lesson:119-join-meeting).
