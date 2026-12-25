---
# Kasdienė pamoka: prijungti belaides „Bluetooth“ ausines prie telefono. Ne mokinio tekstas.
# Faktai patikrinti 2026-12-25:
# - „Android“: perbraukite nuo viršaus, palaikykite „Bluetooth“ ženklą › „Pair new device“ › įrenginio pavadinimas;
#   vėliau – „Saved devices“ (https://support.google.com/android/answer/9417604). PIN prašo? „0000“ arba „1234“.
# - „iPhone“: „Settings“ › „Bluetooth“, įjungti › paspausti priedo pavadinimą sąraše; jei nėra – įjungti jo
#   susiejimo režimą pagal instrukciją (https://support.apple.com/HT204091).
# - Susiejimo režimas: daugumoje ausinių – atidaryti dėklą ir palaikyti mygtuką, kol mirksi lemputė; tiksliai –
#   ausinių instrukcijoje (tip).
# - Lietuviški „Google“, „Samsung“ ir „Apple“ žodžiai („Susieti naują įrenginį“, „Nustatymai“) paimti ne nuo tikro
#   ekrano: todėl unverified.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/bluetooth/*.svg).
id: 58-bluetooth
status: published
unverified: lietuviški telefonų meniu žodžiai paimti ne nuo tikro ekrano
order: 280
group: device
reviewed: 2026-12-25
title: Prijunkite belaides ausines
summary: Nupirkote belaides ausines? Vieną kartą jas susiesite su telefonu, o vėliau jos prisijungs pačios.
minutes: 4
recipe: how-to
level: everyday
teaches: [pair-bluetooth]
skills: {pair-bluetooth: Prijungti belaides ausines prie telefono}
platforms: [android, iphone]
short:
  - Atidarykite ausinių dėklą ir palaikykite jo mygtuką, kol lemputė ims mirksėti.
  - „Android“ telefone perbraukite nuo viršaus, palaikykite „Bluetooth“ ženklą ir paspauskite **Susieti naują įrenginį**.
  - „iPhone“ telefone atverkite **Nustatymai** ir paspauskite „Bluetooth“.
  - Sąraše paspauskite ausinių pavadinimą.
steps:
  - title: Kaip tai veikia
    kind: read
    text: Pirmą kartą ausines reikia susieti su telefonu. Tam jos turi „ieškoti draugo“ – dažniausiai palaikote dėklo mygtuką (1), kol lemputė (2) ima mirksėti.
    image:
      src: media/shared/bluetooth/earbuds-case.svg
      alt: 'Atidarytas ausinių dėklas su dviem ausinėmis. 1 – apačioje apibrėžtas mygtukas. 2 – priekyje apibrėžta mirksinti lemputė.'
  - title: Įjunkite susiejimą ausinėse
    kind: do
    away: true
    text: Įdėkite ausines į dėklą ir atidarykite dangtelį. Palaikykite dėklo mygtuką (1), kol lemputė (2) ims mirksėti.
    image:
      src: media/shared/bluetooth/earbuds-case.svg
      alt: 'Atidarytas ausinių dėklas su dviem ausinėmis. 1 – apačioje apibrėžtas mygtukas. 2 – priekyje apibrėžta mirksinti lemputė.'
    tip: Mygtuko nėra? Pažiūrėkite ausinių instrukciją – kartais reikia palaikyti pirštą ant pačių ausinių.
  - title: Atverkite „Bluetooth“
    kind: do
    only: [android]
    away: true
    text: Perbraukite nuo ekrano viršaus žemyn. Palaikykite pirštą ant „Bluetooth“ ženklo (1), tada paspauskite **Susieti naują įrenginį** (2).
    image:
      src: media/shared/bluetooth/bt-android.svg
      alt: 'Du „Android“ telefonai. 1 – greitųjų nustatymų plytelė su „Bluetooth“ ženklu, apibrėžta. 2 – kitame lange apibrėžta eilutė su pliusu.'
      marked: [Susieti naują įrenginį]
    tip: 'Tokios eilutės nėra? „Samsung“ telefone ausinės iškart rodomos skiltyje „Galimi įrenginiai“.'
  - title: Atverkite „Bluetooth“
    kind: do
    only: [iphone]
    away: true
    text: Atverkite **Nustatymai** ir paspauskite **Bluetooth** (1). Jungiklis išjungtas? Įjunkite jį (2).
    image:
      src: media/shared/bluetooth/bt-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – nustatymų sąraše apibrėžta eilutė su „Bluetooth“ ženklu. 2 – kitame lange viršuje apibrėžtas jungiklis.'
      marked: [Bluetooth]
      unmarked: {Nustatymai: earlier}
    tip: Nustatymai – pilkas krumpliaratis pradžios ekrane.
  - title: Pasirinkite ausines
    kind: do
    away: true
    text: Po kelių sekundžių sąraše atsiras jūsų ausinių pavadinimas (1). Paspauskite jį ir, jei telefonas paklaus, patvirtinkite.
    image:
      src: media/shared/bluetooth/bt-list-phone.svg
      alt: 'Telefone įrenginių sąrašas. 1 – apibrėžta eilutė su ausinių ženklu. Dešinėje ji padidinta.'
    tip: Prašo PIN kodo? Įrašykite 0000 arba 1234. Ausinių sąraše nėra? Vėl palaikykite dėklo mygtuką.
  - title: Pasiklausykite
    kind: do
    away: true
    text: Įsidėkite ausines ir paleiskite dainą ar vaizdo įrašą – garsas eis į ausines (1). Kitą kartą užteks atidaryti dėklą – jos prisijungs pačios.
    image:
      src: media/shared/bluetooth/bt-list-phone.svg
      alt: 'Telefone įrenginių sąrašas. 1 – apibrėžta eilutė su ausinių ženklu. Dešinėje ji padidinta.'
    tip: Garsas vis tiek telefone? Vėl atverkite „Bluetooth“ ir sąraše paspauskite ausinių pavadinimą.
---
Ausines galite susieti ir su kompiuteriu – principas tas pats: susiejimo režimas, tada „Bluetooth“ sąraše jų pavadinimas.
