# On-screen words: the glossary

The words a phone, one of its built-in apps or a website shows, as a lesson names them in **bold**. Each row
has the Lithuanian and English label, where it appears, the system version, a source and a
confidence level. Lesson builders and reviewers check here first. If a label is missing, look it
up with the sources below, add a row, and cite it in the lesson's front-matter comment.

The rule this serves: "Button names in the text are what that language's screen shows"
([LESSONS.md](LESSONS.md), translator checklist). A fork adds its own language's column and
sources. The method stays the same.

Last checked: 2026-12-25.

## Confidence

| Level | Meaning |
|---|---|
| **high** | Read from the system's own string files for that version (iOS: [applelocalization.com](https://applelocalization.com), a third-party index, but what it shows is the iOS build's own strings, by bundle and key, so anyone can look a row up again; AOSP: `values-lt/strings.xml` on android.googlesource.com). Or the maker's help page in that language names it for current devices. |
| **medium** | The maker's help page names it, but the page is older or gives no system version, or the label can change from one maker to another. Fine to use. Keep the step teaching the place as well as the word. |
| **low** | Only a reviewer's memory or a third-party site. Never use it alone in a step: teach the place or the icon instead, and list it under [Still to check](#still-to-check). |

Nothing here has been checked on a real Lithuanian phone yet. A row checked on a device says so in
its source.

## Traps: words that look alike

- **Battery saving.** iPhone: **Energijos taupymo režimas** ("taupymo"). Google Android:
  **Akumuliatoriaus tausojimo priemonė** ("tausojimo"). Samsung: **Energijos taupymas**. The three
  words don't swap: someone who types "tausojimo" on an iPhone or a Samsung finds nothing.
- **Ring and call volume.** Google's Lithuanian help calls both the ring slider and the in-call slider
  **Skambučio garsumas** (en: Ring volume, Call volume). Lesson 154 names the ring slider by its bell.
- **Touchpad.** Microsoft's and Apple's Lithuanian help say **jutiklinis pultas** ("Jutiklinio pulto gestai",
  [Windows touch gestures, lt](https://support.microsoft.com/lt-lt/windows/-windows-lietimo-gestai-a9d28305-4818-a5df-4e2b-e5590f850741);
  "Jutiklinis pultas", [MacBook Air guide, lt](https://support.apple.com/lt-lt/guide/macbook-air/apdbd44531c5/2026/mac/26)).
  Lessons say **jutiklinis pultas** in their own words. Never write "jutiklinė planšetė" (on this site a
  planšetė is a tablet) or "jutiklinis kilimėlis" (a shop word), except when quoting a menu: the Windows
  settings page is **Jutiklinė dalis**, and Chromebook's is **Žymeklis ir jutiklinė planšetė** (lesson 107).
- **Contact.** Apple says **adresatas** (**Sukurti naują adresatą**, **Blokuoti adresatą**).
  Google says **kontaktas** (**Kurti naują kontaktą**). Samsung says **adresatas**.
- **Alarm.** Google Clock's tab is **Signalas**. iPhone Clock's tab is **Žadintuvas**.
- **Battery.** **Akumuliatorius** on Google, iPhone and Samsung (Samsung, 2026). An older Samsung
  page says **Baterija**.
- **Brightness.** Google and iPhone: **šviesumas** (**Šviesumo lygis**, **Ekranas ir šviesumas**).
  Samsung: **ryškumas** (**Prisitaikantis ryškumas**). A search for one word doesn't find the
  other (lesson 134).
- **Trash.** Google Settings: **Šiukšliadėžė**. Samsung: **Šiukšlinė**.
- **Block on iPhone.** iOS 26 uses **Blokuoti adresatą** both for a saved contact and for an
  unknown caller. The confirm button says the same. The older "Blokuoti šį skambintoją" is gone.
- **Fingerprint on Android.** Google's Lithuanian calls the setting **Piršto atspaudas**, but other screens of
  the same setup say **kontrolinis kodas** ("Pridėti kontrolinį kodą" is Add fingerprint:
  [Motorola lt help](https://help.motorola.com/hc/3516/15/global/lt-lt/CGT1602100803.html); Google's Pixel page
  uses both words). Samsung says **Pirštų atspaudai**. Lesson 87 searches Settings for „piršt“, which finds
  both setting names, and its tip says that „kontrolinis kodas“ is the fingerprint.
- **Data roaming.** Google Android: **Tarptinklinis duomenų ryšys**. iPhone: **Duomenų tarptinklinis
  ryšys** (the same words, the other way round). Samsung: **Tarptinklinis duomenų siuntimas**. On
  Android, a search for "tarptinkl" fits both makers (lesson 139).
- **Brand names in Lithuanian labels keep their quotes.** iOS writes **„Face ID“ ir prieigos kodas**
  and **„iPhone“ saugykla**, not "Face ID ir prieigos kodas".

## iPhone (iOS 26.7.1, Lithuanian)

Source for every row unless noted: applelocalization.com, iOS 26.7.1 (build 23H30), bundle and key
given so anyone can look it up again (`/api/ios/26/search?q=<key or text>&l=Lithuanian&b=<bundle>`).

| lt | en | Where | Bundle · key | Confidence |
|---|---|---|---|---|
| Nustatymai | Settings | app name | Preferences.app | high |
| Bendrieji | General | Settings | GeneralSettingsUI | high |
| „iPhone“ saugykla | iPhone Storage | Settings › General | GeneralSettingsUI | high |
| Trinti programą | Delete App | Storage › app page | StorageSettings.bundle | high |
| Iškelti programą | Offload App | Storage › app page | StorageSettings.bundle | high |
| Pašalinti programą | Remove App | Home Screen, hold an icon | SpringBoardHome | high |
| Ekranas ir šviesumas | Display & Brightness | Settings | (see lesson 27) | high |
| Automatinis užrakinimas | Auto-Lock | Settings › Display & Brightness (lesson 91) | DisplayAndBrightnessSettings.framework · AUTOLOCK; the last choice Niekada (Never) · NEVER | high |
| Teksto dydis | Text Size | Display & Brightness | (see lesson 27) | high |
| Prieinamumas | Accessibility | Settings | (see lesson 27) | high |
| Ekranas ir teksto dydis | Display & Text Size | Accessibility | (see lesson 27) | high |
| Padidintas tekstas | Larger Text | Display & Text Size | (see lesson 27) | high |
| Didesni prieinamumo dydžiai | Larger Accessibility Sizes | Larger Text | (see lesson 27) | high |
| Akumuliatorius | Battery | Settings | Preferences.app · Battery | high |
| Energijos režimas | Power Mode | Settings › Battery (newer iPhones) | BatteryUsageUI.bundle · POWER_MODE_TITLE | high |
| Energijos taupymo režimas | Low Power Mode | Settings › Battery (switch) | BatteryUsageUI.bundle · LOW_POWER_MODE, BATTERY_SAVER_MODE | high |
| Energijos taupymas | Low Power Mode | Control Center tile | LowPowerModule.bundle · CONTROL_CENTER_TITLE | high |
| Garsai ir haptika · Keisti mygtukais | Sounds & Haptics · Change with Buttons | Settings; the switch under the ringtone volume slider (lesson 154) | [Apple lt guide iph07c867f28](https://support.apple.com/lt-lt/guide/iphone/iph07c867f28/ios) (iOS 27) | medium |
| režimas „Tylusis“ (tylusis režimas) | Silent Mode | Settings › Sounds & Haptics, the switch on top; Control Center (lessons 50, 154) | [Apple lt guide iph81c7fd7d1](https://support.apple.com/lt-lt/guide/iphone/iph81c7fd7d1/ios) (iOS 27) names the mode, not the switch's own label: lessons describe it in small letters | medium |
| „Face ID“ ir prieigos kodas | Face ID & Passcode | Settings | Preferences.app | high |
| „Touch ID“ ir prieigos kodas | Touch ID & Passcode | Settings (Home button models) | Preferences.app | high |
| Įjungti prieigos kodą | Turn Passcode On | Face ID & Passcode | PasscodeAndBiometricsSettings.framework · PASSCODE_ON | high |
| Nustatyti „Face ID“ | Set Up Face ID | Settings › Face ID & Passcode (lesson 87) | PasscodeAndBiometricsSettings.framework · SET_UP_FACE_ID | high |
| Įtraukti piršto atspaudą… | Add a Fingerprint… | Settings › Touch ID & Passcode (lesson 87) | PasscodeAndBiometricsSettings.framework · ADD_FINGERPRINT | high |
| Pradėti | Get Started | Face ID setup, first screen (lesson 87) | [Apple lt guide](https://support.apple.com/lt-lt/guide/iphone/iph6d162927a/ios) (its picture description) | medium |
| Žibintuvėlis | Flashlight | Control Center, Lock Screen | ControlCenterUIKit.axbundle, FlashlightModule.axbundle | high |
| Laikrodis | Clock | app name | MobileTimer.app · CFBundleDisplayName | high |
| Žadintuvas | Alarm | Clock tab | MobileTimer.axbundle · alarm.selected | high |
| Sukurti naują adresatą | Create New Contact | Phone › number › ⓘ | MobilePhone.app · CREATE_NEW_CONTACT | high |
| Blokuoti adresatą | Block Contact / Block Caller | Phone › ⓘ, and its confirm | ContactsUI.framework · BLOCK_CALLER, BLOCK_THIS_CALLER, CARD_ACTION_BLOCK_CONTACT | high |
| Kopijuoti · Įklijuoti | Copy · Paste | text menu (hold a finger on text) | UIKitCore.framework (see lesson 25); UIKit.axbundle · paste.keyboard.key | high |
| Visi skirtukai | Tabs | Safari toolbar, the two-squares key | MobileSafari.framework · Tabs | high |
| Ieškoti puslapyje | Find on Page | Safari, Share sheet (the older way; iOS 26 also has a page-and-magnifier button in the Page menu, which [Apple's lt guide](https://support.apple.com/lt-lt/guide/iphone/iph6297b394b/ios) names only by its picture, so lesson 92 names it by look) | SafariServices.framework · Find on Page | high |
| Nuotraukos | Photos | app name | PhotosUICore | high |
| Kolekcijos | Collections | Photos, bottom | PhotosUICore | high |
| Medijos tipai | Media Types | Photos › Collections | PhotosUICore | high |
| Vaizdo įrašai | Videos | Media Types | PhotosUICore | high |
| Neseniai ištrinta | Recently Deleted | Collections › Utilities | PhotosUICore | high |
| Išsaugoti programoje „Nuotraukos“ | Save to Photos | full-screen screenshot | (see lesson 31) | high |
| Prenumeratos | Subscriptions | Settings › your name (lesson 90) | AppleAccountIntents.appex · Subscriptions (an App Intents name; the Settings row itself not looked up) | medium |
| Sinchronizuoti šį „iPhone“ | Sync this iPhone | Settings › your name › iCloud › Photos | [Apple lt guide](https://support.apple.com/lt-lt/guide/iphone/iph961b96c4d/ios) | high |
| Wi-Fi | Wi-Fi | Settings | [Apple lt guide](https://support.apple.com/lt-lt/guide/iphone/iphd1cf4268/ios) | high |
| Slaptažodžiai › Wi-Fi › Rodyti tinklo QR kodą · Bendrinti slaptažodį | Passwords › Wi-Fi › Show Network QR Code · Share Password | Passwords app (lesson 109) | [Apple lt guide iph96e6aa9bb](https://support.apple.com/lt-lt/guide/iphone/iph96e6aa9bb/ios), read 2026-12-26 | medium |
| paieškos laukas (no word: a magnifier) | search field | Settings: at the bottom on iOS 27, at the top on iOS 26 (lesson 134) | [Apple lt guide iph079e1fe9d](https://support.apple.com/lt-lt/guide/iphone/iph079e1fe9d/ios) | medium |
| Programos › Telefonas | Apps › Phone | Settings (lesson 121: your number is the top line) | [Apple lt guide iph6e5e72b79](https://support.apple.com/lt-lt/guide/iphone/iph6e5e72b79/ios) | high |
| Gauti | Get | App Store, free app | AppStoreKit | high |
| Atidaryti | Open | App Store, installed app | AppStoreKit | high |
| Reklama | Ad | App Store, paid placement | AppStoreKit | high |
| Maršruto nurodymai | Directions | Maps | [Apple lt guide](https://support.apple.com/lt-lt/guide/iphone/ipha84a94043/26/ios/26) | medium |
| Asmeninis interneto prieigos taškas | Personal Hotspot | Settings › Cellular (Mobilusis ryšys) | SettingsCellularAppIntentsExtension · CELLULAR_SETTINGS_PERSONAL_HOTSPOT_PATH | high |
| Mobilusis ryšys › Mobiliojo ryšio duomenų parinktys › Duomenų tarptinklinis ryšys | Cellular › Cellular Data Options › Data Roaming | Settings (lesson 139) | [Apple lt guide iph3dd5f213](https://support.apple.com/lt-lt/guide/iphone/iph3dd5f213/ios) | medium |
| Valdymo centras · Fiksuoti orientaciją (red when locked) | Control Center · Portrait Orientation Lock | swipe down from the top-right corner (lesson 93) | [Apple lt guide iph3badf94ec](https://support.apple.com/lt-lt/guide/iphone/iph3badf94ec/ios) | medium |
| Valdymo centras · Lėktuvo režimas (no word on the button: a plane) | Control Center · Airplane Mode | swipe down from the top-right corner, top-left group (lesson 124) | [Apple lt guide iph59095ec58](https://support.apple.com/lt-lt/guide/iphone/iph59095ec58/ios) | medium |
| „Wi-Fi“ viešosios interneto prieigos taškas · Mobilioji saitvietė ir siejimas › Mobilioji saitavietė | Hotspot & tethering · Mobile Hotspot and Tethering › Mobile Hotspot | Android settings; Samsung (lesson 85) | [Android help 9059108](https://support.google.com/android/answer/9059108?hl=lt) · [samsung.com/lt](https://www.samsung.com/lt/support/mobile-devices/mobilioji-saitaviete/) | medium |

## Android: Google's apps and AOSP (Lithuanian)

Google's help pages read with `hl=lt`. Settings words also come from AOSP
`packages/apps/Settings/res/values-lt/strings.xml`. Other makers can rename the path to a setting,
so a step teaches the Settings search (magnifier) and gives the word to type.

| lt | en | Where | Source | Confidence |
|---|---|---|---|---|
| Nustatymai | Settings | app name | AOSP `settings_label` | high |
| Ekranas | Display | Settings | AOSP `display_settings` | high |
| Ekranas ir palietimas › Ekrano skirtasis laikas | Display & touch › Screen timeout | Pixel settings (lesson 91) | [Pixel help 2818748](https://support.google.com/pixelphone/answer/2818748?hl=lt) (the same page also says „Ekranas ir palietimo funkcija“, so lesson 91 searches for „skirtasis“) | medium |
| Žiūrėjimas į ekraną | Screen attention | Pixel › Screen timeout (lesson 91 tip) | [Pixel help 2818748](https://support.google.com/pixelphone/answer/2818748?hl=lt) | high |
| Šrifto dydis | Font size | Settings › Display | AOSP `title_font_size`; [help 11183305](https://support.google.com/accessibility/android/answer/11183305?hl=lt) | high |
| Šviesumo lygis · Prisitaikantis šviesumas | Brightness level · Adaptive brightness | Pixel, Settings › Ekranas ir palietimo funkcija (the same help page also says Ekranas ir lietimas; lesson 134) | [Pixel help 6111557](https://support.google.com/pixelphone/answer/6111557?hl=lt) | medium |
| Saugykla | Storage | Settings | AOSP `storage_settings`; [help 7431795](https://support.google.com/android/answer/7431795?hl=lt) | high |
| Vaizdo įrašai | Videos | Settings › Storage | AOSP `storage_videos` | high |
| Šiukšliadėžė | Trash | Settings › Storage | AOSP `storage_trash` | high |
| Išvalyti šiukšliadėžę | Empty trash | Trash dialog | AOSP `storage_trash_dialog_confirm` | high |
| Programos | Apps | Settings | AOSP `apps_dashboard_title` | high |
| Apie telefoną · SIM būsena | About phone · SIM status | Settings, at the bottom of the list (lesson 121: your number) | [Pixel help 10402530](https://support.google.com/pixelphone/answer/10402530?hl=lt) | high |
| Pašalinti | Uninstall | app page | AOSP `uninstall_text`; [Play help 13627402](https://support.google.com/googleplay/answer/13627402?hl=lt) | high |
| Akumuliatorius | Battery | Settings | [help 7664692](https://support.google.com/android/answer/7664692?hl=lt) | high |
| Akumuliatoriaus tausojimo priemonė | Battery Saver | Settings › Battery | [help 7664692](https://support.google.com/android/answer/7664692?hl=lt) (Android 13+) | high |
| Kopijuoti · Įklijuoti | Copy · Paste | text menu (hold a finger on text) | AOSP frameworks/base `copy`, `paste` (see lesson 25) | high |
| Ekrano kopija | Screenshot | power-button menu | AOSP frameworks/base `global_action_screenshot` | high |
| Garsas ir vibravimas · Daugiau (the three dots by the volume slider) | Sound & vibration · More | Settings; the volume panel (lesson 154) | [help 9082609](https://support.google.com/android/answer/9082609?hl=lt) | medium |
| „Play“ parduotuvė | Play Store | app name | [Play help 190860](https://support.google.com/googleplay/answer/190860?hl=lt) | high |
| Įdiegti | Install | Play Store app page | [Play help 113409](https://support.google.com/googleplay/answer/113409?hl=lt) | high |
| Mokėjimai ir prenumeratos | Payments & subscriptions | Play Store › your picture (lesson 90) | [Play help 9281767](https://support.google.com/googleplay/answer/9281767?hl=lt) | high |
| Atšaukti prenumeratą | Cancel subscription | Play Store › a subscription (lesson 90) | [Play help 7018481](https://support.google.com/googleplay/answer/7018481?hl=lt) | high |
| Prenumeruoti iš naujo | Resubscribe | Play Store › a cancelled subscription (lesson 90 tip) | [Play help 7018481](https://support.google.com/googleplay/answer/7018481?hl=lt) | high |
| Telefonas | Phone | Google Phone app | [Phone help 6325463](https://support.google.com/phoneapp/answer/6325463?hl=lt) ("Telefono programą") | high |
| Skambučių istorija | Call history | Google Phone tab (icon alt "Naujausi") | [Phone help 6325463](https://support.google.com/phoneapp/answer/6325463?hl=lt) | high |
| Blokuoti / pranešti apie šlamštą | Block / report spam | Google Phone › a call | [Phone help 6325463](https://support.google.com/phoneapp/answer/6325463?hl=lt) | high |
| Kurti naują kontaktą | Create new contact | Google Phone › a number | [Phone help 2811854](https://support.google.com/phoneapp/answer/2811854?hl=lt) | high |
| Pridėti prie kontakto | Add to a contact | Google Phone › a number | [Phone help 2811854](https://support.google.com/phoneapp/answer/2811854?hl=lt) | high |
| Pridėti (+) · Išsaugoti | Create contact · Save | Google Contacts app | [Contacts help 1069522](https://support.google.com/contacts/answer/1069522?hl=lt&co=GENIE.Platform%3DAndroid) | high |
| Laikrodis | Clock | Google Clock app | [Clock help 2840926](https://support.google.com/clock/answer/2840926?hl=lt) ("Laikrodžio programą") | high |
| Signalas | Alarm | Google Clock tab | [Clock help 2840926](https://support.google.com/clock/answer/2840926?hl=lt) | high |
| Pridėti · Gerai | Add · OK | Google Clock, new alarm | [Clock help 2840926](https://support.google.com/clock/answer/2840926?hl=lt) | high |
| Nuotraukų nustatymai · Atsarginė kopija | Photos settings · Backup | Google Photos › profile picture | [Photos help 6193313](https://support.google.com/photos/answer/6193313?hl=lt) | high |
| Nuorodos | Directions | Google Maps, place card | [Maps help 144339](https://support.google.com/maps/answer/144339?hl=lt&co=GENIE.Platform%3DAndroid) | medium |
| Pradėti · Uždaryti | Start · Exit | Google Maps navigation | [Maps help 3273406](https://support.google.com/maps/answer/3273406?hl=lt&co=GENIE.Platform%3DAndroid) | medium |
| Tinklas ir internetas › Internetas · Prisijungti | Network & internet › Internet · Connect | Settings, Wi-Fi | [help 9075847](https://support.google.com/android/answer/9075847?hl=lt) | medium |
| Įspėjimas dėl duomenų ir riba | Data warning & limit | Pixel, Settings › SIM cards (lesson 84) | [Pixel help 2819524](https://support.google.com/pixelphone/answer/2819524?hl=lt) | medium |
| Tinklas ir internetas › SIM kortelės › (jūsų SIM) › Tarptinklinis duomenų ryšys | Network & internet › SIMs › (your SIM) › Roaming | Pixel settings (lesson 139) | [Pixel help 2926415](https://support.google.com/pixelphone/answer/2926415?hl=lt) | medium |
| Ryšiai › Duomenų naudojimas › Mobiliųjų duomenų naudojimas | Connections › Data usage › Mobile data usage | Samsung settings (lesson 84) | [samsung.com/lt, mobile data limit](https://www.samsung.com/lt/support/mobile-devices/kaip-nustatyti-mobiliuju-duomenu-limita/) | medium |
| Ieškoti pašte | Search in mail | Gmail app, the box at the top (Android and iPhone; lesson 114) | [Gmail help 6593](https://support.google.com/mail/answer/6593?hl=lt&co=GENIE.Platform%3DAndroid) | medium |
| Sauga ir privatumas › Įrenginio atrakinimas › Piršto atspaudas | Security & privacy › Device unlock › Fingerprint Unlock | Pixel settings (lesson 87) | [Pixel help 6285273](https://support.google.com/pixelphone/answer/6285273?hl=lt) | medium |
| Atsakyti · Atsakyti visiems · Persiųsti | Reply · Reply all · Forward | Gmail, under an open email (Android, iPhone and the web; lesson 116) | [Gmail help 6585](https://support.google.com/mail/answer/6585?hl=lt&co=GENIE.Platform%3DAndroid), [help 15162918](https://support.google.com/mail/answer/15162918?hl=lt&co=GENIE.Platform%3DAndroid) | medium |
| Lėktuvo režimas | Airplane mode | Quick Settings; Settings › Tinklas ir internetas (lesson 124) | [Pixel help 2819583](https://support.google.com/pixelphone/answer/2819583?hl=lt) · [Android help 2651367](https://support.google.com/android/answer/2651367?hl=lt) | medium |

## Samsung (One UI, Lithuanian)

Samsung's Lithuanian help pages (samsung.com/lt/support). They rarely give the One UI version, so
a row is **medium** unless the page gives its One UI version. Samsung's apps aren't Google's: the Phone, Contacts and Clock words
differ.

| lt | en | Where | Source | Confidence |
|---|---|---|---|---|
| Nustatymai › Įrenginio priežiūra › Saugykla | Settings › Device care › Storage | Settings | [Samsung lt, 2024-10-01](https://www.samsung.com/lt/support/mobile-devices/why-is-my-phone-slowing-down-and-how-can-i-speed-it-up/) | medium |
| Nustatymai › Įrenginio priežiūra › Akumuliatorius › Energijos taupymas (switch) | Settings › Device care › Battery › Power saving | Settings | [Samsung lt, 2026-06-15](https://www.samsung.com/lt/support/mobile-devices/patarimai-kaip-maksimaliai-isnaudoti-samsung-galaxy-telefono-akumuliatoriu/) | medium |
| Nustatymai › Baterija | Settings › Battery | Settings (older wording) | [Samsung lt, 2025-11-26](https://www.samsung.com/lt/support/mobile-devices/kaip-pailginti-baterijos-veikimo-laika-su-energijos-taupymo-rezimu/) | medium (the 2026 page says Akumuliatorius) |
| Nustatymai › Ekranas › Prisitaikantis ryškumas (ryškumas, not šviesumas) | Settings › Display › Adaptive brightness | Settings (lesson 134) | [Samsung lt, 2022-06-13](https://www.samsung.com/lt/support/mobile-devices/kaip-padidinti-ekrano-ryskuma-s22-serijos-telefone/) | medium (old page) |
| Greitasis skydelis: swipe down from the top-right corner · Redaguoti · Atlikta | Quick panel · Edit · Done | One UI 8.5 | [Samsung lt, 2026-03-13](https://www.samsung.com/lt/support/mobile-devices/how-to-customize-the-quick-panel-on-the-samsung-galaxy-s26-series/) | high (version given) |
| Žibintuvėlis | Flashlight | side-button option (the same word as the tile) | [Samsung lt, 2025-09-01](https://www.samsung.com/lt/support/mobile-devices/how-to-customize-the-side-button-with-new-features-on-your-galaxy-phone-and-tablet/) | medium |
| Biometriniai duomenys ir sauga › Pirštų atspaudai · Tęsti | Biometrics and security › Fingerprints · Continue | Settings, Galaxy S22 (lesson 87) | [Samsung lt, Galaxy S22](https://www.samsung.com/lt/support/mobile-devices/how-to-use-and-set-up-fingerprint-recognition-to-unlock-the-galaxy-s22-series/) | medium |
| Šiukšlinė · Atkurti · Trinti · Išvalyti | Recycle bin · Restore · Delete · Empty | My Files, Gallery; Nustatymai › Įrenginio priežiūra › Saugykla › Šiukšlinė | [Samsung lt, One UI 6, 2024-01-22](https://www.samsung.com/lt/support/apps-services/atnaujinta-mano-failu-siukslines-funkcija-galaxy-irenginiuose-kuriuose-idiegta-one-ui-6) | high (version given) |
| Nustatymai › Garsai ir vibracija | Settings › Sounds and vibration | Settings (lesson 154) | [Samsung lt, 2022-12-14](https://www.samsung.com/lt/support/mobile-devices/kaip-nustatyti-samsung-telefone-saugoma-garso-faila-kaip-skambejimo-garsa) | medium |
| Telefonas › Naujausi › Informacija › Blokuoti | Phone › Recents › Details › Block | Samsung Phone | [Samsung lt, 2022-12-14](https://www.samsung.com/lt/support/mobile-devices/kaip-uzblokuoti-ir-atblokuoti-adresatus-samsung-ismaniajame-telefone/) | medium (old page) |
| Adresatai › Daugiau › Blokuoti adresatą | Contacts › More › Block contact | Samsung Contacts | same page | medium (old page) |
| Nustatymai › Programos · Pašalinti · Gerai | Settings › Apps · Uninstall · OK | Settings | [Samsung lt, 2021-12-16](https://www.samsung.com/lt/support/mobile-devices/kaip-tvarkyti-programas-jusu-galaxy-ismaniajame-telefone/) | medium (old page) |
| Nustatymai › Ryšiai › Mobilieji tinklai › Tarptinklinis duomenų siuntimas | Settings › Connections › Mobile networks › Data roaming | Settings (lesson 139) | [Samsung lt, 2023-08-10](https://www.samsung.com/lt/support/mobile-devices/kaip-ijungti-tarptinklini-duomenu-rysi-samsung-telefone/) | medium (old page) |
| Automatinis pasukimas (blue when on) · Portreto režimas · Gulsčiasis režimas (when off) | Auto rotate · Portrait · Landscape | Quick panel tile (lesson 93) | [Samsung lt](https://www.samsung.com/lt/support/mobile-devices/ka-daryti-jei-nepasisuka-telefono-ekranas/) | medium |
| Lėktuvo režimas įjungtas (status bar icon) · Nustatymai › Ryšiai › Lėktuvo režimas | Airplane mode on · Settings › Connections › Airplane mode | status bar; Settings (lesson 124) | [Samsung lt icons, 2026-05-19](https://www.samsung.com/lt/support/mobile-devices/ka-reiskia-skirtingos-samsung-telefono-indikatoriu-piktogramos/) · [Android help 2651367](https://support.google.com/android/answer/2651367?hl=lt) | medium |

## Computers (Lithuanian)

Windows and ChromeOS have Lithuanian menus; macOS has none, so lessons name a Mac's words in English
(Downloads, Trash, Put Back).

| lt | en | Where | Source | Confidence |
|---|---|---|---|---|
| Failai (the help page: „Failų programa“) · Mano failai · Atsisiuntimai | Files · My files · Downloads | ChromeOS, the Files app, opened from the launcher (lessons 53, 105) | [Chromebook help 1700055](https://support.google.com/chromebook/answer/1700055?hl=lt) (read 2026-12-26); the launcher's „Failai“ follows from „Failų programa“, not seen on a real screen | medium |
| Šiukšliadėžė · Atkurti iš šiukšliadėžės · Perkelti į šiukšliadėžę | Trash · Restore from trash · Move to trash | ChromeOS, the Files app (lesson 105) | the same page | medium |
| Nustatymai › Apie telefoną | Settings › About phone | Settings (lesson 121: your number) | [Samsung lt, 2021-04-29](https://www.samsung.com/lt/support/mobile-devices/kaip-patikrinti-kokia-android-versija-veikia-mano-irenginyje/) | medium (old page) |

## Websites (Lithuanian)

The services' own pages, as lessons name them. A website changes without warning and often shows
different words signed in, so **high** here means read live on the page (signed out, lt-LT browser,
date given) or in the browser's own string files. Words that only a help page gives are **medium**.
Signed-in screens of the AI services haven't been seen. See [Still to check](#still-to-check).

### Google account and Google's cookie window

| lt | en | Where | Source | Confidence |
|---|---|---|---|---|
| Sukurti paskyrą › Asmeniniais tikslais | Create account › For my personal use | accounts.google.com sign-up | read live 2026-12-24 (lesson 01, PR 120) | high |
| Vardas · Pavardė (nebūtina) · Kitas | First name · Last name (optional) · Next | sign-up | read live 2026-12-24 | high |
| Metai · Mėnuo · Diena · Lytis | Year · Month · Day · Gender | sign-up | read live 2026-12-24 | high |
| Sukurti savo „Gmail“ adresą | Create your own Gmail address | sign-up | read live 2026-12-24 | high |
| Slaptažodis · Patvirtinti · Rodyti slaptažodį | Password · Confirm · Show password | sign-up | read live 2026-12-24 | high |
| Praleisti · Sutinku | Skip · I agree | after the password | Google help ([114129](https://support.google.com/accounts/answer/114129?hl=lt)); not reachable without making an account | medium |
| Prieš pereinant į „Google“ · Atmesti viską · Priimti viską | Before you continue to Google · Reject all · Accept all | cookie window, signed out (EU) | read live 2026-12-20 on google.com and chromewebstore.google.com (lessons 20, 22) | high |
| Skaityti daugiau · Daugiau parinkčių | Read more · More options | the same window on a phone, first screen | read live 2026-12-24 on gemini.google.com (lesson 17) | high |

### AI services

| lt | en | Where | Source | Confidence |
|---|---|---|---|---|
| Prisijungti · Registruotis nemokamai | Log in · Sign up for free | chatgpt.com, top right (a phone shows only Prisijungti) | read live 2026-12-20 and 2026-12-24 (lesson 16) | high |
| Tęsti su „Google“ · Tęsti su „Apple“ · Tęsti su telefonu · Tęsti | Continue with Google · Apple · phone · Continue | chatgpt.com sign-in window | read live 2026-12-24 | high |
| Naudojame slapukus · Atmesti nebūtinus · Priimti visus | cookie window · Reject non-essential · Accept all | chatgpt.com | read live 2026-12-24 | high |
| Klauskite „ChatGPT“ · Diktavimo pradžia · Pradėti pokalbį balsu | Ask ChatGPT · Dictate · Start voice mode | chatgpt.com message box | read live 2026-12-24 | high |
| Stabdyti įrašymą · Pateikti padiktuotą tekstą | Stop recording · Submit dictation | chatgpt.com dictation bar | read live 2026-12-20 | high |
| Prisijungti · Klauskite „Gemini“ · Diktuoti · Siųsti pranešimą | Sign in · Ask Gemini · Dictate · Send message | gemini.google.com, signed out | read live 2026-12-24 (lesson 17) | high |
| Continue with Google · Continue with Apple · Continue with email | the same | claude.ai/login (Claude has no Lithuanian menus, so lessons use the English words) | read live 2026-12-24 (lesson 18); [languages](https://support.claude.com/en/articles/10769299-what-languages-does-claude-support) | high |
| Customize · Reject · Accept | the same | claude.ai cookie window | read live 2026-12-24 | high |
| Verify code | the same | claude.ai, after the phone number | [Anthropic help 8287232](https://support.claude.com/en/articles/8287232) | medium |
| Sign in · Download the app · Accept · Reject · Manage cookies | the same | copilot.com: English even in a Lithuanian browser | read live 2026-12-19 and 2026-12-24 (lesson 19) | high |
| Prisijungti · Neturite paskyros? Susikurkite! · Tolyn · Tęsti naudojant Google · Tęsti naudojant Apple | Sign in · No account? Create one! · Next · Continue with Google · Apple | login.microsoftonline.com, opened from copilot.com | read live 2026-12-24 | high |

### Browsers and the Chrome Web Store

| lt | en | Where | Source | Confidence |
|---|---|---|---|---|
| Prid. į „Chrome“ | Add to Chrome | Chrome Web Store, extension page, in Chrome | read live 2026-12-18 and 2026-12-20 (lesson 20); the help page says „Pridėti prie „Chrome““. Another browser shows a different key | high |
| Rūšiuoti pagal · Nuo mažiausio iki didžiausio įvertinimo | Sort by · Lowest to highest rating | Chrome Web Store reviews | read live 2026-12-20 | high |
| Pridėti plėtinį · Plėtiniai · Pašalinti iš „Chrome“ · Pašalinti | Add extension · Extensions · Remove from Chrome · Remove | Chrome | [CWS help 2664769](https://support.google.com/chrome_webstore/answer/2664769?hl=lt) | medium |
| Atšaukti · Skaityti ir keisti visus jūsų duomenis visose svetainėse | Cancel · Read and change all your data on all websites | Chrome's add-extension window | Chromium `generated_resources_lt.xtb`, `ui_strings_lt.xtb` | high |
| Privatumas ir sauga › Svetainės nustatymai › Pranešimai · Leidžiama siųsti pranešimus · Blokuoti | Privacy and security › Site settings › Notifications · Allowed to send notifications · Block | Chrome Settings on a computer (lesson 88) | [Chrome help 3220216](https://support.google.com/chrome/answer/3220216?hl=lt) | medium |
| Nustatymai › Svetainės nustatymai › Pranešimai | Settings › Site settings › Notifications | Chrome on Android (lesson 88) | Chromium `browser_ui_strings_lt.xtb`, `android_chrome_strings_lt.xtb` (read 2026-12-25); the switches in the list from a review, not a real phone | medium |
| Naujas inkognito langas | New Incognito window | Chrome's menu on a computer (lesson 89) | [Chrome help 95464](https://support.google.com/chrome/answer/95464?hl=lt) | medium |
| DI naujovės · „Gemini“ narš. „Chrome“ | AI innovations · Gemini in Chrome | Chrome 159 Settings | Chromium `generated_resources_lt.xtb` (checked 2026-12-20, lesson 21) | high |
| Rasti puslapyje | Find in page | Chrome on Android, the three-dot menu | [Chrome help 95440](https://support.google.com/chrome/answer/95440?hl=lt), Android tab (lesson 92, read 2026-12-26) | high |
| Rasti ir redaguoti › Rasti... | Find and edit › Find... | Chrome on a computer, the three-dot menu (the keys: Ctrl and F, on a Mac Cmd and F) | the same page, computer tab | high |
| Išvaizda › Puslapio mastelio keitimas | Appearance › Page zoom | Chrome Settings on a computer | [Chrome help 96810](https://support.google.com/chrome/answer/96810?hl=lt) | high |
| Gauti · Gauti plėtinį · Leisti · Leisti plėtinius iš kitų parduotuvių · Pridėti plėtinį | Get · Get extension · Allow · Allow extensions from other stores · Add extension | Edge in the Chrome Web Store | [Microsoft lt help](https://support.microsoft.com/lt-lt/microsoft-edge/add-turn-off-or-remove-extensions-in-microsoft-edge-9c0ec68c-2fbc-2f2c-9ff0-bdc76f46b026) (machine-translated; read 2026-12-25) | medium |
| Plėtiniai · Valdyti plėtinius · Daugiau veiksmų · Pašalinti iš „Microsoft Edge“ | Extensions · Manage extensions · More actions · Remove from Microsoft Edge | Edge | the same page | medium |
| Daugiau › Istorija › Istorija | More › History › History | Chrome's menu on a computer (lesson 103) | [Chrome help 95589](https://support.google.com/chrome/answer/95589?hl=lt) | medium |

### Ads on search pages and in stores

| lt | en | Where | Source | Confidence |
|---|---|---|---|---|
| Remiama | Sponsored | Google Search, on a paid result | seen live 2026-12-15 (lesson 22); since October 2025 Google is moving text ads under one heading, "Sponsored results", with a key to hide them ([Google, 2025-10-13](https://blog.google/products/ads-commerce/google-search-sponsored-results-label/)) | medium |
| Reklama | Ad | Bing and other search pages | lesson 22 (2026-12-15) | medium |
| Skelbimai · Remiama | Ads · Sponsored | Google Play | [Play help 11906913](https://support.google.com/googleplay/answer/11906913?hl=lt) | medium |
| Vykdyti | Run | Windows: the box that Windows key + R opens (lesson 167) | [Microsoft lt keyboard shortcuts](https://support.microsoft.com/lt-lt/windows/spartieji-klavi%C5%A1ai-sistemoje-windows-dcc61a57-8ff0-cffe-9796-cb9706c75eec): „Windows“ + R – „Atidaryti dialogo langą Vykdyti“ | high |

## Still to check

Not found in any official source yet. A step that needs one of these teaches the place or the icon
and names the word only in a tip, or a person with that phone reads it off the screen and adds a
row.

| Label | Phone | Why it's open |
|---|---|---|
| Samsung Clock: the save key after setting an alarm ("Išsaugoti"?) | Samsung | No Lithuanian Samsung help page for the phone's Clock (searched 2026-12-25). |
| Samsung Contacts: the save key ("Įrašyti" or "Išsaugoti"?) | Samsung | No Lithuanian Samsung page shows adding a contact (searched 2026-12-25). A reviewer recalls "Įrašyti" (low). |
| iPhone Settings › Apps › Phone: the top line with your own number ("My Number" in English) | iPhone | No Lithuanian source found (searched 2026-12-26). Lesson 121 shows the place, not the word. |
| Samsung's quick-panel tile for power saving | Samsung | The setting is "Energijos taupymas"; no page names the tile itself. |
| Samsung's quick-panel tile for airplane mode ("Lėktuvo režimas"?) | Samsung | The status icon is "Lėktuvo režimas įjungtas"; no page names the tile. Lesson 124 names it from Google's help. |
| Flashlight tile on a Pixel ("Žibintuvėlis"?) | Pixel | Not looked up in AOSP SystemUI yet. Samsung's word is checked. |
| Samsung: the screen timeout line („Ekrano skirtasis laikas“?) | Samsung | No Lithuanian Samsung page on it (searched 2026-12-26). Lesson 91 finds it with the Settings search for „skirtasis“. |
| Settings search finds a row from the start of a word ("šviesum" → Šviesumo lygis, Ekranas ir šviesumas) | Android, iPhone | Lesson 134 teaches it; nobody tried it on a phone. |
| iPhone Maps start-route button ("Pradėti" or "Pirmyn") | iPhone | Apple's lt guide text says "Pradėti", and its picture description says "Pirmyn". |
| Password dialog's join key when joining Wi-Fi | iPhone | Not found in lt (en: Join). |
| Play Store: the subscriptions line after „Mokėjimai ir prenumeratos“ („Prenumeratos“?) | Android | Google's lt help names only the menu line before it (searched 2026-12-25). Lesson 90 names it in quotes. |
| iPhone: the cancel key on a subscription's page („Atšaukti prenumeratą“?) | iPhone | Apple's lt help page shows it in English, "Cancel Subscription"; the page comes from Apple's server, so it is not in iOS's strings. Lesson 90 names it in quotes. |
| Settings search for the roaming switch ("tarptinkl") | Pixel, Samsung | The switch names come from help pages (lesson 139); nobody has typed the search on a real phone. |
| Google Search's heading over ads ("Remiami rezultatai"?) and its hide key | web | Google's "Sponsored results" heading (October 2025) not yet seen in Lithuanian; google.com answers a script with a check. |
| Everything after signing in to ChatGPT, Gemini, Claude and Copilot (settings, chat list, delete) | web | Nobody signed in to write the lessons; only help pages. |
| Edge's own Lithuanian words on screen | Edge | Only Microsoft's machine-translated help page. |
| Chrome 161 renames "DI naujovės" to „DI naršyklėje „Chrome““ | Chrome | Due as stable on 2027-01-19 (Chromium dashboard). Update lesson 21 then. |
| Phone app: the word on the speaker key during a call ("Garsiakalbis"?) | Android, iPhone | No Lithuanian help page names it. Lesson 59 teaches the speaker sign and names the word only in a tip. |
| iPhone Calendar: where the plus sign is after iOS 27.3 (top right or bottom?) | iPhone | A walk reports iOS 27.3 moved it; not confirmed. Lesson 62 says "top right or at the bottom". |
| iPhone Calendar: is "Įspėjimas" visible in a new event without scrolling? | iPhone | Lesson 62 step 5 sends the learner there. |
| Google Calendar: does a new event already have a reminder in the bell line? | Android | Google's help names no default. Lesson 62 says where to set it. |
| Android power menu: the restart key "Paleisti iš naujo" | Android | Samsung's lt page title uses the words; the key itself not seen on a Lithuanian phone. Lesson 56. |
| Samsung: the volume panel's three dots, and "Garsumas" (Volume) under "Garsai ir vibracija" | Samsung | Samsung's page gives the volume page in English only ("Volume", 2026-08-21). Lesson 154 teaches the bell slider and names the path only in a tip. |
| Notification settings: "Programų pranešimai" (Pixel), "Programos pranešimai" (Samsung), "Naujausios" › "Visos programos" | Android | From Google's and Samsung's lt help; not seen on a phone. Lesson 55. |
| Google Photos: the tab that holds the bin ("Kolekcijos" or "Rinkiniai"?) | Android | Google's lt help says "Kolekcijos"; a reviewer recalls "Rinkiniai" (low). Lesson 54 teaches the place and names it in a tip. |
| Samsung: searching "Find Hub" in Settings finds the lost-phone switch | Samsung | Samsung keeps its own "SmartThings Find"; not seen on a Lithuanian Samsung (lesson 41). |
| Pixel: side + volume up opens the power menu, side + volume down takes a screenshot | Pixel | Google's help says power + volume up for the menu (Pixel 6 and later); the screenshot combo is from memory. Lesson 56 step 2 names both phones. |
| iPhone: after a new passcode, "Atšaukti" on the Apple Account password request keeps the code | iPhone | Apple's guide says the password may be asked; what Cancel leaves on is not seen on a phone. Lesson 49 step 3. |
