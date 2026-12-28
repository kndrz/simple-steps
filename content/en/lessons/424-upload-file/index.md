---
# Lesson: upload a file or a photo to a website's form on a computer and a phone. Not learner text.
# Translated from the Lithuanian lesson. Why: job ads, schools, clinics and public services ask you to add a
#   document, and the button opens a window people don't know. They don't know where to look for the file and fear
#   that pressing it sends everything at once. Next door: 53 (find a downloaded file), 24 (photograph a sheet), 129
#   (scan a document), 51.
# Facts (read 2026-12-28):
# - A real browser: Chrome for Testing (Chromium 1243) in the source language, a page with a file field, opened
#   2026-12-28: a "Choose file" button and "No file chosen". Many sites name their own button differently ("Upload",
#   "Add file") or show a paper clip.
# - Computer folders as in lesson 53: Downloads (a Mac shows the English names). Double-clicking a file chooses it.
# - Phones: the iPhone's browser (WebKit WKFileUploadPanel) offers "Photo Library", "Take Photo or Video" and
#   "Browse"; Chrome on Android 14 and 15 no longer offers the camera on some sites, only photos and files (addpipe,
#   15 July 2025, https://blog.addpipe.com/html-file-input-accept-video-camera-option-is-missing-android-14-15/). So
#   the lesson says to take the photo first, then choose it. Nobody has seen the phone menus on a real screen
#   (unverified).
# Pictures: new wordless drawings (media/shared/upload/). No country facts.
id: 424-upload-file
status: published
unverified: Choosing photos and files looks different from phone to phone; nobody has seen it on a real screen
order: 693
group: internet
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "afa26e097c03", practice: "3cb4f32fddf3"}
title: A website asks you to add a document? Take a photo of it or choose the file
summary: A job, school or clinic website asks you to upload a document? The button only opens a choice; you choose the file, and it's sent with the whole form.
minutes: 3
recipe: how-to
level: everyday
teaches: [upload-file]
uses: [find-download]
skills: {upload-file: Upload a file to a website}
platforms: [windows, mac, chromebook, android, iphone]
short:
  - The button is called “Choose file”, “Upload” or “Add file”; sometimes it's just a paper clip.
  - On a computer, a window opens; on the left, choose a folder such as Downloads, then double-click the file.
  - On a phone, take a photo of a paper document first, then press the button and choose the photo.
  - The file's name appears next to the button? Then send the form.
steps:
  - title: Where's the button?
    kind: read
    text: |
      A job ad, a school or a clinic asks you to add a document. The button has different names: “Choose file”, “Upload”, “Add file”; sometimes it's just a paper clip. Pressing it sends nothing yet; first you choose the file.
  - title: Choose the file
    kind: do
    only: [windows, mac, chromebook]
    text: On the website, click the button. On the left of the window that opens, click **Downloads** (1). On the right, double-click the file (2).
    image:
      src: media/shared/upload/computer.svg
      alt: 'A browser with a form, and a window opened over it. 1: on the left of the window, a line with a down arrow, outlined. 2: on the right, in the list of files, the second file, outlined.'
      marked: [Downloads]
    tip: The file isn't there? Look in the other folders on the left.
  - title: Choose the photo
    kind: do
    only: [android, iphone]
    text: Take a photo of a paper document first. Then press the button on the website and choose the photo (1).
    image:
      src: media/shared/upload/phone.svg
      alt: 'Two phones. On the left, a form with a button. On the right, a grid of photos; 1: a photo of a sheet with a tick, outlined.'
    tip: Your phone offers the camera too? You can take the photo straight away.
  - title: Check and send
    kind: do
    text: The file's name or a small picture appeared next to the button (1)? The file is added. Fill in the other fields and press the send button (2).
    image:
      src: media/shared/upload/done.svg
      alt: 'A form. 1: a line with a document sign and the file''s name, outlined. 2: at the bottom, a blue button, outlined.'
    tip: Wrong file? Often there's a cross next to it; press it to remove the file.
---
Can't find a downloaded file? The lesson [“Find a downloaded file”](lesson:53-find-download) helps.

The website asks for a PDF, and you have a paper document? The lesson [“Scan a document with your phone”](lesson:129-scan-document) shows how to scan it.
