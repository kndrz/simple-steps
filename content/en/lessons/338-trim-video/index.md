---
# Phone lesson: cut off the start and the end of a video before sending it. Not learner text.
# Why: a long video is slow to send and dull to watch; lesson 172 crops photos only.
# Facts (read 2026-12-28):
# - Google Photos (Google help 10729480): open the video, touch and hold and drag the trim handles; to save a copy with
#   the changes, press "Save" at the top. The edit button is the sliders sign, "Edit", as in lesson 172.
# - Samsung Gallery (Samsung help, 2023-06-14, in Lithuanian): the video › the edit icon › mark the start and the end
#   with the white parts of the slider.
# - iPhone (Apple help 104968, 2026-05-01): Photos › the video › "Edit" › the sliders on both sides of the timeline ›
#   "Done" › "Save Video" or "Save Video as New Clip". The edit button is the sliders sign, "Done" a tick or "Done",
#   undo with "Revert" (lesson 172). The Lithuanian words for "Save Video as New Clip" were not found, so the
#   Lithuanian text doesn't quote them.
# Pictures: wordless drawings (media/shared/trimvideo/).
id: 338-trim-video
status: published
unverified: "video editing in Google Photos and on the iPhone not seen on a real phone in Lithuanian; the Lithuanian words of the iPhone's save line not found"
translatedFrom: {lang: lt, source: "4928cfdedf4b", practice: "40ab30e82aaa"}
order: 607
group: device
reviewed: 2026-12-28
title: Cut off the start and the end of a video
summary: A video too long to send? Keep only what matters – trimming takes half a minute.
minutes: 3
recipe: how-to
level: everyday
teaches: [trim-video]
uses: [record-video]
skills: {trim-video: Trim the start and the end of a video}
platforms: [android, iphone]
short:
  - Open the video and press the edit sign – the sliders.
  - Under the video there's a strip of frames. Drag its edges inwards – what's between them stays.
  - On an Android phone, press **Save** – you save a copy.
  - On an iPhone, press the tick and save it as a new clip.
steps:
  - title: Keep only what matters
    kind: read
    text: A long video is slow to send and boring to watch. Cut off the start and the end, and only what matters is left.
    image:
      src: media/shared/trimvideo/strip.svg
      alt: 'Editing a video on a phone. Under the picture, a strip of frames: its start and end are darkened, the middle between two white handles is bright.'
  - title: Open editing
    kind: do
    away: true
    only: [android]
    text: In Google Photos, open the video. At the bottom, press the sliders sign – **Edit** (1).
    image:
      src: media/shared/trimvideo/edit-android.svg
      alt: 'A video with a play button, open on a phone. 1 – at the bottom, among other signs, the sliders are ringed.'
      marked: [Edit]
    tip: In Samsung Gallery, press the pencil – the strip of frames appears at the bottom.
  - title: Trim and save
    kind: do
    away: true
    only: [android]
    text: Drag the strip's left edge (1) to where the good part starts. Drag the right edge (2) to where it ends. Then press **Save** (3).
    image:
      src: media/shared/trimvideo/trim-android.svg
      alt: 'Editing a video on a phone. 1 and 2 – the white handles at the edges of the strip of frames are ringed. 3 – at the top right, a light blue button is ringed.'
      marked: [Save]
    tip: You save a copy – the original video stays. Want to watch it first? Press the triangle on the left.
  - title: Open editing
    kind: do
    away: true
    only: [iphone]
    text: In the Photos app, open the video. At the bottom, press the sliders sign (1).
    image:
      src: media/shared/trimvideo/edit-iphone.svg
      alt: 'A video with a play button, open on a phone, a thin strip of frames under it. 1 – at the bottom, the sliders are ringed.'
  - title: Trim
    kind: do
    away: true
    only: [iphone]
    text: Drag the yellow edges of the strip – the left (1) and the right (2). What's between them stays. Then press the tick at the top (3) – on older systems it says **Done**.
    image:
      src: media/shared/trimvideo/trim-iphone.svg
      alt: 'Editing a video on a phone. 1 and 2 – the yellow edges of the strip of frames are ringed. 3 – the yellow tick at the top right is ringed.'
      marked: [Done]
  - title: Save it as new
    kind: do
    away: true
    only: [iphone]
    text: The phone asks how to save. Press the second line – save as a new clip (1). Then the whole video stays too.
    image:
      src: media/shared/trimvideo/save-iphone.svg
      alt: 'On a phone, a window has risen at the bottom with two blue lines and a separate button under them. 1 – the second line is ringed.'
    tip: Chose the first line? Open editing again and press “Revert” – the whole video comes back.
---
Send the trimmed video as usual. Cropping a photo works much the same way – see [Crop and turn a photo before you send it](lesson:172-crop-photo).
