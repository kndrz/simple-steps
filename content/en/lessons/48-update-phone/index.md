---
# New topic (2026-12-24): the phone's system update, installed from Settings. Not learner text.
# Facts checked 2026-12-24:
# - Android: "Open your device's Settings app. Tap System … Software updates. Follow any steps on the screen"
#   (https://support.google.com/android/answer/7680439). Makers change the way (Samsung differs), so the tip
#   teaches the search box in Settings. The last key's words differ by maker: the text does not bold it, the
#   drawing rings it.
# - iPhone (iOS 26): "Open Settings. Tap General. Tap Software Update … tap Download and Install"; plug into power
#   and connect to Wi-Fi first (https://support.apple.com/118575). The install key reads "Update Now", "Download and
#   Install" or else by state, so the text does not bold it.
# Pictures: drawings without words, shared by every language (media/shared/update/*.svg).
id: 48-update-phone
status: published
order: 130
group: device
translatedFrom: {lang: lt, source: "ba7a0757cc50", practice: "5eea3554fbcc"}
reviewed: 2026-12-24
title: Update your phone
summary: Updates close the gaps scammers creep through. Find the update in Settings and install it.
minutes: 4
recipe: how-to
level: everyday
teaches: [update-phone]
skills: {update-phone: Update the phone system}
uses: [connect-wifi]
platforms: [android, iphone]
short:
  - Updates fix bugs and close the gaps scammers creep through.
  - Plug in the charger and connect to Wi-Fi.
  - On an Android phone, open **Settings**, **System**, **Software updates**. Not there? Type “update” in the Settings search.
  - On an iPhone, open **Settings**, **General**, **Software Update**.
  - Is there an update? Press the button that downloads and installs it. If it asks for its code, type it; if it shows one more button, press that too. It can take up to an hour.
steps:
  - title: Why it matters
    kind: read
    text: An update (an iPhone calls it Software Update) fixes bugs and closes security holes that scammers could creep through. Here you learn where to check if there is one.
    image:
      src: media/shared/update/update-idea.svg
      alt: 'A phone with a round arrow sign on its screen. Next to it, a shield with a tick.'
  - title: Find the updates
    kind: do
    only: [android]
    away: true
    text: |
      Plug in the charger and connect to Wi-Fi. Open the **Settings** app. Press **System** (1), then **Software updates** (2). Can't find **System**? Press the magnifying glass at the top and type “update”.
    image:
      src: media/shared/update/update-path-android.svg
      alt: 'Two Android phones with the settings list. 1: a ringed line near the bottom of the list. 2: on the next page, the ringed first line with a round arrow sign.'
      marked: [System, Software updates]
      unmarked: {Settings: earlier}
    tip: In the search, the first letters are enough. Press the first line that appears. Another list opened? Press **System update**.
  - title: Find the updates
    kind: do
    only: [iphone]
    away: true
    text: |
      Plug in the charger and connect to Wi-Fi. Open the **Settings** app. Press **General** (1), then **Software Update** (2).
    image:
      src: media/shared/update/update-path-iphone.svg
      alt: 'Two iPhones with the settings list. 1: a ringed line with a gear in the middle of the list. 2: on the next page, the ringed second line with a round arrow sign.'
      marked: [General, Software Update]
      unmarked: {Settings: earlier}
    tip: Can't find it? In Settings, press the search at the bottom of the screen (at the top on older iPhones). Type “update” and press the line that appears.
  - title: Install the update
    kind: do
    away: true
    text: |
      Installing can take up to an hour, so start when you have time. Press the button that downloads and installs the update (1). Asked for the phone's code? Type it. When the phone is back on, open the browser and press **Continue**.
    image:
      src: media/shared/update/update-install.svg
      alt: 'The update page on a phone, with a round arrow sign and a description. At the bottom, a dark button. On the right it is enlarged and ringed (1).'
      marked: [button]
    tip: 'It says the latest version is already installed? All good: press **Continue**. After the restart it asks for the SIM PIN? That is the SIM card''s code, not the phone''s. Three wrong tries lock the card.'
    warning: Don't turn it off or unplug the charger while it installs.
---
The phone often offers to update by itself. Say yes; the evening, on the charger, is a good time.
