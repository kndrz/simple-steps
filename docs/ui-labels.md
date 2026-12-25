# On-screen words: the phone glossary

The words a phone or one of its built-in apps shows, as a lesson names them in **bold**. Each row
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
- **Contact.** Apple says **adresatas** (**Sukurti naują adresatą**, **Blokuoti adresatą**).
  Google says **kontaktas** (**Kurti naują kontaktą**). Samsung says **adresatas**.
- **Alarm.** Google Clock's tab is **Signalas**. iPhone Clock's tab is **Žadintuvas**.
- **Battery.** **Akumuliatorius** on Google, iPhone and Samsung (Samsung, 2026). An older Samsung
  page says **Baterija**.
- **Trash.** Google Settings: **Šiukšliadėžė**. Samsung: **Šiukšlinė**.
- **Block on iPhone.** iOS 26 uses **Blokuoti adresatą** both for a saved contact and for an
  unknown caller. The confirm button says the same. The older "Blokuoti šį skambintoją" is gone.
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
| Teksto dydis | Text Size | Display & Brightness | (see lesson 27) | high |
| Prieinamumas | Accessibility | Settings | (see lesson 27) | high |
| Ekranas ir teksto dydis | Display & Text Size | Accessibility | (see lesson 27) | high |
| Padidintas tekstas | Larger Text | Display & Text Size | (see lesson 27) | high |
| Didesni prieinamumo dydžiai | Larger Accessibility Sizes | Larger Text | (see lesson 27) | high |
| Akumuliatorius | Battery | Settings | Preferences.app · Battery | high |
| Energijos režimas | Power Mode | Settings › Battery (newer iPhones) | BatteryUsageUI.bundle · POWER_MODE_TITLE | high |
| Energijos taupymo režimas | Low Power Mode | Settings › Battery (switch) | BatteryUsageUI.bundle · LOW_POWER_MODE, BATTERY_SAVER_MODE | high |
| Energijos taupymas | Low Power Mode | Control Center tile | LowPowerModule.bundle · CONTROL_CENTER_TITLE | high |
| „Face ID“ ir prieigos kodas | Face ID & Passcode | Settings | Preferences.app | high |
| „Touch ID“ ir prieigos kodas | Touch ID & Passcode | Settings (Home button models) | Preferences.app | high |
| Įjungti prieigos kodą | Turn Passcode On | Face ID & Passcode | PasscodeAndBiometricsSettings.framework · PASSCODE_ON | high |
| Žibintuvėlis | Flashlight | Control Center, Lock Screen | ControlCenterUIKit.axbundle, FlashlightModule.axbundle | high |
| Laikrodis | Clock | app name | MobileTimer.app · CFBundleDisplayName | high |
| Žadintuvas | Alarm | Clock tab | MobileTimer.axbundle · alarm.selected | high |
| Sukurti naują adresatą | Create New Contact | Phone › number › ⓘ | MobilePhone.app · CREATE_NEW_CONTACT | high |
| Blokuoti adresatą | Block Contact / Block Caller | Phone › ⓘ, and its confirm | ContactsUI.framework · BLOCK_CALLER, BLOCK_THIS_CALLER, CARD_ACTION_BLOCK_CONTACT | high |
| Kopijuoti · Įklijuoti | Copy · Paste | text menu (hold a finger on text) | UIKitCore.framework (see lesson 25); UIKit.axbundle · paste.keyboard.key | high |
| Visi skirtukai | Tabs | Safari toolbar, the two-squares key | MobileSafari.framework · Tabs | high |
| Nuotraukos | Photos | app name | PhotosUICore | high |
| Kolekcijos | Collections | Photos, bottom | PhotosUICore | high |
| Medijos tipai | Media Types | Photos › Collections | PhotosUICore | high |
| Vaizdo įrašai | Videos | Media Types | PhotosUICore | high |
| Neseniai ištrinta | Recently Deleted | Collections › Utilities | PhotosUICore | high |
| Išsaugoti programoje „Nuotraukos“ | Save to Photos | full-screen screenshot | (see lesson 31) | high |
| Sinchronizuoti šį „iPhone“ | Sync this iPhone | Settings › your name › iCloud › Photos | [Apple lt guide](https://support.apple.com/lt-lt/guide/iphone/iph961b96c4d/ios) | high |
| Wi-Fi | Wi-Fi | Settings | [Apple lt guide](https://support.apple.com/lt-lt/guide/iphone/iphd1cf4268/ios) | high |
| Gauti | Get | App Store, free app | AppStoreKit | high |
| Atidaryti | Open | App Store, installed app | AppStoreKit | high |
| Reklama | Ad | App Store, paid placement | AppStoreKit | high |
| Maršruto nurodymai | Directions | Maps | [Apple lt guide](https://support.apple.com/lt-lt/guide/iphone/ipha84a94043/26/ios/26) | medium |

## Android: Google's apps and AOSP (Lithuanian)

Google's help pages read with `hl=lt`. Settings words also come from AOSP
`packages/apps/Settings/res/values-lt/strings.xml`. Other makers can rename the path to a setting,
so a step teaches the Settings search (magnifier) and gives the word to type.

| lt | en | Where | Source | Confidence |
|---|---|---|---|---|
| Nustatymai | Settings | app name | AOSP `settings_label` | high |
| Ekranas | Display | Settings | AOSP `display_settings` | high |
| Šrifto dydis | Font size | Settings › Display | AOSP `title_font_size`; [help 11183305](https://support.google.com/accessibility/android/answer/11183305?hl=lt) | high |
| Saugykla | Storage | Settings | AOSP `storage_settings`; [help 7431795](https://support.google.com/android/answer/7431795?hl=lt) | high |
| Vaizdo įrašai | Videos | Settings › Storage | AOSP `storage_videos` | high |
| Šiukšliadėžė | Trash | Settings › Storage | AOSP `storage_trash` | high |
| Išvalyti šiukšliadėžę | Empty trash | Trash dialog | AOSP `storage_trash_dialog_confirm` | high |
| Programos | Apps | Settings | AOSP `apps_dashboard_title` | high |
| Pašalinti | Uninstall | app page | AOSP `uninstall_text`; [Play help 13627402](https://support.google.com/googleplay/answer/13627402?hl=lt) | high |
| Akumuliatorius | Battery | Settings | [help 7664692](https://support.google.com/android/answer/7664692?hl=lt) | high |
| Akumuliatoriaus tausojimo priemonė | Battery Saver | Settings › Battery | [help 7664692](https://support.google.com/android/answer/7664692?hl=lt) (Android 13+) | high |
| Kopijuoti · Įklijuoti | Copy · Paste | text menu (hold a finger on text) | AOSP frameworks/base `copy`, `paste` (see lesson 25) | high |
| Ekrano kopija | Screenshot | power-button menu | AOSP frameworks/base `global_action_screenshot` | high |
| „Play“ parduotuvė | Play Store | app name | [Play help 190860](https://support.google.com/googleplay/answer/190860?hl=lt) | high |
| Įdiegti | Install | Play Store app page | [Play help 113409](https://support.google.com/googleplay/answer/113409?hl=lt) | high |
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

## Samsung (One UI, Lithuanian)

Samsung's Lithuanian help pages (samsung.com/lt/support). They rarely give the One UI version, so
a row is **medium** unless the page gives its One UI version. Samsung's apps aren't Google's: the Phone, Contacts and Clock words
differ.

| lt | en | Where | Source | Confidence |
|---|---|---|---|---|
| Nustatymai › Įrenginio priežiūra › Saugykla | Settings › Device care › Storage | Settings | [Samsung lt, 2024-10-01](https://www.samsung.com/lt/support/mobile-devices/why-is-my-phone-slowing-down-and-how-can-i-speed-it-up/) | medium |
| Nustatymai › Įrenginio priežiūra › Akumuliatorius › Energijos taupymas (switch) | Settings › Device care › Battery › Power saving | Settings | [Samsung lt, 2026-06-15](https://www.samsung.com/lt/support/mobile-devices/patarimai-kaip-maksimaliai-isnaudoti-samsung-galaxy-telefono-akumuliatoriu/) | medium |
| Nustatymai › Baterija | Settings › Battery | Settings (older wording) | [Samsung lt, 2025-11-26](https://www.samsung.com/lt/support/mobile-devices/kaip-pailginti-baterijos-veikimo-laika-su-energijos-taupymo-rezimu/) | medium (the 2026 page says Akumuliatorius) |
| Greitasis skydelis: swipe down from the top-right corner · Redaguoti · Atlikta | Quick panel · Edit · Done | One UI 8.5 | [Samsung lt, 2026-03-13](https://www.samsung.com/lt/support/mobile-devices/how-to-customize-the-quick-panel-on-the-samsung-galaxy-s26-series/) | high (version given) |
| Žibintuvėlis | Flashlight | side-button option (the same word as the tile) | [Samsung lt, 2025-09-01](https://www.samsung.com/lt/support/mobile-devices/how-to-customize-the-side-button-with-new-features-on-your-galaxy-phone-and-tablet/) | medium |
| Šiukšlinė · Atkurti · Trinti · Išvalyti | Recycle bin · Restore · Delete · Empty | My Files, Gallery; Nustatymai › Įrenginio priežiūra › Saugykla › Šiukšlinė | [Samsung lt, One UI 6, 2024-01-22](https://www.samsung.com/lt/support/apps-services/atnaujinta-mano-failu-siukslines-funkcija-galaxy-irenginiuose-kuriuose-idiegta-one-ui-6) | high (version given) |
| Telefonas › Naujausi › Informacija › Blokuoti | Phone › Recents › Details › Block | Samsung Phone | [Samsung lt, 2022-12-14](https://www.samsung.com/lt/support/mobile-devices/kaip-uzblokuoti-ir-atblokuoti-adresatus-samsung-ismaniajame-telefone/) | medium (old page) |
| Adresatai › Daugiau › Blokuoti adresatą | Contacts › More › Block contact | Samsung Contacts | same page | medium (old page) |
| Nustatymai › Programos · Pašalinti · Gerai | Settings › Apps · Uninstall · OK | Settings | [Samsung lt, 2021-12-16](https://www.samsung.com/lt/support/mobile-devices/kaip-tvarkyti-programas-jusu-galaxy-ismaniajame-telefone/) | medium (old page) |

## Still to check

Not found in any official source yet. A step that needs one of these teaches the place or the icon
and names the word only in a tip, or a person with that phone reads it off the screen and adds a
row.

| Label | Phone | Why it's open |
|---|---|---|
| Samsung Clock: the save key after setting an alarm ("Išsaugoti"?) | Samsung | No Lithuanian Samsung help page for the phone's Clock (searched 2026-12-25). |
| Samsung Contacts: the save key ("Įrašyti" or "Išsaugoti"?) | Samsung | No Lithuanian Samsung page shows adding a contact (searched 2026-12-25). A reviewer recalls "Įrašyti" (low). |
| Samsung's quick-panel tile for power saving | Samsung | The setting is "Energijos taupymas"; no page names the tile itself. |
| Flashlight tile on a Pixel ("Žibintuvėlis"?) | Pixel | Not looked up in AOSP SystemUI yet. Samsung's word is checked. |
| iPhone Maps start-route button ("Pradėti" or "Pirmyn") | iPhone | Apple's lt guide text says "Pradėti", and its picture description says "Pirmyn". |
| Password dialog's join key when joining Wi-Fi | iPhone | Not found in lt (en: Join). |
