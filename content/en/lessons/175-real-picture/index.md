---
# Internet lesson: picture search – where else the same photo appears. Not learner text. Neighbours: lesson 97 (what is
# this thing, with the camera), 38 (is this shop real), 12 (a suspicious message). This one is only about a photo's origin.
# Facts (every page opened and read 2026-12-26):
# - Google Search Help, "Search with an image on Google":
#   Android, Chrome: https://support.google.com/websearch/answer/1325808?hl=en&co=GENIE.Platform%3DAndroid : "Touch and hold the
#   image. Tap Search image with Google Lens", results at the bottom; Google must be Chrome's default search engine.
#   Computer: …GENIE.Platform%3DDesktop : "Right-click the image. To show results in a sidebar, click Search with Google Lens".
#   iPhone: …GENIE.Platform%3DiOS : "open the Google app, Chrome app, or the Safari app. In the search bar, tap Google Lens",
#   "To upload an existing image: Tap Photo picker. Select a photo"; Chrome also has "Search image with Google" on a held picture.
#   Results include "Websites with the image or a similar image".
# - The iPhone way goes through a saved picture, because that page names the line on a held picture only for
#   the Google app and Chrome, not Safari. Pictures saved from
#   Safari land in Photos: https://support.apple.com/guide/iphone/iph120bd1b3b/ios ("photos and videos you've saved from other
#   apps—like Messages, Safari, and Mail"). That page doesn't give the menu's words, so the text teaches the sign (an arrow down).
# - What a find tells: https://support.google.com/websearch/answer/14177408?hl=en : when Google may first have seen the image "can
#   help you assess if the image was taken out of context". That no match proves nothing is our own conclusion: the search shows only
#   what Google has already seen; the page doesn't say so directly.
# - Chrome's words in its own source (Chromium, android_chrome_strings.grd, generated_resources.grd): "Search image with Google
#   Lens". The text leans only on the words "Google Lens".
# - Edge: https://explore.microsoft.com/en-us/edge/features/visual-search : "right-click on any image and choose icon Visual Search".
# - No sign-in: google.com signed out (2026-12-26, a computer's window) shows the camera sign, and a picture search without an
#   account asked only about cookies in a phone-sized window and for a robot check in a computer's. We did not get to see the
#   results that way. A simulated iPhone window (not a real phone) got a simplified google.com without the sign.
# - The practice picture is the Mona Lisa on Wikipedia: many websites show it, so the search is sure to find something.
# Translating: open: is the same article in your language's Wikipedia; check that it has the painting.
# All pictures are wordless drawings shared by every language (media/shared/lens/): lens-hold-* (hold or right-click),
# lens-save-iphone, lens-pick-iphone, lens-found-* (the answers and a website found).
id: 175-real-picture
status: published
order: 415
group: internet
reviewed: 2026-12-26
translatedFrom: {lang: lt, source: "1ffe599e7974", practice: "549da421df61"}
unverified: "Nobody has seen the picture search's menu and answers in this language on a real phone or computer; the camera sign in Safari on an iPhone is known only from Google's help"
title: Is this picture real? See where else it appears
summary: A shocking photo, a tempting product, a new friend's portrait? A picture search shows where that photo has been before.
minutes: 4
recipe: how-to
level: everyday
teaches: [picture-search]
uses: [web-search]
skills: {picture-search: Find where else a picture appears}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - On an Android phone, in Chrome, hold a finger on the picture and choose the line with “Google Lens”.
  - On an iPhone, save the picture. Then press the camera sign in Google's search box, then the photos sign, and choose it.
  - On a computer, in Chrome, right-click the picture and choose the line with “Google Lens”.
  - The same photo in an old article or under a different name? It was taken from there.
  - Nothing found? That doesn't mean the picture is real.
steps:
  - title: A photo is easy to take from elsewhere
    kind: read
    text: A picture search shows where the same photo has been before. You don't need to sign in. Here is what it can find.
    compare:
      - text: “This is our street today!”
        why: The same photo is in an article from three years ago. The picture may be real, but it isn't from today.
        good: false
      - text: A new friend's portrait
        why: The same photo is on someone else's page, under a different name.
        good: false
      - text: A photo of an event
        why: The organiser's website shows it too, with the same day and place. A good sign.
        good: true
  - title: Search with the painting
    kind: do
    only: [android]
    open: {url: https://en.wikipedia.org/wiki/Mona_Lisa, label: en.wikipedia.org, name: Mona Lisa}
    text: In Chrome, press **Open en.wikipedia.org**. Scroll to the painting, the Mona Lisa.
    there: There, hold a finger on the painting (1) and press the line with “Google Lens” (2).
    image:
      src: media/shared/lens/lens-hold-android.svg
      alt: 'Two Android phones. 1: the painting on the page, outlined. 2: in the menu that opened, the line with a coloured camera sign, outlined.'
    tip: No such line? It shows in Chrome when Chrome searches with Google.
  - title: Save the painting
    kind: do
    only: [iphone]
    open: {url: https://en.wikipedia.org/wiki/Mona_Lisa, label: en.wikipedia.org, name: Mona Lisa}
    text: Press **Open en.wikipedia.org**. Scroll to the painting, the Mona Lisa.
    there: There, hold a finger on the painting (1) and press the line that saves it (2).
    image:
      src: media/shared/lens/lens-save-iphone.svg
      alt: 'Two iPhones. 1: the painting on the page, outlined. 2: in the menu that opened, the line with an arrow pointing down, outlined.'
    tip: The line that saves has an arrow pointing down. The painting lands among your photos.
  - title: Search with the saved painting
    kind: do
    only: [iphone]
    open: {url: https://www.google.com, name: Google}
    text: Press **Open google.com**.
    there: There, press the camera sign (1), then the photos sign and the saved painting (2).
    image:
      src: media/shared/lens/lens-pick-iphone.svg
      alt: 'Two iPhones. 1: the camera sign at the right of the Google search box, outlined. 2: the saved painting among the photos, outlined.'
    tip: The camera opened? The photos sign is at the bottom. Asked about access to your photos? Allow it. Do you have Chrome? There you can just hold a finger on the painting and choose Google's picture search.
  - title: Search with the painting
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://en.wikipedia.org/wiki/Mona_Lisa, label: en.wikipedia.org, name: Mona Lisa}
    text: In Chrome, press **Open en.wikipedia.org**. The painting on the right is the Mona Lisa.
    there: There, right-click the painting (1), then click the line with “Google Lens” (2).
    image:
      src: media/shared/lens/lens-hold-computer.svg
      alt: 'A browser window. 1: the painting on the page, outlined. 2: in the menu beside it, the line with a coloured camera sign, outlined.'
    tip: No mouse? Click the touchpad with two fingers. In the Edge browser, the same kind of search is called “Visual Search”.
  - title: See where else it appears
    kind: do
    only: [android]
    text: Swipe up the answers at the bottom and press the same painting on another website (1). See what is written about it, and when (2). A window about cookies? Press **Reject all**.
    image:
      src: media/shared/lens/lens-found-android.svg
      alt: 'Two Android phones. 1: the same painting in the list of answers at the bottom, outlined. 2: on the website that opened, the date and text under the painting, outlined.'
    tip: Similar but different pictures don't count. Look for the very same photo.
  - title: See where else it appears
    kind: do
    only: [iphone]
    text: Scroll through the answers and press the same painting on another website (1). See what is written about it, and when (2).
    image:
      src: media/shared/lens/lens-found-iphone.svg
      alt: 'Two iPhones. 1: the same painting in the list of answers, outlined. 2: on the website that opened, the date and text under the painting, outlined.'
    tip: Similar but different pictures don't count. Look for the very same photo.
  - title: See where else it appears
    kind: do
    only: [windows, mac, chromebook]
    text: Does it ask about cookies? Press **Reject all**. The answers are at the right of the window. Click the same painting on another website (1). See what is written about it, and when.
    image:
      src: media/shared/lens/lens-found-computer.svg
      alt: 'A browser window with the page and its painting on the left. 1: the same painting in the list of answers on the right, outlined.'
    tip: Similar but different pictures don't count. Look for the very same photo.
  - title: What the answer means
    kind: read
    text: "Was the photo there earlier, in another place or under a different name? Don't believe its story. If nothing is found, it's still not clear: the photo may be new, or made by AI. See what others write."
    warning: Never send money to someone you know only from photos.
---
Is the picture in an app, and holding it doesn't work? Take a screenshot. In Chrome, open a new tab. Press the coloured camera sign at the right of the search box and choose that screenshot.
