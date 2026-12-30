---
# Telefono pamoka: pokalbis vyksta, bet nieko negirdėti – garsas nukeliavo per „Bluetooth“ į ausines, automobilį ar
#   kolonėlę; grąžinti jį į telefoną. Ne mokinio tekstas.
# Kodėl ši pamoka: telefonas pats prisijungia prie anksčiau susietų ausinių ar automobilio, net jei žmogus jų
#   nenaudoja; pokalbis prasideda, o ausyje tylu. Kaimynės: 59 (pagarsinti pokalbį), 177 (automobilis).
# Faktai (skaityta 2026-12-28):
# - „Google“ „Telefono“ programos pagalba 2811745 (lietuviškai): mygtukas „Garsiakalbis“ perjungia ausinę, telefono
#   garsiakalbį ir „Bluetooth“ ausines (meniu eilučių pavadinimai nepatikrinti, todėl tekste – ženklai).
# - „Apple“ „iPhone“ naudotojo vadovas iph3c9951d7 (lietuviškai): „palieskite garso mygtuką, tada pasirinkite garso
#   paskirties vietą“.
# - „Bluetooth“ išjungus, garsas grįžta į telefoną (abiejose sistemose ryšys su prietaisu nutrūksta).
# Paveikslėliai – piešiniai be žodžių (media/shared/callaudio/).
id: 430-call-no-sound
status: published
unverified: "„Android“ garso sąrašo eilučių pavadinimai ir tvarka nepatikrinti; ekranai nupiešti pagal pagalbą"
order: 699
group: device
reviewed: 2026-12-28
title: Skambinate, bet nieko negirdite? Grąžinkite garsą į telefoną
summary: Pokalbis vyksta, o ausyje tylu? Garsas greičiausiai nukeliavo į belaides ausines ar automobilį. Vienu paspaudimu grąžinsite jį į telefoną.
minutes: 2
recipe: how-to
level: everyday
teaches: [call-audio-phone]
uses: [call-sound]
skills: {call-audio-phone: Grąžinti pokalbio garsą į telefoną}
platforms: [android, iphone]
short:
  - Garsas nukeliavo per „Bluetooth“ į ausines, automobilį ar kolonėlę.
  - Pokalbio metu paspauskite garsiakalbio mygtuką – atsiras sąrašas.
  - Sąraše pasirinkite eilutę su telefono ragelio ženklu („iPhone“ telefone – eilutę „iPhone“).
  - Greičiausias būdas – išjungti „Bluetooth“. Garsas iškart grįš į telefoną.
steps:
  - title: Kaip tai atrodo
    kind: read
    text: Pokalbis vyksta, laikas skaičiuojamas, bet ausyje tylu. Dažniausiai garsas nukeliavo per „Bluetooth“ į belaides ausines, automobilį ar kolonėlę – telefonas prie jų prisijungė pats. Pašnekovo balsas skamba ten, ne telefone.
    image:
      src: media/shared/callaudio/lost.svg
      alt: 'Telefonas su pokalbio ekranu. Nuo jo punktyrinės linijos su „Bluetooth“ ženklu veda į ausinių dėklą ir į automobilį, šalia jų – garso bangos.'
  - title: Grąžinkite garsą į telefoną
    kind: do
    away: true
    only: [android]
    text: Pokalbio metu paspauskite garsiakalbio mygtuką (1). Atsiradusiame sąraše pasirinkite eilutę su telefono ragelio ženklu (2). Pašnekovą vėl girdėsite prie ausies.
    image:
      src: media/shared/callaudio/android.svg
      alt: 'Du telefonai su pokalbio ekranu. 1 – apibrėžtas garsiakalbio mygtukas. 2 – kitame ekrane atsiradusiame sąraše apibrėžta pirmoji eilutė su ragelio ženklu.'
    tip: Sąrašas neatsirado? Perbraukite nuo ekrano viršaus žemyn ir išjunkite „Bluetooth“.
  - title: Grąžinkite garsą į telefoną
    kind: do
    away: true
    only: [iphone]
    text: Pokalbio metu paspauskite garso mygtuką (1). Sąraše pasirinkite **iPhone** (2). Pašnekovą vėl girdėsite prie ausies.
    image:
      src: media/shared/callaudio/iphone.svg
      alt: 'Du telefonai su tamsiu pokalbio ekranu. 1 – apibrėžtas garsiakalbio mygtukas. 2 – kitame ekrane atsiradusiame sąraše apibrėžta pirmoji eilutė su ragelio ženklu.'
      marked: [iPhone]
    tip: Greičiausias būdas – valdymo centre išjungti „Bluetooth“. Garsas iškart grįš į telefoną.
---
Girdite, bet per tyliai? [Pagarsinkite pokalbį](lesson:59-call-sound). Norite kalbėti per automobilio garsiakalbius? [Prijunkite prie jo telefoną](lesson:177-car-bluetooth).
