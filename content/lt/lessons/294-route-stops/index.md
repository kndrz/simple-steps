---
# Buities pamoka: kelios vietos viename „Google“ žemėlapių maršrute. Ne mokinio tekstas.
# Kodėl ši pamoka: meistras per rytą važiuoja pas tris klientus, kitas žmogus pakeliui namo užsuka į vaistinę ir
# parduotuvę; vienas maršrutas eilės tvarka vietoj trijų paieškų. 39 pamoka (kelias į vieną vietą) ir 281 – šalia.
# Faktai (skaityta 2026-12-27, https://support.google.com/maps/answer/144339?hl=lt, „Android“, „iPhone“ ir kompiuterio
# skirtukai, skiltis „Kelių kelionės tikslų pridėjimas „Google“ žemėlapiuose“):
# - Telefone: „Ieškokite kelionės tikslo arba palieskite jį žemėlapyje“, „Apačioje kairėje palieskite „Nuorodos““,
#   „Viršuje dešinėje palieskite „Daugiau““ › „Redaguoti stoteles“, „Baigę palieskite „Atlikta““; tvarką keisti –
#   „Pertvarkyti“ (laikyti ir tempti).
# - Kompiuteryje: „Spustelėkite „Nuorodos““, „Spustelėkite „Pridėti kelionės tikslą““ po įvestais tikslais,
#   „Jei norite gauti nuorodų, spustelėkite maršrutą“.
# - „Galite pridėti iki devynių stotelių, įskaitant galutinę paskirties vietą“; „visais judėjimo režimais, išskyrus
#   viešąjį transportą ar skrydžius“.
# - Eilutės su pliusu ir dviejų brūkšnelių pavadinimų pagalba nesako: pamoka rodo jų vietą piešinyje.
# Paveikslėliai – piešiniai be žodžių (media/shared/stops/): maršrutas per kelias vietas; telefone – vietos kortelė ir
# nuorodos, meniu ir sąrašas su pliusu, tempimas ir mygtukas; kompiuteryje – kortelė, laukeliai, maršrutai.
id: 294-route-stops
status: published
order: 563
group: life
reviewed: 2026-12-27
unverified: "Eiga paimta iš „Google“ žemėlapių pagalbos puslapio; eilutės su pliusu ir dviejų brūkšnelių tikrame ekrane niekas nematė"
title: Kelios vietos vienoje kelionėje? Sudėkite jas į vieną maršrutą
summary: Trys klientai per rytą arba vaistinė, parduotuvė ir mama pakeliui namo? Žemėlapis nuves per visas vietas iš eilės.
minutes: 3
recipe: how-to
level: everyday
teaches: [route-stops]
uses: [type-text, find-way]
skills: {route-stops: Sudėti kelias vietas į vieną maršrutą}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - „Google“ žemėlapiuose raskite pirmą vietą ir paspauskite **Nuorodos**.
  - Telefone viršuje dešinėje paspauskite tris taškus, tada **Redaguoti stoteles**, ir pridėkite kitas vietas.
  - Kompiuteryje spustelėkite **Pridėti kelionės tikslą**.
  - Vietas sudėliokite eilės tvarka. Iš viso telpa iki devynių vietų.
steps:
  - title: Vienas maršrutas vietoj trijų
    kind: read
    text: Užuot ieškoję kiekvienos vietos atskirai, sudėkite jas į vieną maršrutą. Žemėlapis parodys visą kelią ir kiek truks kelionė. Tinka važiuojant automobiliu ar dviračiu ir einant pėsčiomis, bet ne viešuoju transportu.
    image:
      src: media/shared/stops/idea.svg
      alt: 'Žemėlapis, kuriame viena linija jungia mėlyną tašką ir tris raudonus smeigtukus – kelias per kelias vietas iš eilės.'
  - title: Raskite pirmą vietą
    kind: do
    only: [android, iphone]
    away: true
    text: Atidarykite programėlę „Google Žemėlapiai“ ir raskite pirmą vietą. Paspauskite **Nuorodos** (1), tada viršuje dešinėje tris taškus (2).
    image:
      src: media/shared/stops/directions-phone.svg
      alt: 'Du telefonai. 1 – vietos kortelėje apibrėžtas mėlynas mygtukas. 2 – kitame ekrane, virš dviejų laukelių, apibrėžti trys taškai viršuje dešinėje.'
      marked: [Nuorodos]
    tip: Programėlės nėra? „iPhone“ telefone įdiekite programėlę „Google Žemėlapiai“ iš „App Store“.
  - title: Pridėkite kitą vietą
    kind: do
    only: [android, iphone]
    away: true
    text: Paspauskite **Redaguoti stoteles** (1). Tada paspauskite eilutę su pliusu (2) ir įrašykite kitą vietą.
    image:
      src: media/shared/stops/stops-phone.svg
      alt: 'Du telefonai. 1 – meniu apibrėžta pirma eilutė. 2 – vietų sąraše po dviem vietomis apibrėžta eilutė su pliuso ženklu.'
      marked: [Redaguoti stoteles]
    tip: Taip pridėkite tiek vietų, kiek reikia. Iš viso telpa iki devynių.
  - title: Sudėliokite eilės tvarka
    kind: do
    only: [android, iphone]
    away: true
    text: Laikykite pirštą ant dviejų brūkšnelių prie vietos (1) ir tempkite ją aukštyn ar žemyn. Baigę paspauskite **Atlikta** (2).
    image:
      src: media/shared/stops/order-phone.svg
      alt: 'Telefone keturių vietų sąrašas. 1 – prie trečios vietos apibrėžti du brūkšneliai, rodyklė rodo aukštyn. 2 – apačioje apibrėžtas mėlynas mygtukas.'
      marked: [Atlikta]
  - title: Raskite pirmą vietą
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://www.google.com/maps, name: Google Žemėlapiai}
    text: |
      „Google Žemėlapiai“ atsidarys naujame skirtuke.
    there: Ten įrašykite pirmą vietą ir vietos kortelėje spustelėkite **Nuorodos** (1).
    image:
      src: media/shared/stops/directions-computer.svg
      alt: 'Naršyklės langas su žemėlapiu ir smeigtuku. Kairėje vietos kortelė, 1 – joje apibrėžtas mėlynas mygtukas.'
      marked: [Nuorodos]
  - title: Pridėkite kitą vietą
    kind: do
    only: [windows, mac, chromebook]
    text: Po dviem laukeliais spustelėkite **Pridėti kelionės tikslą** (1) ir įrašykite kitą vietą (2). Taip pridėkite visas vietas.
    image:
      src: media/shared/stops/add-computer.svg
      alt: 'Naršyklės langas. Kairėje du laukeliai, 1 – po jais apibrėžta eilutė su pliusu. 2 – apibrėžtas naujas tuščias laukelis.'
      marked: [Pridėti kelionės tikslą]
  - title: Sudėliokite ir pasirinkite maršrutą
    kind: do
    only: [windows, mac, chromebook]
    text: Vietas tempkite pele aukštyn ar žemyn (1), kol jos bus iš eilės. Tada spustelėkite maršrutą (2) – pamatysite visą kelią.
    image:
      src: media/shared/stops/route-computer.svg
      alt: 'Naršyklės langas. Kairėje keturi laukeliai, 1 – trečias apibrėžtas, rodyklė rodo aukštyn. 2 – po jais apibrėžtas maršruto langelis; žemėlapyje linija per visas vietas.'
---
Telefone paspauskite **Pradėti** – žemėlapis ves nuo vienos vietos prie kitos. Kaip keliauti pagal nurodymus, rodo pamoka [„Raskite kelią telefonu“](lesson:39-find-way).

Prieš išvažiuodami patikrinkite, ar visos vietos tuo metu bus atidarytos – [„Pažiūrėkite darbo laiką prieš eidami“](lesson:117-opening-hours).
