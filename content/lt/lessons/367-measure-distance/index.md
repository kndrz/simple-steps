---
# Gyvenimo pamoka: „Google Žemėlapiuose“ išmatuoti atstumą tiesiomis linijomis (pasivaikščiojimas, tvora, vamzdis).
#   Ne mokinio tekstas.
# Kodėl ši pamoka: kiek kilometrų aplink ežerą, kiek metrų tvoros ar kabelio reikės – žmonės spėja iš akies arba
#   eina matuoti žingsniais; žemėlapis atstumą parodo per minutę.
# Faktai (skaityta 2026-12-28): „Google“ žemėlapių pagalba „Atstumo tarp taškų matavimas“
#   (https://support.google.com/maps/answer/1628031?hl=lt). „Android“: „Palieskite ir palaikykite bet kurioje
#   žemėlapio vietoje, kuri nėra vietos pavadinimas ar piktograma“ – atsiranda raudonas smeigtukas; „Išmatuoti
#   atstumą“; žemėlapį stumti, kad juodas apskritimas būtų ant kito taško; apačioje dešinėje „Pridėti tašką“;
#   bendras atstumas apačioje (km); „Anuliuoti“ pašalina paskutinį tašką; baigus – rodyklė atgal viršuje kairėje.
#   „iPhone“ skirtukas rodo angliškus žodžius („Measure distance“, „Add point“, „Undo“), todėl jų lietuviški
#   atitikmenys – spėjimas (unverified). Kompiuteris: dešiniuoju pelės klavišu spustelėti pradžios tašką,
#   „Išmatuoti atstumą“, spustelėti kitus taškus, atstumas apačioje, taškas pašalinamas jį spustelėjus,
#   apačioje esančioje kortelėje „Uždaryti“.
# Paveikslėliai: nauji piešiniai be žodžių media/shared/measure/ (telefone smeigtukas ir kortelė; juodas
#   apskritimas ir mygtukas; kompiuteryje meniu; linija ir atstumas).
# Šalia: 39 (kelias), 294 (kelios stotelės), 163 (žemėlapis be interneto).
id: 367-measure-distance
status: published
unverified: "„iPhone“ programėlės mygtukų (Išmatuoti atstumą, Pridėti tašką, Anuliuoti) lietuviškai niekas nematė"
order: 636
group: life
reviewed: 2026-12-28
title: Ar toli? Išmatuokite atstumą žemėlapyje
summary: Kiek kilometrų aplink ežerą, kiek metrų tvoros reikės? „Google Žemėlapiai“ išmatuos atstumą tarp kelių vietų – be ruletės ir be spėliojimo.
minutes: 3
recipe: how-to
level: everyday
teaches: [measure-distance]
skills: {measure-distance: Išmatuoti atstumą „Google“ žemėlapiuose}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Telefone palaikykite pirštą ant tuščios vietos žemėlapyje ir paspauskite **Išmatuoti atstumą**.
  - Pastumkite žemėlapį iki kito taško ir paspauskite **Pridėti tašką**.
  - Kompiuteryje dešiniuoju pelės mygtuku spustelėkite pradžios tašką, pasirinkite **Išmatuoti atstumą** ir spustelėkite kitus taškus.
  - Visas atstumas parašytas apačioje.
steps:
  - title: Spėti ar išmatuoti?
    kind: read
    text: Norite žinoti, kiek kilometrų aplink ežerą ar kiek metrų tvoros reikės. Kaip sužinoti?
    compare:
      - text: Spėti iš akies
        why: Lengva suklysti, ir tvoros nupirksite per mažai.
        good: false
      - text: Išmatuoti žemėlapyje
        why: Tinka. Žemėlapis parodys atstumą kilometrais ar metrais.
        good: true
  - title: Pažymėkite pradžią
    kind: do
    only: [android, iphone]
    away: true
    text: Atidarykite programėlę „Google Žemėlapiai“. Palaikykite pirštą ant tuščios vietos (1), kol atsiras raudonas smeigtukas. Kortelėje apačioje paspauskite **Išmatuoti atstumą** (2).
    image:
      src: media/shared/measure/phone-start.svg
      alt: 'Du telefonai su žemėlapiu. 1 – apibrėžtas raudonas smeigtukas. 2 – apačioje atsiradusioje kortelėje apibrėžta eilutė su liniuote.'
      marked: [Išmatuoti atstumą]
    tip: Programėlės nėra? „iPhone“ telefone įdiekite ją iš „App Store“.
  - title: Pridėkite kitą tašką
    kind: do
    only: [android, iphone]
    away: true
    text: Pastumkite žemėlapį, kad juodas apskritimas (1) būtų ant kito taško. Paspauskite **Pridėti tašką** (2). Visas atstumas parašytas apačioje (3).
    image:
      src: media/shared/measure/phone-add.svg
      alt: 'Telefonas su žemėlapiu. 1 – linijos gale apibrėžtas juodas apskritimas. 2 – apačioje dešinėje apibrėžtas mėlynas mygtukas. 3 – apačioje kairėje apibrėžtas atstumas.'
      marked: [Pridėti tašką]
    tip: Taškas ne ten? Paspauskite **Anuliuoti** – paskutinis taškas dings.
  - title: Pažymėkite pradžią
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://www.google.com/maps, name: Google Žemėlapiai}
    text: |
      „Google Žemėlapiai“ atsidarys naujame skirtuke.
    there: Ten dešiniuoju pelės mygtuku spustelėkite pradžios tašką (1). Pasirinkite **Išmatuoti atstumą** (2).
    image:
      src: media/shared/measure/computer-start.svg
      alt: 'Naršyklės langas su žemėlapiu. 1 – apibrėžtas taškas ant žemėlapio. 2 – šalia atsidariusiame meniu apibrėžta apatinė eilutė.'
      marked: [Išmatuoti atstumą]
  - title: Pridėkite kitą tašką
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: Spustelėkite kitą tašką (1) – atsiras linija. Taip pridėkite kelis. Visas atstumas parašytas apačioje (2).
    image:
      src: media/shared/measure/computer-line.svg
      alt: 'Naršyklės langas su žemėlapiu. Linija jungia tris taškus, 1 – apibrėžtas paskutinis. 2 – apačioje, kortelėje, apibrėžtas atstumas.'
    tip: Taškas ne ten? Spustelėkite jį – jis dings. Baigę kortelėje apačioje spustelėkite **Uždaryti**.
---
Matuojama tiesiomis linijomis. Kaip sužinoti, kiek užtruks kelionė keliais ar takais, rodo pamoka [„Raskite kelią telefonu“](lesson:39-find-way).
