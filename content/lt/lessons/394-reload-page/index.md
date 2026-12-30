---
# Interneto pamoka: įkelti puslapį iš naujo – „Chrome“ kompiuteryje ir „Android“ telefone, „Safari“ „iPhone“.
#   Ne mokinio tekstas.
# Kodėl ši pamoka: pusiau įsikėlęs puslapis ar senos naujienos dažnai pasitaiso vienu mygtuku, o daug kas uždaro
#   naršyklę ar perkrauna kompiuterį. Kartu – kada geriau palaukti (mokėjimas).
# Faktai (skaityta 2026-12-28):
# - „Chromium“ lietuvių vertimų failas (components/strings/components_strings_lt.xtb, šaka main; rasta pagal angliškų
#   pranešimų ID): sugedusio puslapio užrašas „Oi!“, „Rodant šį tinklalapį įvyko nenumatyta klaida.“, mygtukas „Įkelti
#   iš naujo“. „Chrome“ pagalba 6098869: „Aw, Snap!“ reiškia įkėlimo bėdą; padeda įkelti iš naujo ir uždaryti
#   nenaudojamus skirtukus.
# - „Chrome“ pagalba 6098869 (lietuviškai), kompiuteris: „viršuje kairėje pasirinkite „Iš naujo įkelti šį puslapį““;
#   „Android“: „palieskite „Daugiau“ › „Atnaujinti““.
# - „Chrome“ sparčiųjų klavišų pagalba 157179 (lietuviškai), „Windows“: F5 arba „Ctrl“ + r („Įkelti dabartinį puslapį
#   iš naujo“). „Mac“ klavišų derinio nepatikrinome, todėl jo nerašome.
# - „ChromeOS“ klaviatūros pagalba 1047364 (lietuviškai): viršutinės eilės klavišas „Atnaujinti dabartinį puslapį“.
# - „Apple“ „iPhone“ naudotojo vadovas iph1fbef4daa (iOS 27): „Refresh the page: Pull down from the top of the page“;
#   kompaktiškoje juostoje – mygtukas „Reload“.
# Paveikslėliai – piešiniai be žodžių (media/shared/reload/).
id: 394-reload-page
status: published
unverified: "„Android“ meniu ir „iPhone“ juosta nupiešti pagal pagalbą; mygtukų vieta gali skirtis"
order: 663
group: internet
reviewed: 2026-12-28
title: Puslapis įsikėlė ne iki galo? Įkelkite jį iš naujo
summary: Pusiau įsikėlusį ar pasenusį puslapį dažnai pataiso vienas mygtukas – apskrita rodyklė.
minutes: 2
recipe: how-to
level: everyday
teaches: [reload-page]
skills: {reload-page: Įkelti puslapį iš naujo}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Apskrita rodyklė įkelia puslapį iš naujo.
  - Kompiuterio naršyklėje „Chrome“ ji yra viršuje kairėje, šalia adreso.
  - „Android“ telefono naršyklėje „Chrome“ paspauskite tris taškus, tada apskritą rodyklę meniu viršuje.
  - „iPhone“ telefono naršyklėje „Safari“ apskrita rodyklė yra apatinėje juostoje. Telefone galima ir patraukti puslapį žemyn.
steps:
  - title: Kada tai padės
    kind: read
    text: Įkelti iš naujo verta, kai puslapis rodo ne tai, ko tikitės. Kada tai padės?
    compare:
      - text: Puslapis įsikėlė pusiau, trūksta paveikslėlių
        why: Tinka. Antrą kartą jis dažnai įsikelia visas.
        good: true
      - text: Naujienų puslapis vis dar rodo rytines naujienas
        why: Tinka. Pamatysite naujausias.
        good: true
      - text: Mokate už pirkinį, ir puslapis ilgai neįsikelia
        why: Ne. Palaukite – mokėjimo puslapiuose dažnai prašoma jų neįkelti iš naujo, kad mokėjimas nepasikartotų.
        good: false
  - title: Kompiuteryje
    kind: do
    away: none
    only: [windows, mac, chromebook]
    text: Pabandykite šiame puslapyje. „Chrome“ naršyklėje viršuje kairėje, šalia adreso, spustelėkite apskritą rodyklę (1).
    image:
      src: media/shared/reload/computer.svg
      alt: 'Kompiuterio ekrane – pusiau įsikėlęs puslapis su pilku langeliu. 1 – viršuje kairėje, šalia adreso, apibrėžta apskrita rodyklė.'
    tip: „Windows“ kompiuteryje tą patį padaro klavišas F5, „Chromebook“ – klavišas su apskrita rodykle viršutinėje eilėje.
  - title: „Android“ telefone
    kind: do
    away: none
    only: [android]
    text: Pabandykite šiame puslapyje. „Chrome“ naršyklėje viršuje dešinėje paspauskite tris taškus (1), tada apskritą rodyklę viršutinėje meniu eilėje (2).
    image:
      src: media/shared/reload/android.svg
      alt: 'Du telefonai. 1 – puslapio viršuje dešinėje apibrėžti trys taškai. 2 – atsidariusio meniu viršutinėje eilėje apibrėžta apskrita rodyklė.'
    tip: Greičiau – patraukite puslapio viršų pirštu žemyn ir atleiskite.
  - title: „iPhone“ telefone
    kind: do
    away: none
    only: [iphone]
    text: Pabandykite šiame puslapyje. „Safari“ naršyklėje apatinėje juostoje, adreso dešinėje, paspauskite apskritą rodyklę (1).
    image:
      src: media/shared/reload/iphone.svg
      alt: '„iPhone“ ekrane – pusiau įsikėlęs puslapis su pilku langeliu. 1 – apatinėje juostoje, adreso dešinėje, apibrėžta apskrita rodyklė.'
    tip: Greičiau – patraukite puslapio viršų pirštu žemyn ir atleiskite.
---
Puslapis vis tiek neįsikelia? Patikrinkite, ar gerai įrašytas adresas. Neatsidaro joks puslapis? Tikriausiai kaltas internetas – [raskite, kur bėda](lesson:210-internet-down).

„Chrome“ vietoj puslapio rodo užrašą „Oi!“? Paspauskite po juo esantį mygtuką „Įkelti iš naujo“ – jis daro tą patį. Kartojasi? Uždarykite nereikalingus skirtukus.
