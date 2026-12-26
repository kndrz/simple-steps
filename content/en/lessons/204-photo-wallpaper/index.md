---
# Lesson: your own photo on the phone's screen. Not learner text.
# Why: a small first success with settings: the phone becomes your own, and the background can be changed at any time.
# Facts (pages opened 2026-12-26):
# - Pixel (https://support.google.com/pixelphone/answer/7289143): "On your phone's Home screen, touch and hold an empty
#   space", "Wallpapers & style" (further down the same page: "Wallpaper & style"), "Change wallpaper", "To use your own
#   image, tap Choose a photo", "To use a preset wallpaper, tap a category", "If available, select which screen shows
#   the wallpaper", "Preview" › "Apply".
# - Samsung (https://www.samsung.com/us/support/answer/ANS10001632/): "Touch and hold a Home screen, and then tap
#   Wallpaper and style", "Change wallpapers", "Tap Gallery to select one of your pictures or videos", "Done", "You'll be
#   prompted to select Lock screen or Home screen… You can select both", "Next", "Done"; "Your picture will be cropped
#   to fit the screen".
# - Both makers describe the way from an empty place on the Home screen, so the Android steps take it.
# - iPhone (the iOS 27 and iOS 26 guides, https://support.apple.com/guide/iphone/iph3d267104/ios): Settings, "Wallpaper",
#   "Add New Wallpaper", "Photos" at the top, "Add", then "Set as Wallpaper Pair" (both screens) or "Customize Home
#   Screen". The same in https://support.apple.com/102638 (2026-02-02).
# - On an iPhone the old wallpaper stays: "To select a wallpaper you already created, swipe left or right and tap the one
#   you want" (102638); touch and hold the Lock Screen, it may ask for the passcode
#   (https://support.apple.com/guide/iphone/iph4d0e6c351/ios).
# Pictures: wordless drawings, enlarged parts of screens, shared by every language (media/shared/wallpaper/);
#   the "photo" in them is a drawn dog in a meadow. open-android.svg: a finger on an empty place, then the menu line; pick-android.svg: the line that changes the
#   wallpaper, then the photos line above ready-made pictures; where-android.svg: two screens with ticks and a button;
#   look-android.svg: the locked screen and the side button, then ready-made pictures; open-iphone.svg: the Settings line,
#   then the button with a plus; pick-iphone.svg: the photos sign, then the button above the photo; pair-iphone.svg: two
#   buttons; look-iphone.svg: the locked screen, then the wallpaper gallery; lock-only.svg (question 2): the dog on the
#   locked screen only. The Android drawings follow no one maker.
# Translating: take the button names from the same pages in your language.
id: 204-photo-wallpaper
status: published
translatedFrom: {lang: lt, source: "0517ad88d8ac", practice: "f2afcb013465"}
unverified: "nobody went through the steps on a real phone: the words come from Google's, Samsung's and Apple's help pages; not seen: whether the factory picture is among the ready-made ones on Android, and where exactly an iPhone shows the Add button"
order: 474
group: device
reviewed: 2026-12-26
title: Put a family photo on your phone's screen
summary: See your own photo on your phone in place of the factory picture. Don't like it? Change it any time.
minutes: 4
recipe: how-to
level: start
teaches: [photo-wallpaper]
skills: {photo-wallpaper: Put your own photo on the phone's screen}
platforms: [android, iphone]
short:
  - Anyone who picks up your phone sees the picture on the locked screen. Don't use documents or anything private.
  - On an Android phone, hold your finger on an empty place on the Home screen and press **Wallpaper and style**.
  - On an iPhone, open **Settings**, press **Wallpaper**, then **Add New Wallpaper**.
  - Choose the photo and where to show it. It can be the locked screen, the Home screen or both.
  - Don't like it? You can change it the same way at any time.
steps:
  - title: Which photo to choose?
    kind: read
    text: Anyone who picks up your phone sees the picture on the locked screen. So don't use a document, or anything you wouldn't show a stranger.
    compare:
      - text: A dog in a meadow, taken with the phone held upright
        why: This works. The photo is upright, like the screen, and gives nothing private away.
        good: true
      - text: A wide photo with the whole family standing in a row
        why: The screen is narrow, so the sides of the photo won't fit. Some people will be missing.
        good: false
      - text: A child's ID card with a name and date of birth
        why: That is a document. Anyone could read it without unlocking the phone.
        good: false
  - title: Open the wallpaper menu
    kind: do
    only: [android]
    away: true
    text: On the Home screen, hold your finger on an empty place (1) until a menu appears. In it, press **Wallpaper and style** (2).
    image:
      src: media/shared/wallpaper/open-android.svg
      alt: 'Two Android phones. 1: a finger held on an empty place under the app icons. 2: in the menu that appeared, the line with a picture sign is outlined.'
      marked: [Wallpaper and style]
    tip: No menu? Your finger was on an app's icon. Swipe the screen sideways and find an emptier place. The same line is in Settings too. Look for “Wallpaper”.
  - title: Choose the photo
    kind: do
    only: [android]
    away: true
    text: Press **Change wallpapers** (1). Then press **Gallery**, or “Choose a photo” on a Pixel phone (2). Touch your photo. If you see “Done”, press it.
    image:
      src: media/shared/wallpaper/pick-android.svg
      alt: 'Two Android phones. 1: under small views of two screens, the line with a picture sign is outlined. 2: in the next window, above the ready-made pictures, the line with a picture sign is outlined.'
      marked: [Change wallpapers, Gallery]
    tip: Can't find the photo? Scroll down or choose another album.
  - title: Choose where to show it
    kind: do
    only: [android]
    away: true
    text: Choose the Lock screen, the Home screen or both (1). Then confirm (2). On a Samsung phone, press “Next” and “Done”. On a Pixel, press “Preview” and “Apply”.
    image:
      src: media/shared/wallpaper/where-android.svg
      alt: 'An Android phone with small views of two screens, each with a drawn dog in a meadow. 1: the two ticked boxes under them are outlined. 2: the button at the bottom is outlined.'
    tip: The Lock screen is the one you see before you unlock the phone. The Home screen is the one with your apps. Before you confirm, you can move the photo with one finger or make it bigger with two.
  - title: Look at the result
    kind: do
    only: [android]
    away: true
    text: Lock the phone with the side button, then press it again (1). Want to go back? Take the same way and choose a ready-made picture in place of your photo (2).
    image:
      src: media/shared/wallpaper/look-android.svg
      alt: 'Two Android phones. 1: the locked screen with a drawn dog, and the side button on the right outlined. 2: in the wallpaper window, four ready-made pictures are outlined.'
    tip: Can't see the photo? Perhaps you chose only the Home screen. Unlock the phone and look there.
  - title: Open the wallpaper settings
    kind: do
    only: [iphone]
    away: true
    text: Open **Settings** and press **Wallpaper** (1). Then press **Add New Wallpaper** (2).
    image:
      src: media/shared/wallpaper/open-iphone.svg
      alt: 'Two iPhones. 1: in the list of settings, the line with a picture sign is outlined. 2: under small views of two screens, the button with a plus is outlined.'
      marked: [Wallpaper, Add New Wallpaper]
      unmarked: {Settings: earlier}
    tip: Can't see “Wallpaper”? Scroll down in Settings.
  - title: Choose the photo
    kind: do
    only: [iphone]
    away: true
    text: At the top, press **Photos** (1) and touch your photo. It fills the screen. Press **Add** (2).
    image:
      src: media/shared/wallpaper/pick-iphone.svg
      alt: 'Two iPhones. 1: at the top of the wallpaper window, the first circle, with a picture sign, is outlined. 2: above the photo of a drawn dog, the button on the right is outlined.'
      marked: [Photos, Add]
    tip: The photo doesn't fit the way you want? Before you press “Add”, move it, or make it bigger with two fingers.
  - title: Choose where to show it
    kind: do
    only: [iphone]
    away: true
    text: Want the photo on both the locked screen and the Home screen? Press **Set as Wallpaper Pair** (1). For a different Home screen, press **Customize Home Screen** (2).
    image:
      src: media/shared/wallpaper/pair-iphone.svg
      alt: 'An iPhone with small views of two screens, each with a drawn dog in a meadow. Under them two buttons are outlined: 1, the upper one, blue; 2, the lower one, grey.'
      marked: [Set as Wallpaper Pair, Customize Home Screen]
    tip: The Home screen is the one with your apps. If the photo makes their icons hard to see, choose a colour or “Blur” for the Home screen.
  - title: Look at the result
    kind: do
    only: [iphone]
    away: true
    text: Lock the phone with the side button, then press it again (1). Want to go back? Hold your finger on the locked screen, swipe to the old wallpaper and touch it (2).
    image:
      src: media/shared/wallpaper/look-iphone.svg
      alt: 'Two iPhones. 1: the locked screen with a drawn dog, and the side button on the right outlined. 2: in the wallpaper gallery, the old wallpaper in the middle is outlined, with a sideways arrow under it.'
    tip: The wallpaper gallery doesn't open? Hold your finger on the locked screen once more and enter the phone's passcode.
---
You can change the picture whenever you like: a garden for summer, a snowman for winter. The photos themselves stay where they were.
