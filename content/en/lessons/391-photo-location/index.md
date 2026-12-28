---
# Safety lesson: your phone saves the place where you took a photo. How to see it and switch it off (Android,
#   iPhone). Not learner text.
# Why: a photo sent by email or as a file can show the person who gets it where it was taken, for example your home
#   address. Lesson 156 teaches app permissions in general; this one covers one common case.
# Facts (read 2026-12-28):
# - Google Photos help 9921876: the camera saves the location; the switch in the camera settings is "Save location"
#   (Google, Motorola), "Location tags" (Samsung), "Save location info" (Xiaomi). Photos without a location may not
#   show on the map, in a search by place or in memories.
# - Google Photos help 6153599: a location the camera saved can't be removed in Google Photos; a downloaded or
#   emailed copy keeps it.
# - Apple iPhone User Guide iph3dd5f9be (iOS 27): Settings > Privacy & Security > Location Services, then the app.
#   The lines "Camera" and "Never" were not checked on a real screen.
# - The same guide, iphf28f17237: when you share a photo, data such as its location goes with it.
# Pictures: wordless drawings (media/shared/photoloc/).
id: 391-photo-location
status: published
unverified: "where the camera settings are differs from phone to phone; the iPhone lines “Camera” and “Never” are drawn from the guide"
translatedFrom: {lang: lt, source: "0d31021cd871", practice: "fc0db879a038"}
order: 660
group: safe
reviewed: 2026-12-28
title: Stop your photos giving away where you took them
summary: Your phone can save the place where you took a photo. You'll check if it does and switch it off if you want.
minutes: 3
recipe: how-to
level: everyday
teaches: [photo-location]
uses: [take-photo]
skills: {photo-location: Stop photos saving the place}
platforms: [android, iphone]
short:
  - Your phone can save the place where you took a photo. Sent by email or as a file, the photo takes that place with it.
  - To check, open a photo and swipe it up. See a map? The place is saved.
  - On an Android phone, switch off “Save location” in the camera settings.
  - On an iPhone, go to “Settings” › “Privacy & Security” › “Location Services” › “Camera” › “Never”.
steps:
  - title: Your photo knows where you took it
    kind: read
    text: The place isn't visible in the photo – it's saved inside the file. Handy for you, as your photos show up on a map. But whoever gets the photo sees it too, and a photo taken at home shows your address.
    image:
      src: media/shared/photoloc/photo-map.svg
      alt: 'Two phones. On the left, an open photo of a chair and a window. An arrow leads to the right one: under the same photo, a map with a red pin.'
  - title: Check a photo
    kind: do
    away: true
    only: [android]
    text: Open Google Photos, then any photo of yours. Swipe it up (1). See a map with a pin (2)? Then the place is saved.
    image:
      src: media/shared/photoloc/check-android.svg
      alt: 'Two phones. 1 – an arrow pointing up on the open photo, circled. 2 – in the panel that appears under the photo, a map with a red pin, circled.'
    tip: No map? This photo has no place saved.
  - title: Switch it off in the camera
    kind: do
    away: true
    only: [android]
    text: Open the camera and its settings – usually a gear (1). Switch off **Save location** (2).
    image:
      src: media/shared/photoloc/camera-android.svg
      alt: 'Two phones. 1 – a gear at the top left of the camera screen, circled. 2 – in the settings list, a line with a pin sign and a switch that is on, circled.'
      marked: [Save location]
    tip: On a Samsung phone the switch is called “Location tags”; on a Xiaomi, “Save location info”.
  - title: Check a photo
    kind: do
    away: true
    only: [iphone]
    text: Open the Photos app, then any photo of yours. Swipe it up (1). See a map with a pin (2)? Then the place is saved.
    image:
      src: media/shared/photoloc/check-iphone.svg
      alt: 'Two iPhone screens. 1 – an arrow pointing up on the open photo, circled. 2 – in the panel that appears under the photo, a map with a red pin, circled.'
    tip: No map? This photo has no place saved.
  - title: Don't let the camera know the place
    kind: do
    away: true
    only: [iphone]
    text: Open “Settings” › “Privacy & Security” › “Location Services”. Press **Camera** (1), then **Never** (2).
    image:
      src: media/shared/photoloc/settings-iphone.svg
      alt: 'Two iPhone screens. 1 – in the list of apps, a line with a camera sign, circled. 2 – on the next screen, the first line with a tick, circled.'
      marked: [Camera, Never]
---
Switching it off only affects new photos – the old ones keep their place. New photos won't show on the map or in a search by place. To see which other apps know where you are, try the [permissions lesson](lesson:156-app-permissions).
