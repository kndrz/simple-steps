---
# Kasdienė pamoka: visos telefono programėlės atnaujinamos parduotuvėje. Ne mokinio tekstas.
# Kodėl ši pamoka: banko ar žinučių programėlė kartais nebeveikia, kol jos neatnaujini. Kaimynės – 34 (įdiegti
# programėlę) ir 48 (atnaujinti telefoną); parduotuvių vardai ir žodžiai – kaip 34 pamokoje.
# Facts checked 2026-12-26:
# - „Android“: „Atidarykite „Google Play“ parduotuvės programą … viršuje dešinėje palieskite profilio piktogramą“,
#   „Tvarkyti programas ir įrenginį“, skiltyje „Yra naujinių“ – „Žr. išsamią informaciją“, „Atnaujinti“ arba
#   „Atnaujinti viską“ (https://support.google.com/googleplay/answer/113412?hl=lt, skaityta 2026-12-26).
#   Automatiškai: profilio nuotrauka › „Nustatymai“ › „Tinklo nuostatos“ › „Automatiškai atnaujinti programas“
#   (tas pats puslapis). Pagalba „Atnaujinti viską“ rodo po „Žr. išsamią informaciją“; daugelyje telefonų
#   mygtukas matomas jau skiltyje „Yra naujinių“ – tai tikrame ekrane nepatikrinta, todėl tip'as sako, ką daryti.
# - „iPhone“: „Open the App Store. Tap the My Account button or your photo at the top of the screen. Tap App
#   Updates, then … tap Update All“; automatiškai – „Settings › Apps › App Store › App Updates“
#   (https://support.apple.com/102629, lietuviškai https://support.apple.com/lt-lt/102629, 2026-09-21: „Programų
#   naujiniai“, „Atnaujinti viską“; skaityta 2026-12-26). Užduoties nuoroda support.apple.com/118439 – ne ta
#   tema (sporto rezultatai „Apple TV“).
# - „iPhone“ žodžiai (applelocalization.com, skaityta 2026-12-26): AppStoreKit UPDATE_ALL „Atnaujinti viską“
#   („iOS 26.7.1“); AppStoreKit QUICK_ACTION_UPDATES „Programų naujiniai“ („iOS 27.0.1“; „iOS 26.7.1“ – „Naujiniai“);
#   MobileStoreSettings AUTO_DOWNLOAD_UPDATES „Programų naujiniai“, jis yra ir „Nustatymų“ paieškoje
#   (SettingsSearchManifest-com.apple.mobilestoresettings, APP_UPDATES). Senesnėje „iOS“ naujinių sąrašas
#   rodomas tiesiai paskyros puslapyje – tai sako tip'as.
# Pictures: piešiniai be žodžių, bendri visoms kalboms (media/shared/appupdate/): „Play“ parduotuvė su profilio
# ženklu viršuje dešinėje ir paskyros meniu su pirmąja eilute (path-android.svg); naujinių kortelė su tamsiu
# mygtuku (all-android.svg); „App Store“ su profilio ženklu ir paskyros lapas su naujinių eilute (path-iphone.svg);
# naujinių puslapis su mėlynu mygtuku viršuje dešinėje (all-iphone.svg). Visi pavadinimai – pilkos juostos.
id: 227-update-apps
status: published
order: 496
group: device
reviewed: 2026-12-26
unverified: "Kur tiksliai stovi „Atnaujinti viską“ ir „Programų naujiniai“, niekas nepatikrino tikrame telefone"
title: Atnaujinkite programėles
summary: Banko ar žinučių programėlė prašo naujinio? Parduotuvėje atnaujinkite visas programėles vienu mygtuku.
minutes: 3
recipe: how-to
level: everyday
teaches: [update-apps]
skills: {update-apps: Atnaujinti telefono programėles}
uses: [install-app]
platforms: [android, iphone]
short:
  - Programėlė praneša, kad ją reikia atnaujinti? Atnaujinkite ją ten, kur gavote, – telefono parduotuvėje.
  - „Android“ telefone atidarykite „Play“ parduotuvę, viršuje dešinėje paspauskite savo nuotrauką, tada „Tvarkyti programas ir įrenginį“ ir „Atnaujinti viską“.
  - „iPhone“ telefone atidarykite „App Store“, viršuje dešinėje paspauskite savo nuotrauką, tada „Programų naujiniai“ ir „Atnaujinti viską“.
  - Mygtuko nėra? Visos programėlės jau atnaujintos.
  - Programėles atnaujinkite tik parduotuvėje, ne per nuorodą žinutėje.
steps:
  - title: Kur atnaujinti?
    kind: read
    text: 'Banko programėlė praneša: „Atnaujinkite programėlę, kad galėtumėte ja naudotis toliau.“ Kur tai padaryti?'
    compare:
      - text: Paspausti nuorodą SMS žinutėje
        why: Taip sukčiai platina netikras programėles. Nuorodos nespauskite.
        good: false
      - text: Ištrinti programėlę ir apsieiti be jos
        why: Nereikia. Naujinys nemokamas ir užtrunka kelias minutes.
        good: false
      - text: Atnaujinti telefono parduotuvėje
        why: Tinka. Kur programėlę gavote, ten ji ir atnaujinama.
        good: true
  - title: Atidarykite naujinius
    kind: do
    only: [android]
    away: true
    text: Atidarykite „Play“ parduotuvę. Viršuje dešinėje paspauskite savo nuotrauką ar raidę (1), tada **Tvarkyti programas ir įrenginį** (2).
    image:
      src: media/shared/appupdate/path-android.svg
      alt: '„Android“ telefone – parduotuvė. 1 – paieškos juostos dešinėje apibrėžtas apskritas profilio ženklas. Šalia – atsidaręs meniu, 2 – apibrėžta pirmoji eilutė su keturių kvadratėlių ženklu.'
      marked: [Tvarkyti programas ir įrenginį]
    tip: Parduotuvės nerandate? Pradžios ekrane perbraukite aukštyn – pamatysite visas programėles.
  - title: Atidarykite naujinius
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę „App Store“. Viršuje dešinėje paspauskite savo nuotrauką ar raides (1), tada **Programų naujiniai** (2).
    image:
      src: media/shared/appupdate/path-iphone.svg
      alt: '„iPhone“ telefone – parduotuvė. 1 – viršuje dešinėje apibrėžtas apskritas profilio ženklas. Šalia – paskyros puslapis, 2 – apibrėžta eilutė su apskritos rodyklės ženklu.'
      marked: [Programų naujiniai]
    tip: Nuotraukos nematote? Apačioje paspauskite pirmąjį mygtuką. Eilutės **Programų naujiniai** nėra? Slinkite žemyn – naujinių sąrašas tame pačiame puslapyje.
  - title: Atnaujinkite viską
    kind: do
    only: [android]
    away: true
    text: Skiltyje apie naujinius paspauskite **Atnaujinti viską** (1). Palaukite kelias minutes – programėlės atsinaujins pačios.
    image:
      src: media/shared/appupdate/all-android.svg
      alt: 'Puslapis „Tvarkyti programas ir įrenginį“. Dešinėje padidinta naujinių kortelė: apibrėžtas tamsus mygtukas dešinėje (1).'
      marked: [Atnaujinti viską]
    tip: Mygtuko nematote? Paspauskite **Žr. išsamią informaciją**. Naujinių skilties nėra? Visos programėlės jau atnaujintos. Kad atsinaujintų pačios, profilio meniu paspauskite **Nustatymai**, **Tinklo nuostatos** ir **Automatiškai atnaujinti programas**.
  - title: Atnaujinkite viską
    kind: do
    only: [iphone]
    away: true
    text: Viršuje dešinėje paspauskite **Atnaujinti viską** (1). Palaukite kelias minutes – programėlės atsinaujins pačios.
    image:
      src: media/shared/appupdate/all-iphone.svg
      alt: 'Naujinių puslapis su programėlių sąrašu. Dešinėje padidinta: viršuje dešinėje apibrėžtas mėlynas mygtukas (1).'
      marked: [Atnaujinti viską]
    tip: Mygtuko nėra? Visos programėlės jau atnaujintos. Kad atsinaujintų pačios, programėlės „Nustatymai“ paieškoje parašykite „Programų naujiniai“ ir įjunkite jungiklį.
---
Kai programėlė vėl paprašys naujinio, žinosite, kur jį rasti.
