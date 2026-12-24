---
# Pirmųjų žingsnių pamoka: įkyrus numeris užblokuojamas iš skambučių sąrašo. Ne mokinio tekstas.
# Faktai patikrinti 2026-12-24:
# - „Android“ (programėlė „Telefonas“, „Google“): „Palieskite skambutį iš numerio, kurį norite blokuoti“, tada
#   „Blokuoti / pranešti apie šlamštą“ (https://support.google.com/phoneapp/answer/6325463?hl=lt, skaityta
#   2026-12-24; en: „Tap a call from the number you want to block. Tap Block / report spam“). Patvirtinimo lango
#   mygtuko žodis šaltinyje neperskaitytas, todėl 4 žingsnis sako „žodį su „Blokuoti““, ne tikslų žodį.
#   „Samsung“ žodžiai netikrinti: 2 žingsnio tip moko ieškoti perbraukto apskritimo.
# - „iPhone“ („iOS 26“): skambučių sąraše paspauskite numerį arba ⓘ, slinkite žemyn ir „Block Caller“
#   (https://support.apple.com/en-gb/HT202747). Lietuviškas „iOS 26“ vadovas adresatą blokuoja žodžiu „Blokuoti
#   adresatą“ (https://support.apple.com/lt-lt/guide/iphone/iphe4b3f7823/ios, „Blokuokite skambučius iš konkrečių
#   žmonių ar numerių“). Nežinomo numerio kortelės žodis lietuviškai neperskaitytas: 3 žingsnis sako „raudoną žodį su
#   „Blokuoti““ ir rodo vietą (apačioje), ne tikslų žodį.
# - Užblokuotas numeris nebeprisiskambina, bet gali palikti balso žinutę (https://support.apple.com/en-gb/HT202747);
#   sukčiai dažnai keičia numerius, todėl pabaiga primena padėti ragelį ir kitą kartą.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/basics/block-*.svg).
id: 43-block-number
status: published
order: 112
group: safe
reviewed: 2026-12-24
title: Užblokuokite įkyrų numerį
summary: Skambina vis tas pats nepažįstamas numeris? Užblokuokite jį per minutę, ir jis nebeprisiskambins.
minutes: 3
recipe: how-to
level: everyday
teaches: [block-number]
platforms: [android, iphone]
short:
  - Atverkite programėlę „Telefonas“ ir skambučių sąrašą.
  - „Android“ telefone paspauskite skambutį, tada **Blokuoti / pranešti apie šlamštą**.
  - „iPhone“ paspauskite ⓘ šalia numerio ir apačioje raudoną žodį su „Blokuoti“.
  - Telefonas paklaus dar kartą. Patvirtinkite, ir šis numeris nebeprisiskambins.
steps:
  - title: Kada to reikia
    kind: read
    text: Tas pats nepažįstamas numeris skambina vėl ir vėl, siūlo laimėjimus ar „investicijas“? Užblokuokite jį.
    example:
      call:
        - them: Sveiki, jūs laimėjote kelionę! Tik pasakykite kortelės numerį, kad patvirtintume.
        - me: Ne, ačiū.
  - title: Raskite skambutį
    kind: do
    only: [android]
    away: true
    text: |
      Atverkite programėlę „Telefonas“ ir skambučių sąrašą. Paspauskite to numerio skambutį (1), tada **Blokuoti / pranešti apie šlamštą** (2).
    image:
      src: media/shared/basics/block-find-android.svg
      alt: 'Du „Android“ telefonai. 1 – skambučių sąraše apibrėžtas viršutinis skambutis. 2 – po juo atsivėrusiame meniu apibrėžta eilutė su perbrauktu apskritimu.'
      marked: [Blokuoti / pranešti apie šlamštą]
    tip: Telefone kiti žodžiai? Ieškokite perbraukto apskritimo.
  - title: Raskite skambutį
    kind: do
    only: [iphone]
    away: true
    text: |
      Atverkite programėlę „Telefonas“ ir skambučių sąrašą. Paspauskite ⓘ šalia to numerio (1), ne patį numerį. Apačioje paspauskite raudoną žodį su „Blokuoti“ (2).
    image:
      src: media/shared/basics/block-find-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – skambučių sąraše apibrėžtas raidės i ženklas apskritime šalia viršutinio numerio. 2 – atsivėrusio puslapio apačioje apibrėžta raudona eilutė.'
    tip: Raudono žodžio nematote? Slinkite puslapį žemyn.
  - title: Patvirtinkite
    kind: do
    only: [android]
    away: true
    text: Telefonas paklaus dar kartą. Paspauskite žodį su „Blokuoti“ (1). Sąraše prie numerio atsiras perbrauktas apskritimas.
    image:
      src: media/shared/basics/block-confirm-android.svg
      alt: 'Du „Android“ telefonai. 1 – lange su perbrauktu apskritimu apibrėžtas dešinysis mygtukas apačioje. Paskui skambučių sąraše prie viršutinio numerio – raudonas perbrauktas apskritimas.'
  - title: Patvirtinkite
    kind: do
    only: [iphone]
    away: true
    text: Telefonas paklaus dar kartą. Paspauskite raudoną žodį su „Blokuoti“ (1). Apačioje raudona eilutė taps mėlyna.
    image:
      src: media/shared/basics/block-confirm-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – apačioje iškilusiame lange apibrėžta raudona eilutė. Paskui puslapio apačioje ta eilutė – mėlyna.'
---
Šis numeris jums nebeprisiskambins. Sukčiai kartais skambina iš kito numerio: tada vėl padėkite ragelį ir užblokuokite ir jį.
