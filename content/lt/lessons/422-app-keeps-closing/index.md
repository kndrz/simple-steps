---
# Pamoka: ką daryti, kai telefono programėlė užstringa ar pati užsidaro. Ne mokinio tekstas.
# Kodėl ši pamoka: neatsidaranti banko ar pokalbių programėlė atrodo kaip sugedęs telefonas, nors dažniausiai padeda
#   trys paprasti žingsniai: uždaryti ją iki galo, atnaujinti, paleisti telefoną iš naujo. 120 pamoka moko to paties
#   kompiuteryje, ši – telefone. Šalia – 56 (paleisti telefoną iš naujo), 227 (atnaujinti programėles), 120.
# Faktai (skaityta 2026-12-28):
# - „Samsung“ pagalba „Ką daryti, jei telefone neveikia programėlė?“
#   (https://www.samsung.com/lt/support/mobile-devices/ka-daryti-jei-telefone-neveikia-programele/): paleisti telefoną
#   iš naujo; atnaujinti programėles „Google Play“; „Nustatymai“ > „Programos“ > programėlė > „Priverstinai sustabdyti“
#   (apačioje dešinėje); pašalinti ir vėl įdiegti.
# - „Android“ pagalba „Fix an installed Android app that isn't working“
#   (https://support.google.com/android/answer/2668665): paleisti iš naujo, atnaujinti, priverstinai sustabdyti,
#   išvalyti talpyklą; pašalinus programėlę, joje išsaugoti duomenys ištrinami.
# - „Apple“ pagalba 119876 (https://support.apple.com/119876, 2026-03-24): uždaryti ir vėl atidaryti programėlę,
#   paleisti iš naujo, patikrinti naujinius „App Store“, ištrinti ir atsisiųsti iš naujo (gali dingti programėlėje
#   laikomi duomenys). „iPhone“ naudotojo vadove: perbraukti nuo apačios ir sustoti viduryje, programėlę nustumti į
#   viršų; telefone su pradžios mygtuku – paspausti jį du kartus.
# - Programėlės informacija atsidaro palaikius pirštą ant piktogramos ir paspaudus „i“ ženklą („Samsung“ ir „Pixel“).
#   „Priverstinai sustabdyti“ ir „Gerai“ tikrame lietuviškame ekrane niekas nematė (unverified).
# Paveikslėliai: nauji bežodžiai piešiniai media/shared/appfix/; atnaujinimo žingsniai – 227 pamokos piešiniai ir
#   alternatyvieji tekstai (media/shared/appupdate/). Šalies faktų nėra.
id: 422-app-keeps-closing
status: published
unverified: "„Priverstinai sustabdyti“ ir „Gerai“ paimti iš „Samsung“ pagalbos; tikrame lietuviškame ekrane jų niekas nematė"
order: 691
group: device
reviewed: 2026-12-28
title: Programėlė užstringa ar pati užsidaro? Sutvarkykite ją per tris žingsnius
summary: 'Neatsidaranti banko ar pokalbių programėlė nereiškia, kad sugedo telefonas. Dažniausiai padeda trys žingsniai: uždaryti ją iki galo, atnaujinti ir paleisti telefoną iš naujo.'
minutes: 3
recipe: how-to
level: everyday
teaches: [fix-app]
uses: [update-apps, restart-phone]
skills: {fix-app: Sutvarkyti užstringančią programėlę}
platforms: [android, iphone]
short:
  - Uždarykite programėlę iki galo ir atidarykite ją iš naujo.
  - Nepadėjo? Atnaujinkite ją „Play“ parduotuvėje ar programėlėje „App Store“.
  - Vis dar stringa? Paleiskite telefoną iš naujo.
  - Tik tada ištrinkite programėlę ir įdiekite ją iš naujo – joje laikomi duomenys gali dingti.
steps:
  - title: Kas nutiko?
    kind: read
    text: |
      Programėlė rodo baltą ekraną, nereaguoja ar pati užsidaro. Ką darote?
    compare:
      - text: Nešu telefoną taisyti
        why: Dažniausiai neverta – bėda ne telefone, o pačioje programėlėje.
        good: false
      - text: Uždarau programėlę ir atidarau iš naujo
        why: Tinka. Tai pirmas iš trijų žingsnių – dažnai jo ir užtenka.
        good: true
  - title: Sustabdykite programėlę
    kind: do
    only: [android]
    away: true
    text: Palaikykite pirštą ant programėlės piktogramos ir paspauskite „i“ ženklą (1). Paspauskite **Priverstinai sustabdyti** (2), tada **Gerai**. Atidarykite programėlę iš naujo.
    image:
      src: media/shared/appfix/stop-android.svg
      alt: 'Du telefonai. 1 – kairėje, virš programėlės piktogramos atsidariusiame meniu, apibrėžtas „i“ ženklas apskritime. 2 – dešinėje, programėlės puslapio apačioje dešinėje, apibrėžtas mygtukas.'
      marked: [Priverstinai sustabdyti]
      unmarked: {Gerai: later}
    tip: '„i“ ženklo nėra? Atidarykite nustatymus, tada skiltį „Programos“ ir sąraše raskite programėlę.'
  - title: Uždarykite programėlę
    kind: do
    only: [iphone]
    away: true
    text: Perbraukite nuo ekrano apačios į viršų ir sustokite ties viduriu (1). Programėlės langą nustumkite į viršų (2). Tada atidarykite programėlę iš naujo.
    image:
      src: media/shared/appfix/close-iphone.svg
      alt: 'Du telefonai. 1 – kairėje rodyklė nuo ekrano apačios iki vidurio. 2 – dešinėje programėlių langai, apibrėžtas vidurinis su rodykle į viršų.'
    tip: Po ekranu yra apvalus mygtukas? Paspauskite jį du kartus.
  - title: Atnaujinkite programėlę
    kind: do
    only: [android]
    away: true
    text: Atidarykite „Play“ parduotuvę. Viršuje dešinėje paspauskite savo nuotrauką ar raidę (1), tada **Tvarkyti programas ir įrenginį** (2) ir **Atnaujinti viską**.
    image:
      src: media/shared/appupdate/path-android.svg
      alt: '„Android“ telefone – parduotuvė. 1 – paieškos juostos dešinėje apibrėžtas apskritas profilio ženklas. Šalia – atsidaręs meniu, 2 – apibrėžta pirmoji eilutė su keturių kvadratėlių ženklu.'
      marked: [Tvarkyti programas ir įrenginį]
      unmarked: {Atnaujinti viską: later}
  - title: Atnaujinkite programėlę
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę „App Store“. Viršuje dešinėje paspauskite savo nuotrauką ar raides (1), tada **Programų naujiniai** (2) ir **Atnaujinti viską**.
    image:
      src: media/shared/appupdate/path-iphone.svg
      alt: '„iPhone“ telefone – parduotuvė. 1 – viršuje dešinėje apibrėžtas apskritas profilio ženklas. Šalia – paskyros puslapis, 2 – apibrėžta eilutė su apskritos rodyklės ženklu.'
      marked: [Programų naujiniai]
      unmarked: {Atnaujinti viską: later}
  - title: Vis dar stringa?
    kind: read
    text: |
      Paleiskite telefoną iš naujo. Nepadėjo ir tai? Ištrinkite programėlę ir įdiekite ją iš naujo.
    warning: Ištrynus programėlę, joje laikomi duomenys gali dingti, o prisijungti teks iš naujo. Pirma įsitikinkite, kad žinote prisijungimo duomenis.
---
Kaip paleisti telefoną iš naujo, rodo pamoka [„Telefonas užstrigo? Paleiskite jį iš naujo“](lesson:56-restart-phone). Kaip vėl įdiegti programėlę, rodo pamoka [„Įsidiekite programėlę“](lesson:34-install-app).

Užstrigo programa kompiuteryje? Padės pamoka [„Programa užstrigo? Uždarykite ją“](lesson:120-frozen-program).
