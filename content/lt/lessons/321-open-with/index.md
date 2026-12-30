---
# Kompiuterio pamoka: failas atsidaro ne ta programa – kaip vieną kartą pasirinkti tinkamą. Ne mokinio tekstas.
# Kodėl ši pamoka: atsisiųsta nuotrauka atsidaro piešimo programoje, PDF – ne ten, kur norisi, ir žmogus kaskart
# ieško programos iš naujo. Kompiuteriui galima vieną kartą nurodyti, kuo atidaryti tokius failus.
# Faktai (skaityta 2026-12-27): „Apple“ pagalba (mh35597, angliškai): „Control-click the file, choose Open With“;
# visiems tokiems failams – „File > Get Info“ arba „Control-click… Get Info“, rodyklė prie „Open with“, programa,
# „Change All“ („Mac“ lietuviškai nekalba, todėl žodžiai angliški). „Microsoft“ pagalba lietuviškai (numatytųjų
# programų keitimas) aprašo tik parametrų kelią; dešiniojo pelės klavišo meniu žodžių „Atidaryti naudojant“,
# „Pasirinkti kitą programą“ ir „Visada“ lietuviškame ekrane niekas nematė.
# Šalia: 53 (atsisiųstas failas), 237 (saugiai įsidiegti programą), 243 (failas iš el. laiško).
# Paveikslėliai – piešiniai be žodžių (media/shared/openwith/): „Windows“ meniu, „Windows“ programų langas,
# „Mac“ meniu, „Mac“ informacijos langas.
id: 321-open-with
status: published
order: 590
group: device
reviewed: 2026-12-27
unverified: "„Windows“ žodžių „Atidaryti naudojant“, „Pasirinkti kitą programą“ ir „Visada“ lietuviškame ekrane niekas nematė; „Mac“ žodžiai – iš „Apple“ pagalbos"
title: Failas atsidaro ne ta programa? Pasirinkite tinkamą
summary: Nuotrauka atsidaro piešimo programoje, o PDF – ne ten, kur norite? Vieną kartą nurodykite kompiuteriui tinkamą programą.
minutes: 3
recipe: how-to
level: everyday
teaches: [open-with]
uses: [mouse-touchpad]
skills: {open-with: 'Pasirinkti, kokia programa atidaryti failą'}
platforms: [windows, mac]
short:
  - Failas atsidaro ne ta programa? Tai galima pakeisti vieną kartą visam laikui.
  - „Windows“ kompiuteryje dešiniuoju pelės mygtuku spustelėkite failą ir pasirinkite **Atidaryti naudojant**, tada **Pasirinkti kitą programą**.
  - Pasirinkite programą ir spustelėkite **Visada**.
  - „Mac“ kompiuteryje, laikydami nuspaustą Control, spustelėkite failą ir pasirinkite failo informaciją (**Get Info**).
  - Skiltyje „Atidaryti su“ (**Open with**) pasirinkite programą ir spustelėkite Pakeisti visiems (**Change All**).
steps:
  - title: Kodėl failas atsidaro ne ten
    kind: read
    text: Kompiuteris tos pačios rūšies failus atidaro ta pačia programa. Nuotrauka atsidaro piešimo programoje, nors norėtumėte ją tik pažiūrėti? Tai galima pakeisti.
    compare:
      - text: Kaskart atidaryti programą ir joje ieškoti failo
        why: Galima, bet ilgai. Ir taip reikės daryti kiekvieną kartą.
        good: false
      - text: Vieną kartą nurodyti kompiuteriui tinkamą programą
        why: Tinka. Paskui tokie failai patys atsidarys ten, kur norite.
        good: true
  - title: Atidarykite programų sąrašą
    kind: do
    only: [windows]
    away: true
    text: Dešiniuoju pelės mygtuku spustelėkite failą (1). Pasirinkite **Atidaryti naudojant** (2), tada **Pasirinkti kitą programą** (3).
    image:
      src: media/shared/openwith/win-menu.svg
      alt: 'Failų langas. 1 – apibrėžtas failas su paveikslėlio ženklu. Šalia – meniu, 2 – apibrėžta antra eilutė. Dešiniau – dar vienas sąrašas, 3 – apibrėžta paskutinė jo eilutė.'
      marked: [Atidaryti naudojant, Pasirinkti kitą programą]
  - title: Pasirinkite programą visam laikui
    kind: do
    only: [windows]
    away: true
    text: Spustelėkite norimą programą (1), tada **Visada** (2). Nuo šiol tokie failai atsidarys joje.
    image:
      src: media/shared/openwith/win-choose.svg
      alt: 'Langas su programų sąrašu. 1 – apibrėžta antra programa. 2 – apačioje apibrėžtas kairysis iš dviejų mygtukų.'
      marked: [Visada]
  - title: Atidarykite failo informaciją
    kind: do
    only: [mac]
    away: true
    text: Laikydami nuspaustą Control, spustelėkite failą (1). Meniu pasirinkite failo informaciją (**Get Info**) (2).
    image:
      src: media/shared/openwith/mac-menu.svg
      alt: 'Failų langas. 1 – apibrėžtas failas su paveikslėlio ženklu. Šalia – meniu, 2 – apibrėžta ketvirta eilutė.'
      marked: [Get Info]
  - title: Pasirinkite programą visiems tokiems failams
    kind: do
    only: [mac]
    away: true
    text: Spustelėkite rodyklę prie skilties „Atidaryti su“ (**Open with**) (1). Sąraše pasirinkite programą (2), tada spustelėkite Pakeisti visiems (**Change All**) (3) ir patvirtinkite.
    image:
      src: media/shared/openwith/mac-info.svg
      alt: 'Failo informacijos langas. 1 – apibrėžta rodyklė prie skilties. 2 – apibrėžtas sąrašas su programos piktograma. 3 – apačioje apibrėžtas mygtukas.'
      marked: [Open with, Change All]
---
Norite failą atidaryti kita programa tik šį kartą? „Windows“ kompiuteryje, programų sąrašo lange, spustelėkite ne **Visada**, o šalia esantį mygtuką. „Mac“ kompiuteryje, laikydami nuspaustą Control, spustelėkite failą ir pasirinkite Atidaryti su (**Open With**).

Reikiamos programos sąraše nėra? Ją reikia įsidiegti. Kaip tai padaryti saugiai, rodo pamoka [„Saugiai įsidiekite programą į kompiuterį“](lesson:237-install-program). Neradote paties failo? Kaip jį rasti, rodo pamoka [„Raskite atsisiųstą failą“](lesson:53-find-download).
