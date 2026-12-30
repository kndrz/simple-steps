---
# Įrenginio pamoka: belaides „Bluetooth“ ausines prijungti prie kompiuterio. Ne mokinio tekstas.
# Kodėl ši pamoka: 58 pamokos (ausinės ir telefonas) dvynė kompiuteriui: filmas ar vaizdo pokalbis kompiuteriu, netrukdant
#   kitiems. „Bluetooth“ kompiuteryje dažniausiai jau yra, paskyros nereikia. Kaimynės: 58 (ausinės telefone),
#   137 (garsas kompiuteryje).
# Faktai (skaityta 2026-12-27):
# - Susiejimo režimas: įrenginį „turite padaryti jį aptinkamą (dar vadinama susiejimo režimu)“, kaip – jo instrukcijoje
#   (https://support.microsoft.com/lt-lt/windows/-bluetooth-%C4%AFrenginio-susiejimas-sistemoje-windows-2be7b51f-6ae9-b757-a3b9-95ee40c3e242).
#   Dėklo mygtukas ir mirksinti lemputė – kaip 58 pamokoje.
# - „Windows“ (tas pats puslapis): „Užduočių juostoje pasirinkite tinklo, garso arba akumuliatoriaus piktogramą šalia laiko
#   ir datos“; plytelėje – „Valdyti „Bluetooth“ įrenginius“ (rodyklė); „Dalyje Nauji įrenginiai pasirinkite savo įrenginį“,
#   gali tekti slinkti pro „Jūsų įrenginiai“; „Vykdykite visas kitas rodomas instrukcijas, tada pasirinkite Atlikta“.
# - „Mac“: Apple meniu › „System Settings“ › šoninėje juostoje „Bluetooth“; užvesti žymeklį ant įrenginio sąraše ir
#   spustelėti „Connect“; jei prašo – „Accept“ arba skaičiai ir Enter (https://support.apple.com/guide/mac-help/blth1004,
#   „macOS 27“). „Mac“ meniu angliški.
# - „Chromebook“: „„Chromebook“ įrenginio apačioje dešinėje pasirinkite laiką“, „Bluetooth“ piktograma, įjungti,
#   „Susieti naują įrenginį“, pasirinkti įrenginį; prijungtas rodomas skiltyje „Šiuo metu prijungta“
#   (https://support.google.com/chromebook/answer/2587653?hl=lt).
# - Garsas eina ne į ausines: rodyklė prie garsumo slankiklio ir eilutė su ausinių ženklu – kaip 137 pamokoje.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms: media/shared/bluetooth/earbuds-case.svg (iš 58 pamokos),
#   bt-windows-*.svg, bt-mac-*.svg, bt-chromebook-*.svg (nauji), media/shared/sound/sound-output.svg (iš 137 pamokos).
id: 238-headphones-computer
status: published
order: 507
group: device
reviewed: 2026-12-27
unverified: "„Windows“ ir „Chromebook“ žodžiai – iš lietuviškų pagalbos puslapių, „Mac“ – iš angliško; tikrame ekrane niekas jų nematė"
title: Prijunkite belaides ausines prie kompiuterio
summary: Norite žiūrėti filmą ar kalbėtis per vaizdo skambutį netrukdydami kitiems? Ausines su kompiuteriu susiesite vieną kartą, vėliau jos prisijungs pačios.
minutes: 4
recipe: how-to
level: everyday
teaches: [pair-headphones-computer]
uses: [computer-sound]
skills: {pair-headphones-computer: Prijungti belaides ausines prie kompiuterio}
platforms: [windows, mac, chromebook]
short:
  - Įjunkite susiejimą ausinėse. Atidarykite dėklą ir palaikykite nuspaudę jo mygtuką, kol lemputė ims mirksėti.
  - „Windows“ kompiuteryje apačioje dešinėje spustelėkite interneto ženklą, tada rodyklę prie „Bluetooth“ plytelės.
  - „Mac“ kompiuteryje atidarykite nustatymus (**System Settings**), tada skiltį „Bluetooth“.
  - „Chromebook“ kompiuteryje apačioje dešinėje spustelėkite laiką, tada rodyklę prie „Bluetooth“ plytelės ir **Susieti naują įrenginį**.
  - Sąraše spustelėkite ausinių pavadinimą. Kitą kartą užteks atidaryti dėklą.
steps:
  - title: Įjunkite susiejimą ausinėse
    kind: do
    away: none
    text: Įdėkite ausines į dėklą ir atidarykite dangtelį. Palaikykite nuspaudę dėklo mygtuką (1), kol lemputė (2) ims mirksėti.
    image:
      src: media/shared/bluetooth/earbuds-case.svg
      alt: 'Atidarytas ausinių dėklas su dviem ausinėmis. 1 – apačioje apibrėžtas mygtukas. 2 – priekyje apibrėžta mirksinti lemputė.'
    tip: Ausinės be dėklo, dedamos ant galvos? Palaikykite nuspaudę jų įjungimo mygtuką, kol lemputė ims mirksėti. Kaip tiksliai tai padaryti, parašyta ausinių instrukcijoje.
  - title: Atidarykite „Bluetooth“
    kind: do
    only: [windows]
    away: true
    text: Apačioje dešinėje spustelėkite interneto arba garsiakalbio ženklą (1). Prie „Bluetooth“ plytelės spustelėkite rodyklę (2).
    image:
      src: media/shared/bluetooth/bt-windows-open.svg
      alt: 'Ekranas. 1 – apačioje dešinėje apibrėžti interneto, garsiakalbio ir baterijos ženklai. 2 – iššokusiame lange, mėlynos plytelės su „Bluetooth“ ženklu dešinėje, apibrėžta rodyklė.'
    tip: Plytelė pilka? Spustelėkite ją – „Bluetooth“ įsijungs. Plytelės visai nėra? Šis kompiuteris gali būti be „Bluetooth“ – tada tiks laidinės ausinės.
  - title: Pasirinkite ausines
    kind: do
    only: [windows]
    away: true
    text: Žemiau, tarp naujų įrenginių, spustelėkite ausinių pavadinimą (1). Jei kompiuteris ko nors paklaus, sutikite, o pabaigoje spustelėkite „Atlikta“.
    image:
      src: media/shared/bluetooth/bt-windows-pick.svg
      alt: 'Lange „Bluetooth“ įrenginių sąrašas. 1 – po antru pilku užrašu apibrėžta eilutė su ausinių ženklu.'
    tip: Ausinių sąraše nėra? Vėl palaikykite nuspaudę dėklo mygtuką. Naujų įrenginių nematote? Slinkite sąrašą žemyn.
  - title: Atidarykite „Bluetooth“
    kind: do
    only: [mac]
    away: true
    text: Viršuje kairėje spustelėkite obuolį (1). Meniu pasirinkite **System Settings** (2), tada kairėje – **Bluetooth** (3).
    image:
      src: media/shared/bluetooth/bt-mac-open.svg
      alt: 'Ekranas. 1 – viršuje kairėje apibrėžtas obuolys. 2 – atsidariusiame meniu apibrėžta antra eilutė. 3 – nustatymų lango kairėje apibrėžta eilutė su „Bluetooth“ ženklu.'
      marked: [System Settings, Bluetooth]
    tip: Jungiklis prie žodžio „Bluetooth“ išjungtas? Spustelėkite jį – „Bluetooth“ įsijungs.
  - title: Pasirinkite ausines
    kind: do
    only: [mac]
    away: true
    text: Apačioje, tarp netoliese esančių įrenginių, užveskite pelės žymeklį ant ausinių pavadinimo ir spustelėkite **Connect** (1). Jei kompiuteris paklaus, spustelėkite **Accept**.
    image:
      src: media/shared/bluetooth/bt-mac-connect.svg
      alt: '„Bluetooth“ nustatymai. 1 – eilutės su ausinių ženklu gale apibrėžtas mygtukas.'
      marked: [Connect]
      unmarked: {Accept: later}
    tip: Ausinių sąraše nėra? Vėl palaikykite nuspaudę dėklo mygtuką ir palaukite kelias sekundes.
  - title: Atidarykite „Bluetooth“
    kind: do
    only: [chromebook]
    away: true
    text: Apačioje dešinėje spustelėkite laiką (1). Prie „Bluetooth“ plytelės spustelėkite rodyklę (2).
    image:
      src: media/shared/bluetooth/bt-chromebook-open.svg
      alt: 'Ekranas. 1 – apačioje dešinėje apibrėžtas laikas. 2 – atsidariusiame lange, mėlynos plytelės su „Bluetooth“ ženklu dešinėje, apibrėžta rodyklė.'
    tip: Plytelė pilka? Spustelėkite ją – „Bluetooth“ įsijungs.
  - title: Pasirinkite ausines
    kind: do
    only: [chromebook]
    away: true
    text: Spustelėkite **Susieti naują įrenginį** (1). Atsidariusiame lange spustelėkite ausinių pavadinimą (2).
    image:
      src: media/shared/bluetooth/bt-chromebook-pair.svg
      alt: 'Ekranas. 1 – dešinėje, „Bluetooth“ lange, apibrėžta eilutė su pliusu. 2 – kairėje atsidariusiame lange apibrėžta eilutė su ausinių ženklu.'
      marked: [Susieti naują įrenginį]
    tip: Ausinių sąraše nėra? Vėl palaikykite nuspaudę dėklo mygtuką.
  - title: Pasiklausykite
    kind: do
    away: true
    text: Įsidėkite ausines ir paleiskite vaizdo įrašą ar dainą. Garsas vis dar sklinda iš kompiuterio? Atidarykite garso langą, spustelėkite rodyklę šalia slankiklio (1) ir pasirinkite ausines (2).
    image:
      src: media/shared/sound/sound-output.svg
      alt: 'Garso langas. 1 – dešinėje nuo slankiklio apibrėžta rodyklė. 2 – sąraše apibrėžta eilutė su ausinių ženklu.'
    tip: „Mac“ kompiuteryje rodyklės nėra? Spustelėkite patį garso langelį. Kitą kartą užteks atidaryti dėklą – ausinės prisijungs pačios.
---
Ausinės prisijungė prie telefono, o ne prie kompiuterio? Telefone trumpam išjunkite „Bluetooth“ ir vėl atidarykite dėklą prie kompiuterio.

Kaip atidaryti garso langą ir pagarsinti, rodo pamoka [„Sureguliuokite garsą kompiuteryje“](lesson:137-computer-sound).
