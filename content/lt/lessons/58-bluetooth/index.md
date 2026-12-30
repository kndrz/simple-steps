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
#   ekrano: todėl unverified. 2026-12-25 sutikrinta lietuviškai: „Susieti naują įrenginį“ – „Google“ pagalba
#   (https://support.google.com/android/answer/9075925?hl=lt; ten sąrašas – „Pasiekiami įrenginiai“). „Samsung“
#   puslapis (https://www.samsung.com/lt/support/mobile-devices/how-to-pair-galaxy-buds-using-bluetooth-in-samsung-one-ui-8/)
#   rašo „Nustatymai“ › „Ryšiai“ › „Bluetooth“, o „Galaxy Buds“ jungia langas „QuickPair“ su „Jungtis“; žodžio
#   „Galimi įrenginiai“ nepatvirtina.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/bluetooth/*.svg).
id: 58-bluetooth
status: published
unverified: "„Susieti naują įrenginį“ sutikrintas su „Google“ pagalba lietuviškai (2026-12-25); „Samsung“ sąrašo pavadinimas „Galimi įrenginiai“ dar nepatvirtintas; nuo tikro ekrano niekas neperskaitė"
order: 280
group: device
reviewed: 2026-12-25
title: Prijunkite belaides ausines
summary: Nusipirkote belaides ausines? Vieną kartą jas susiesite su telefonu, o vėliau jos prisijungs pačios.
minutes: 4
recipe: how-to
level: everyday
teaches: [pair-bluetooth]
skills: {pair-bluetooth: Prijungti belaides ausines prie telefono}
platforms: [android, iphone]
short:
  - Atidarykite ausinių dėklą prie telefono. Iššoko langas su ausinėmis? Paspauskite jame mygtuką – ir viskas.
  - Neiššoko? Palaikykite nuspaudę dėklo mygtuką, kol lemputė ims mirksėti.
  - „Android“ telefone perbraukite nuo ekrano viršaus žemyn, palaikykite pirštą ant „Bluetooth“ ženklo ir paspauskite **Susieti naują įrenginį**.
  - „iPhone“ telefone atidarykite programėlę **Nustatymai** ir paspauskite **„Bluetooth“**.
  - Sąraše paspauskite ausinių pavadinimą.
steps:
  - title: Kaip tai veikia
    kind: read
    text: Ausines su telefonu susiesite vieną kartą – vėliau jos prisijungs pačios. Siejamos ausinės ieško telefono, o jų lemputė (2) mirksi. Kad jos pradėtų ieškoti, dažniausiai reikia palaikyti nuspaustą dėklo mygtuką (1).
    image:
      src: media/shared/bluetooth/earbuds-case.svg
      alt: 'Atidarytas ausinių dėklas su dviem ausinėmis. 1 – apačioje apibrėžtas mygtukas. 2 – priekyje apibrėžta mirksinti lemputė.'
  - title: Įjunkite susiejimą ausinėse
    kind: do
    away: none
    text: Įdėkite ausines į dėklą ir atidarykite dangtelį prie telefono. Telefone iššoko langas su ausinių paveikslėliu? Paspauskite jame mygtuką, o šioje pamokoje spauskite **Toliau**, kol pateksite į paskutinį žingsnį. Neiššoko? Palaikykite nuspaudę dėklo mygtuką (1), kol lemputė (2) ims mirksėti.
    image:
      src: media/shared/bluetooth/earbuds-case.svg
      alt: 'Atidarytas ausinių dėklas su dviem ausinėmis. 1 – apačioje apibrėžtas mygtukas. 2 – priekyje apibrėžta mirksinti lemputė.'
    tip: Ausinės be dėklo, dedamos ant galvos? Palaikykite nuspaudę jų įjungimo mygtuką, kol lemputė ims mirksėti. Dėkle mygtuko nėra? Pažiūrėkite instrukcijoje – kartais reikia du kartus paspausti dėklą.
  - title: Atidarykite „Bluetooth“
    kind: do
    only: [android]
    away: true
    text: Perbraukite nuo ekrano viršaus žemyn. Palaikykite pirštą ant „Bluetooth“ ženklo (1), tada paspauskite **Susieti naują įrenginį** (2).
    image:
      src: media/shared/bluetooth/bt-android.svg
      alt: 'Du „Android“ telefonai. 1 – greitųjų nustatymų plytelė su „Bluetooth“ ženklu, apibrėžta. 2 – kitame lange apibrėžta eilutė su pliusu.'
      marked: [Susieti naują įrenginį]
    tip: 'Tokios eilutės nėra? „Samsung“ telefone ausinės iškart rodomos skiltyje „Galimi įrenginiai“. Jungiklis viršuje išjungtas? Įjunkite jį.'
  - title: Atidarykite „Bluetooth“
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę **Nustatymai** ir paspauskite **„Bluetooth“** (1). Jungiklis išjungtas? Įjunkite jį (2).
    image:
      src: media/shared/bluetooth/bt-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – nustatymų sąraše apibrėžta eilutė su „Bluetooth“ ženklu. 2 – kitame lange viršuje apibrėžtas jungiklis.'
      marked: [„Bluetooth“]
      unmarked: {Nustatymai: earlier}
    tip: Nustatymai – pilkas krumpliaratis pradžios ekrane.
  - title: Pasirinkite ausines
    kind: do
    away: true
    text: Po kelių sekundžių sąraše atsiras jūsų ausinių pavadinimas (1). Paspauskite jį. Jei telefonas paklaus, paspauskite „Susieti“.
    image:
      src: media/shared/bluetooth/bt-list-phone.svg
      alt: 'Telefone įrenginių sąrašas. 1 – apibrėžta eilutė su ausinių ženklu. Dešinėje ji padidinta.'
    tip: Telefonas prašo PIN kodo? Įrašykite 0000 arba 1234. Ausinių sąraše nėra? Vėl palaikykite nuspaudę dėklo mygtuką.
  - title: Pasiklausykite
    kind: do
    away: true
    text: 'Prie ausinių pavadinimo dabar parašyta, kad jos prijungtos (1). Įsidėkite ausines ir paleiskite dainą – girdėsite ją ausinėse. Kitą kartą užteks atidaryti dėklą, jei telefone įjungtas „Bluetooth“. Grąžinsite ausines į dėklą – garsas vėl sklis iš telefono.'
    image:
      src: media/shared/bluetooth/bt-connected-phone.svg
      alt: 'Telefone įrenginių sąrašas. 1 – apibrėžta pirmoji eilutė su ausinių ženklu ir trumpu žodžiu gale. Dešinėje ji padidinta.'
    tip: Garsas vis tiek sklinda iš telefono? Vėl atidarykite „Bluetooth“ ir sąraše paspauskite ausinių pavadinimą.
---
Ausines galite susieti ir su kompiuteriu. Kaip tai padaryti, rodo pamoka [„Prijunkite belaides ausines prie kompiuterio“](lesson:238-headphones-computer).
