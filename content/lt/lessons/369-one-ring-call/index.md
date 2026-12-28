---
# Saugumo pamoka: praleistas skambutis iš nepažįstamo užsienio numerio (suskambo kartą) – neperskambinti, užblokuoti.
#   Ne mokinio tekstas.
# Kodėl ši pamoka: sukčiai skambina iš užsienio numerių vos akimirką ir laukia, kol perskambinsite; skambutis nueina
#   į brangią mokamą liniją, o sąskaita ateina mėnesio gale (vadinamasis „Wangiri“).
# Faktai (skaityta 2026-12-28): paninfo.lt, 2020-05-15, „Bitės“ IT ir kibernetinio saugumo vadovas: skambina iš
#   užsienio numerių kelias sekundes, kad nespėtumėte atsiliepti; perskambinus nukreipiama į mokamą paslaugą
#   užsienyje; įtartini numeriai prasideda ne +370; tuo metu daugiausia skambinta iš Alžyro, Tuniso, Jamaikos;
#   patarimai – neatsiliepti ir neperskambinti, žiūrėti į šalies kodą, numerį užblokuoti.
#   Šalies kodas ir pavyzdžiai – šalies faktai (country: step 1 tip).
# Paveikslėliai: naujas piešinys media/shared/onering/missed.svg (skambučių sąrašas ir padidinta eilutė su +216);
#   blokavimo žingsniai ir piešiniai – iš 43 pamokos su tais pačiais alt tekstais.
# Šalia: 43 (užblokuoti numerį), 82 (skambučiai), 272 (žinutė „per klaidą“).
id: 369-one-ring-call
status: published
order: 638
group: safe
reviewed: 2026-12-28
title: Praleistas skambutis iš keisto užsienio numerio? Neperskambinkite
summary: Telefonas suskambo kartą, o numeris – iš užsienio? Tai dažnas sukčių triukas. Perskambinę galite gauti didelę sąskaitą, todėl numerį tiesiog užblokuokite.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [one-ring-call]
skills: {one-ring-call: Atpažinti sukčių skambutį iš užsienio numerio}
uses: [block-number]
platforms: [android, iphone]
short:
  - Suskambo kartą ir nutilo, o numeris prasideda kitos šalies kodu? Neperskambinkite.
  - Perskambinus skambutis gali nueiti į brangią mokamą liniją užsienyje.
  - Lietuvos numeriai prasideda +370. Kitas kodas reiškia užsienį.
  - Numerį užblokuokite. Kam tikrai reikia, tas paskambins dar kartą ar parašys.
country:
  short 3: 'the country code of Lithuanian phone numbers (+370)'
  step 1 tip: 'the country code of Lithuanian numbers (+370), and two foreign codes that one-ring scams often use (+216 Tunisia, +213 Algeria)'
steps:
  - title: Vienas skambutis iš užsienio
    kind: spot
    text: 'Telefonas suskambo kartą ir nutilo. Du ženklai: numeris prasideda ne jūsų šalies kodu (1), ir skambutis praleistas (2).'
    image:
      src: media/shared/onering/missed.svg
      alt: 'Telefone skambučių sąrašas, viršutinė eilutė rausva. Dešinėje ji padidinta: 1 – apibrėžta raudona numerio pradžia „+216“. 2 – po ja apibrėžtas raudonas ragelis su rodykle.'
    tip: Lietuvos numeriai prasideda +370. Kitas kodas, pavyzdžiui, +216 ar +213, reiškia užsienį.
  - title: Ką darote?
    kind: read
    text: Perskambinus skambutis gali nueiti į brangią mokamą liniją užsienyje. Sukčiai stengsis jus kuo ilgiau išlaikyti prie telefono, o sąskaita ateis mėnesio gale.
    compare:
      - text: Perskambinti – gal kas nors svarbaus
        why: To sukčiai ir laukia. Kiekviena pokalbio minutė gali brangiai kainuoti.
        good: false
      - text: Neperskambinti ir užblokuoti numerį
        why: Tinka. Kam tikrai reikia, tas paskambins dar kartą ar parašys.
        good: true
  - title: Užblokuokite numerį
    kind: do
    only: [android]
    away: true
    text: |
      Atidarykite programėlę **Telefonas** ir skambučių sąrašą. Paspauskite to numerio skambutį (1), tada **Blokuoti / pranešti apie šlamštą** (2) ir patvirtinkite.
    image:
      src: media/shared/basics/block-find-android.svg
      alt: 'Du „Android“ telefonai. 1 – skambučių sąraše apibrėžtas viršutinis skambutis. 2 – po juo atsidariusiame meniu apibrėžta eilutė su perbrauktu apskritimu.'
      marked: [Blokuoti / pranešti apie šlamštą]
      unmarked: {Telefonas: earlier}
    tip: „Samsung“ telefone paspauskite skambutį, tada ⓘ („Informacija“) ir apačioje – „Blokuoti“.
  - title: Užblokuokite numerį
    kind: do
    only: [iphone]
    away: true
    text: |
      Atidarykite programėlę **Telefonas** ir skambučių sąrašą. Paspauskite ⓘ šalia to numerio (1). Slinkite žemyn ir paspauskite raudoną užrašą **Blokuoti adresatą** (2), tada patvirtinkite.
    image:
      src: media/shared/basics/block-find-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – skambučių sąraše apibrėžtas raidės i ženklas apskritime šalia viršutinio numerio. 2 – atsidariusio puslapio apačioje apibrėžta raudona eilutė.'
      marked: [Blokuoti adresatą]
      unmarked: {Telefonas: earlier}
---
Laukiate skambučio iš giminių ar darbdavio užsienyje? Išsaugokite jų numerį – tada vietoj numerio matysite vardą. Daugiau apie blokavimą rasite pamokoje [„Užblokuokite įkyrų numerį“](lesson:43-block-number).
