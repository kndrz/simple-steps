---
# Pirmųjų žingsnių pamoka: įkyrus numeris užblokuojamas iš skambučių sąrašo. Ne mokinio tekstas.
# Faktai patikrinti 2026-12-24:
# - „Android“ (programėlė „Telefonas“, „Google“): „Palieskite skambutį iš numerio, kurį norite blokuoti“, tada
#   „Blokuoti / pranešti apie šlamštą“ (https://support.google.com/phoneapp/answer/6325463?hl=lt, skaityta
#   2026-12-24; en: „Tap a call from the number you want to block. Tap Block / report spam“). Patvirtinimo lango
#   mygtukas – „Blokuoti“ (en „Block“, šalia varnelės „Report call as spam“; peržiūros patikrinta, aukštas patikimumas).
#   „Samsung“: „Telefonas › Naujausi › Informacija › Blokuoti“ (docs/ui-labels.md, vidutinis patikimumas, 2022 m.
#   „Samsung“ puslapis), todėl žingsnyje – ⓘ ir „Blokuoti“ kabutėse. „Skambučių istorija“ – „Google“ skirtukas apačioje.
# - „iPhone“ („iOS 26“): skambučių sąraše paspauskite numerį arba ⓘ, slinkite žemyn ir „Block Caller“
#   (https://support.apple.com/en-gb/HT202747). Lietuviškas „iOS 26“ vadovas adresatą blokuoja žodžiu „Blokuoti
#   adresatą“ (https://support.apple.com/lt-lt/guide/iphone/iphe4b3f7823/ios, „Blokuokite skambučius iš konkrečių
#   žmonių ar numerių“). Nežinomo numerio kortelės žodis lietuviškai neperskaitytas (prieš „iOS 26“ – „Blokuoti šį
#   skambintoją“), todėl 3 ir 5 žingsniai naudoja projekto
#   žodyno (PR 147) žodį „Blokuoti adresatą“ (en „Block Contact“).
# - Užblokuotas numeris nebeprisiskambina, bet gali palikti balso žinutę (https://support.apple.com/en-gb/HT202747);
#   sukčiai dažnai keičia numerius, todėl pabaiga primena padėti ragelį ir kitą kartą.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/basics/block-*.svg).
id: 43-block-number
status: published
order: 112
group: safe
reviewed: 2026-12-24
title: Užblokuokite įkyrų numerį
summary: Vis skambina iš to paties nepažįstamo numerio? Užblokuokite jį per minutę – ir iš jo nebeprisiskambins.
minutes: 3
recipe: how-to
level: everyday
teaches: [block-number]
skills: {block-number: Užblokuoti įkyrų numerį}
platforms: [android, iphone]
short:
  - Atidarykite programėlę **Telefonas** ir skambučių sąrašą.
  - „Android“ telefone paspauskite skambutį, tada **Blokuoti / pranešti apie šlamštą** („Samsung“ telefone – ⓘ ir „Blokuoti“).
  - „iPhone“ telefone paspauskite ⓘ šalia numerio arba, jei ⓘ nėra, patį numerį. Slinkite žemyn ir paspauskite raudoną užrašą **Blokuoti adresatą**.
  - Telefonas paklaus dar kartą. Patvirtinkite – ir iš šio numerio nebeprisiskambins.
steps:
  - title: Kada to reikia
    kind: read
    text: Vis skambina iš to paties nepažįstamo numerio, siūlo laimėjimus ar „investicijas“? Užblokuokite jį.
    example:
      call:
        - them: Sveiki, jūs laimėjote kelionę! Tik pasakykite kortelės numerį, kad patvirtintume.
        - me: Ne, ačiū.
  - title: Raskite skambutį
    kind: do
    only: [android]
    away: true
    text: |
      Atidarykite programėlę **Telefonas** ir skambučių sąrašą. Paspauskite skambutį iš to numerio (1), tada **Blokuoti / pranešti apie šlamštą** (2).

      „Samsung“ telefone paspauskite skambutį, tada ⓘ („Informacija“) ir apačioje – „Blokuoti“.
    image:
      src: media/shared/basics/block-find-android.svg
      alt: 'Du „Android“ telefonai. 1 – skambučių sąraše apibrėžtas viršutinis skambutis. 2 – po juo atsidariusiame meniu apibrėžta eilutė su perbrauktu apskritimu.'
      marked: [Blokuoti / pranešti apie šlamštą]
      unmarked: {Telefonas: earlier}
    tip: Skambučių sąrašo nematote? Apačioje paspauskite **Skambučių istorija**. Užrašas kitas? Ieškokite perbraukto apskritimo.
  - title: Raskite skambutį
    kind: do
    only: [iphone]
    away: true
    text: |
      Atidarykite programėlę **Telefonas** ir skambučių sąrašą. Paspauskite ⓘ šalia to numerio (1). Slinkite žemyn ir paspauskite raudoną užrašą **Blokuoti adresatą** (2).
    image:
      src: media/shared/basics/block-find-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – skambučių sąraše apibrėžtas raidės i ženklas apskritime šalia viršutinio numerio. 2 – atsidariusio puslapio apačioje apibrėžta raudona eilutė.'
      marked: [Blokuoti adresatą]
      unmarked: {Telefonas: earlier}
    tip: Nėra ⓘ? Paspauskite patį numerį, ne mėlyną ragelį. Raudonos eilutės nematote? Paslinkite puslapį žemyn.
  - title: Patvirtinkite
    kind: do
    only: [android]
    away: true
    text: |
      Telefonas paklaus dar kartą. Paspauskite mygtuką **Blokuoti** (1). Sąraše prie numerio atsiras perbrauktas apskritimas.

      Užblokavote ne tą numerį? Toje pačioje vietoje dabar galėsite jį atblokuoti.
    image:
      src: media/shared/basics/block-confirm-android.svg
      alt: 'Du „Android“ telefonai. 1 – lange su perbrauktu apskritimu apatiniai mygtukai padidinti šalia, apibrėžtas dešinysis. Paskui skambučių sąraše prie viršutinio numerio – raudonas perbrauktas apskritimas.'
      marked: [Blokuoti]
  - title: Patvirtinkite
    kind: do
    only: [iphone]
    away: true
    text: |
      Telefonas paklaus dar kartą. Paspauskite raudoną užrašą **Blokuoti adresatą** (1). Apačioje raudona eilutė taps mėlyna, joje bus siūloma atblokuoti.

      Užblokavote ne tą numerį? Paspauskite tą mėlyną eilutę – numeris bus atblokuotas.
    image:
      src: media/shared/basics/block-confirm-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – apačioje iškilęs langas padidintas viršuje, jame apibrėžta raudona eilutė. Paskui puslapio apačioje ta eilutė – mėlyna.'
      marked: [Blokuoti adresatą]
---
Sukčiai kartais skambina iš kito numerio. Tada padėkite ragelį ir tą numerį užblokuokite lygiai taip.
