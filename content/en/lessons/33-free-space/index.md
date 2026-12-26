---
# An everyday lesson: making room on a phone. Not learner text.
# Facts checked 2026-12-24:
# - Android: "Open your device's Settings app. Tap Storage. Select a category." and "If you uninstall an app and
#   need it later, you can download it again. You don't have to buy the app again if you paid for it."
#   (https://support.google.com/android/answer/7431795). The words are the system's own:
#   packages/apps/Settings, values/strings.xml (android.googlesource.com, main): settings_label "Settings",
#   storage_settings "Storage", storage_videos "Videos", storage_trash "Trash", storage_free_up_space_title
#   "Free up space", apps_dashboard_title "Apps", uninstall_text "Uninstall". Phone makers lay out the way to
#   these lines differently, so step 2 teaches the search.
# - Samsung: Settings > Device care > Storage
#   (https://www.samsung.com/uk/support/mobile-devices/why-is-my-phone-slowing-down-and-how-can-i-speed-it-up/,
#   page dated 2024-09-26). A search for "Storage" finds that line too. Apps: Settings > Apps, then the option
#   that uninstalls and a key to confirm; the phone's own apps cannot be removed (Samsung's support pages, read
#   2026-12-24).
# - Android: deleted files, photos and videos stay in the trash for 30 days and are then deleted for good:
#   https://support.google.com/files/answer/10607740 and https://support.google.com/photos/answer/6128858
#   (Android 11 and later). Samsung: "Deleted items will remain in the Bin for 30 days. After that point, they
#   will automatically be permanently deleted."
#   (https://www.samsung.com/uk/support/apps-services/the-updated-recycle-bin-feature-in-my-files-on-galaxy-devices-with-one-ui-6/,
#   page dated 2026-11-12). Other makers' file apps may delete at once, so the step asks for a video that is
#   no longer needed, and the Android text says "usually".
# - iPhone: "Open Settings. Tap General. Tap [device] Storage"; on an app's page "Offload the app" or "Delete the
#   app"; "remove some content, such as videos and apps" (https://support.apple.com/108429). Deleted photos and
#   videos stay in the Recently Deleted album for 30 days; Collections is at the bottom of Photos
#   (https://support.apple.com/104967, page dated 2026-12-21). The words are those of iOS 26.7.1
#   (applelocalization.com): "Settings", "General", "iPhone Storage" (GeneralSettingsUI), "Delete App",
#   "Offload App" (StorageSettings.bundle), "Photos", "Collections", "Media Types", "Videos", "Recently Deleted"
#   (PhotosUICore), "Delete Video" (PhotoLibraryServices).
# - The trash on the Storage page (step 5, Android): storage_trash "Trash", storage_trash_dialog_title "Empty
#   trash?", storage_trash_dialog_confirm "Empty trash" (the same strings.xml). Samsung: "Settings > Device care >
#   Storage management > Recycle bin" (the same Samsung page about the bin; Samsung Canada says "Trash"), so the tip names both. Makers name it differently, and on
#   some phones the line opens a list of deleted files, not a window: the tip says both in plain words.
# - iPhone (step 5): the Recently Deleted album is at the bottom of Collections ("Scroll down, then tap the
#   Recently Deleted album under Utilities"), it opens with Face ID or Touch ID, and what is deleted from it does
#   not come back (https://support.apple.com/104967). The way through Settings comes from the system's strings
#   (iOS 26.7.1, applelocalization.com, PhotosUIPrivate): "“Recently Deleted” Album", the key "Empty", the
#   confirmation "Delete From This iPhone". Apple has no help page for that way, so the tip gives the way through
#   the Photos app.
# - Nobody has tried these steps on a real phone yet: the words come from the systems' strings, the order from
#   the makers' pages.
# Every picture is a drawing without words, shared by all languages (media/shared/basics/).
# Translating: write the names in bold as your language's phones show them (the two sources above have them).
id: 33-free-space
status: published
translatedFrom: {lang: lt, source: "12e1307ab71f", practice: "92ab88716d47"}
order: 190
group: device
reviewed: 2026-12-24
title: Free up space on your phone
summary: Does your phone say it has no space left? See what takes the most and delete the biggest things.
minutes: 5
recipe: how-to
level: everyday
teaches: [free-space]
platforms: [android, iphone]
short:
  - On an Android phone, open **Settings** and search for **Storage**.
  - On an iPhone, open **Settings**, **General**, then **iPhone Storage**.
  - First delete long videos you no longer need.
  - Then remove apps and games you have not opened for a long time.
  - Need space right away? Empty the trash. After that, nothing in it comes back.
explain:
  diagram: before-after
  before: [{show: package, many: true}, package]
  after: [package]
  alt: A pile of boxes and one more box, an arrow, and the one box that is left.
  lines:
    - Your phone's storage is like a storeroom. When it is full, a new thing has no place.
    - Videos and apps are the big boxes. Carry a few out and there is room again.
    - One photo is a small thing. Delete ten and you free almost no room.
steps:
  - title: What to delete first?
    kind: read
    text: Your phone has no space left. Some things take far more space than others. What is worth deleting?
    compare:
      - text: A ten-minute video you no longer watch.
        why: Long videos take a lot of space. Start with them.
        good: true
      - text: A game you have not opened since summer.
        why: Games and apps can be big. You can download one again if you need it.
        good: true
      - text: Ten photos.
        why: Photos are small. Delete ten and you will not see a difference.
        good: false
  - title: See what takes the space
    kind: do
    only: [android]
    away: true
    text: |
      Open **Settings**. At the top, press the search box with a magnifying glass (1). Type **Storage** and press the line **Storage** that it finds (2).

      You see how much space the videos, photos and apps take.
    image:
      src: media/shared/basics/settings-search.svg
      alt: Two Android phones. 1 is the search box with a magnifying glass, circled at the top of Settings. 2 is the first line found after a word is typed, circled.
      marked: [Storage]
      unmarked: {Settings: earlier}
    tip: 'You find Settings on the home screen or in the list of all apps: its icon is a gear. The search found nothing? On a Samsung phone the **Storage** line is under **Device care**.'
  - title: See what takes the space
    kind: do
    only: [iphone]
    away: true
    text: |
      Open **Settings**. Press **General** (1), then **iPhone Storage** (2).

      You see how much space each app takes. Your videos and photos are in the line “Photos”.
    image:
      src: media/shared/basics/storage-iphone.svg
      alt: Two iPhones. 1 is the line with a gear, circled in Settings. 2 is the third line, circled on the page that opens.
      marked: [General, iPhone Storage]
      unmarked: {Settings: earlier}
    tip: 'The list does not come up at once: the phone counts for a few seconds.'
  - title: Delete long videos
    kind: do
    only: [android]
    away: true
    text: On the Storage page, press **Videos** (1). Hold your finger on a long video you no longer need (2). Press the trash can (3) and confirm.
    image:
      src: media/shared/basics/storage-videos-android.svg
      alt: 'Two Android phones. Left: 1 is the line with a film strip and the longest bar, circled in the storage list. Right, the videos: 2 is a finger on the video of 14:35, 3 the trash can at the top.'
      marked: [Videos]
    tip: Deleted one by mistake? It is still in the trash, and you can get it back. Lost the Storage page? Open **Settings** again and search for **Storage**.
  - title: Delete long videos
    kind: do
    only: [iphone]
    away: true
    text: In the **Photos** app, press **Collections** (1), then **Videos** (2). Open a long video you no longer need, press the trash can (3) and confirm.
    image:
      src: media/shared/basics/storage-videos-iphone.svg
      alt: 'Two iPhones. On the left, the Photos app: 1 is the middle sign at the bottom, 2 the line with a film strip, both circled. On the right, an open video of 14:35: 3 is the trash can at the bottom.'
      marked: [Collections, Videos]
      unmarked: {Photos: earlier}
    tip: No **Videos** line? In **Collections**, scroll down to **Media Types**. Deleted one by mistake? You can still get it back from the album “Recently Deleted”.
  - title: Remove an app you do not use
    kind: do
    only: [android]
    away: true
    text: |
      Open **Settings** again and press **Apps** (1). In the list, open an app or game you have not opened for a long time. Press **Uninstall** (2) and confirm.
    image:
      src: media/shared/basics/apps-remove-android.svg
      alt: 'Two Android phones. On the left, 1 is the line with four small squares, circled in Settings. On the right, the page of an app: 2 is the middle button with a trash can, circled.'
      marked: [Apps, Uninstall]
      unmarked: {Settings: earlier}
    tip: 'No **Uninstall** button? It is the phone''s own app: leave it. You can download the others again, but anything kept only in the app is gone, such as game progress.'
    warning: Keep your bank's app and the app you confirm sign-ins with. Without them you can't get into your bank.
    sensitive: false
  - title: Remove an app you do not use
    kind: do
    only: [iphone]
    away: true
    text: |
      Open **Settings**, **General**, **iPhone Storage** again. In the list, press an app or game you have not opened for a long time (1). Then press **Delete App** (2) and confirm.
    image:
      src: media/shared/basics/apps-remove-iphone.svg
      alt: 'Two iPhones. On the left, 1 is the second app, circled in the storage list. On the right, its page: 2 is the lower of the two lines under the size of the app, circled.'
      marked: [Delete App]
      unmarked: {Settings: earlier, General: earlier, iPhone Storage: earlier}
    tip: You can download a deleted app again from the App Store. But anything kept only in the app is gone, such as game progress.
    warning: Keep your bank's app and the app you confirm sign-ins with. Without them you can't get into your bank.
    sensitive: false
  - title: Empty the trash
    kind: do
    only: [android]
    away: true
    text: Need space right away? Open **Settings** and **Storage** again. Press **Trash** (1), then **Empty trash** (2). After that, nothing in the trash comes back.
    image:
      src: media/shared/basics/storage-trash-android.svg
      alt: 'Two Android phones. On the left, 1 is the bottom line with a trash can, circled in the storage list. On the right, a window open over the dimmed page: 2 is its right button, circled.'
      marked: [Trash, Empty trash]
      unmarked: {Settings: earlier, Storage: earlier}
    tip: 'Enough space already? Skip this step: the videos usually go by themselves after 30 days. A list of deleted files opened? Select them all and delete them. On a Samsung phone the line can be called “Recycle bin” or “Trash”.'
  - title: Empty the trash
    kind: do
    only: [iphone]
    away: true
    text: Need space right away? Open **Settings**, **General**, **iPhone Storage** and press **Photos** (1). Next to “Recently Deleted”, press **Empty** (2) and confirm. After that, nothing in that album comes back.
    image:
      src: media/shared/basics/storage-trash-iphone.svg
      alt: 'Two iPhones. On the left, 1 is the first app, with a picture sign, circled in the storage list. On the right, its page: 2 is the small button on the right of a card, circled.'
      marked: [Photos, Empty]
      unmarked: {Settings: earlier, General: earlier, iPhone Storage: earlier}
    tip: 'Enough space already? Skip this step: the videos go by themselves after 30 days. No such line? The album **Recently Deleted** is at the bottom of **Collections** in the Photos app.'
---
You don't need paid storage or “cleaner” apps for this: the phone's own settings are enough.

When the space runs out again, do the same: videos first, then apps.
