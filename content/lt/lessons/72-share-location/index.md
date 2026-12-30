---
# Įrenginio pamoka: rodyti savo buvimo vietą artimam žmogui. Ne mokinio tekstas.
# Kodėl ši pamoka: dažnas prašymas – „parodyk, kur esi“ (pasivaikščiojimas, kelionė į ligoninę, susitikimas).
# Faktai (2026-12-25):
# - „Android“, „Google Maps“: profilio nuotrauka ar raidė › „Location sharing“ › „New share“ › kiek laiko › žmogus ›
#   „Share“; sustabdyti: „Location sharing“ › žmogus › „Stop“ (https://support.google.com/maps/answer/15437054).
# - „iPhone“, „Find My“: „People“ › pliusas › „Share My Location“, žmogus, „Send“, kiek laiko (valanda, iki dienos
#   pabaigos, neribotai); sustabdyti: „People“ › žmogus › „Stop Sharing My Location“; žmogui apie tai nepranešama
#   (https://support.apple.com/105104).
# Lietuviški žodžiai (2026-12-25): „Google Žemėlapiai“ – „Vietovės bendrinimas“, „Naujas bendrinimas“, „Bendrinti“,
#   „Sustabdyti“ (https://support.google.com/maps/answer/15437054?hl=lt); „Lokatorius“ – „Žmonės“, „Bendrinti mano vietą“,
#   „Siųsti“, „Stabdyti mano vietos bendrinimą“ (https://support.apple.com/lt-lt/guide/iphone/iph01954dc44/ios).
# Mygtukų vietų tikrame telefone niekas nematė, todėl unverified: tai sako.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/basics/loc-*.svg).
id: 72-share-location
status: published
order: 301
group: device
reviewed: 2026-12-25
unverified: "Žodžiai paimti iš lietuviškų Google ir Apple pagalbos puslapių; mygtukų vietos tikrame telefone niekas nematė"
title: Parodykite artimajam, kur esate
summary: Einate pasivaikščioti ar į ligoninę? Telefonas parodys artimam žmogui jūsų vietą žemėlapyje tiek laiko, kiek pasirinksite.
minutes: 4
recipe: how-to
level: everyday
teaches: [share-location]
skills: {share-location: Parodyti savo vietą artimam žmogui}
uses: [find-way]
platforms: [android, iphone]
sensitive: true
short:
  - „Android“ telefone atidarykite programėlę „Google Žemėlapiai“, „iPhone“ telefone – „Lokatorius“.
  - Pradėkite vietos bendrinimą ir pasirinkite artimą žmogų.
  - Pasirinkite, kiek laiko rodyti, pavyzdžiui, valandą.
  - Vietą rodykite tik tiems, kuriais pasitikite. Nebereikia? Sustabdykite.
steps:
  - title: Pradėkite bendrinti vietą
    kind: do
    only: [android]
    away: true
    text: Atidarykite programėlę „Google Žemėlapiai“. Viršuje dešinėje paspauskite savo apvalią nuotrauką ar raidę (1). Tada paspauskite **Vietovės bendrinimas** (2) ir **Naujas bendrinimas**.
    image:
      src: media/shared/basics/loc-open-android.svg
      alt: 'Du „Android“ telefonai. 1 – žemėlapio viršuje dešinėje apibrėžta apvali nuotrauka. 2 – atsidariusiame sąraše apibrėžta eilutė su vietos smeigtuku.'
      marked: [Vietovės bendrinimas]
      unmarked: {Naujas bendrinimas: later}
    tip: Programėlė vadinasi „Maps“? Tai ta pati – žemėlapis su spalvotu smeigtuku.
  - title: Pradėkite bendrinti vietą
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę „Lokatorius“ – žalią apskritimą su tašku. Apačioje paspauskite **Žmonės** (1). Paspauskite pliusą ir **Bendrinti mano vietą** (2). Įrašykite žmogaus vardą ir paspauskite **Siųsti**.
    image:
      src: media/shared/basics/loc-open-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – apačioje kairėje apibrėžta pirmoji skiltis. 2 – paspaudus pliusą, apibrėžta eilutė su vietos smeigtuku.'
      marked: [Žmonės, Bendrinti mano vietą]
      unmarked: {Siųsti: later}
    tip: Pradžios ekrane jos nėra? Perbraukite per ekrano vidurį žemyn ir parašykite „Lokatorius“.
  - title: Pasirinkite, kiek laiko ir kam
    kind: do
    only: [android]
    away: true
    text: Pasirinkite, kiek laiko rodyti vietą, pavyzdžiui, valandą (1). Paspauskite artimo žmogaus nuotrauką ar vardą, tada **Bendrinti** (2).
    image:
      src: media/shared/basics/loc-time.svg
      alt: 'Telefonas su pasirinkimais. 1 – apibrėžtas pirmasis pasirinkimas su laikrodžiu. 2 – apačioje apibrėžtas mėlynas mygtukas.'
      marked: [Bendrinti]
    tip: Rinkitės trumpiausią laiką, kurio užtenka. Žmogaus sąraše nėra? Paspauskite paieškos laukelį ir įrašykite jo vardą.
    warning: Vietą rodykite tik žmonėms, kuriais pasitikite. Nepažįstamasis prašo parodyti, kur esate? Nerodykite.
  - title: Pasirinkite, kiek laiko
    kind: do
    only: [iphone]
    away: true
    text: Telefonas klausia, kiek laiko rodyti vietą. Pasirinkite, pavyzdžiui, valandą (1). Atsirado mėlynas mygtukas? Paspauskite ir jį (2).
    image:
      src: media/shared/basics/loc-time.svg
      alt: 'Telefonas su pasirinkimais. 1 – apibrėžtas pirmasis pasirinkimas su laikrodžiu. 2 – apačioje apibrėžtas mėlynas mygtukas.'
    tip: Rinkitės trumpiausią laiką, kurio užtenka.
    warning: Vietą rodykite tik žmonėms, kuriais pasitikite. Nepažįstamasis prašo parodyti, kur esate? Nerodykite.
  - title: Sustabdykite, kai nebereikia
    kind: do
    only: [android]
    away: true
    text: Grįžkite ten, kur pradėjote, ir paspauskite žmogaus vardą. Apačioje paspauskite **Sustabdyti** (1).
    image:
      src: media/shared/basics/loc-stop.svg
      alt: Žmogaus puslapis telefone. 1 – apačioje apibrėžtas sustabdymo mygtukas.
      marked: [Sustabdyti]
    tip: Sąraše yra žmogus, kurio nesitikėjote? Paspauskite jo vardą ir lygiai taip sustabdykite.
  - title: Sustabdykite, kai nebereikia
    kind: do
    only: [iphone]
    away: true
    text: Grįžkite ten, kur pradėjote, ir paspauskite žmogaus vardą. Apačioje paspauskite **Stabdyti mano vietos bendrinimą** (1) ir patvirtinkite.
    image:
      src: media/shared/basics/loc-stop.svg
      alt: Žmogaus puslapis telefone. 1 – apačioje apibrėžtas sustabdymo mygtukas.
      marked: [Stabdyti mano vietos bendrinimą]
    tip: Sąraše yra žmogus, kurio nesitikėjote? Paspauskite jo vardą ir lygiai taip sustabdykite.
---
Žmogus mato jūsų vietą tik tol, kol jūs leidžiate.
