---
# Saugumo pamoka: netikras „virusų“ puslapis su telefono numeriu – uždaryti, neskambinti. Ne mokinio tekstas.
# Kodėl ši pamoka: viso ekrano „virusų“ įspėjimas su sirena ir „Microsoft“ numeriu stumia paskambinti ir įsileisti
# nepažįstamąjį į kompiuterį. 04 pamoka (sukčiai) – apie skambučius ir žinutes, 88 pamoka – apie svetainių
# pranešimus; šio viso ekrano puslapio jos neaprašo. 120 pamoka (užstrigusi programa) ir 125 (perkrovimas) – greta.
# Faktai (skaityta 2026-12-26):
# - „Microsoft“ (https://support.microsoft.com/help/4013405): „Microsoft“ klaidų ir įspėjimų pranešimuose niekada nėra
#   telefono numerio; uždarykite naršyklę, jei neužsidaro – užduočių tvarkytuvė.
# - Klavišai: „Windows“ – „Alt“ ir F4 uždaro langą; „Mac“ – „Command“ ir Q uždaro programą; „Chromebook“ (ir
#   „Chrome“) – „Ctrl“, „Shift“ ir W uždaro langą.
# - ESET lt: „Ekrane netikėtai pasirodęs įspėjimas verčia skubiai imtis veiksmų…“ – tipinis požymis.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/virus/). Numeris nupieštas brūkšniu,
# kad nė vienas tikras numeris nepasirodytų.
id: 141-fake-virus-page
status: published
order: 381
group: safe
reviewed: 2026-12-26
title: Puslapyje rašoma, kad kompiuteryje virusas? Uždarykite jį
summary: Raudonas ekranas, sirena ir telefono numeris – tai apgaulė. Neskambinkite, tiesiog uždarykite naršyklę.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [fake-virus-page]
skills: {fake-virus-page: Atpažinti ir uždaryti netikrą „virusų“ puslapį}
platforms: [windows, mac, chromebook]
short:
  - Puslapis rėkia, kad kompiuteryje virusas, ir rodo telefono numerį? Tai apgaulė.
  - Tikri įspėjimai telefono numerio niekada nerodo. Neskambinkite.
  - 'Uždarykite naršyklę klavišais: „Windows“ – Alt ir F4, „Mac“ – Cmd ir Q, „Chromebook“ – Ctrl, Shift ir W.'
  - Jau paskambinote ar ką nors įdiegėte? Atjunkite internetą ir skambinkite į banką kortelėje nurodytu numeriu.
steps:
  - title: Kaip atrodo apgaulė
    kind: read
    text: |
      Puslapis staiga paraudonuoja, ima kaukti sirena. Rašoma, kad kompiuteris užkrėstas, ir rodomas telefono numeris (1). Tikri įspėjimai numerio nerodo.
    image:
      src: media/shared/virus/virus-page.svg
      alt: 'Naršyklėje raudonas puslapis su įspėjimo trikampiu. 1 – apibrėžtas baltas laukelis su telefono ženklu ir numeriu.'
  - title: Ką daryti?
    kind: read
    text: |
      Ekrane – „Microsoft“ vardas ir prašymas skubiai skambinti.
    compare:
      - text: Paskambinti nurodytu numeriu
        why: Atsilieps sukčiai. Jie paprašys įsileisti juos į kompiuterį ar sumokėti.
        good: false
      - text: Uždaryti naršyklę
        why: Tinka. Uždarius puslapį, nutils ir sirena.
        good: true
  - title: Uždarykite naršyklę
    kind: read
    only: [windows]
    text: Dabar spausti nereikia – tik įsiminkite. Pamatę tokį puslapį, laikykite nuspaudę Alt (1) ir paspauskite F4 (2). Naršyklė klausia, ar išeiti? Spustelėkite „Išeiti“.
    image:
      src: media/shared/virus/close-windows.svg
      alt: 'Klaviatūra. 1 – apatinėje eilėje kairėje nuo tarpo apibrėžtas klavišas. 2 – viršutinėje eilėje apibrėžtas penktas mažas klavišas.'
    tip: Nešiojamajame kompiuteryje gali tekti laikyti nuspaustą ir Fn. Neužsidaro? Kaip uždaryti užstrigusią programą, rodo 120 pamoka.
  - title: Uždarykite naršyklę
    kind: read
    only: [mac]
    text: Dabar spausti nereikia – tik įsiminkite. Pamatę tokį puslapį, laikykite nuspaudę Cmd (1) ir paspauskite Q (2). Naršyklė klausia, ar išeiti? Spustelėkite „Išeiti“.
    image:
      src: media/shared/virus/close-mac.svg
      alt: 'Klaviatūra. 1 – apatinėje eilėje kairėje nuo tarpo apibrėžtas klavišas su keturlapio ženklu. 2 – raidžių eilėje kairėje apibrėžtas pirmasis klavišas.'
    tip: „Chrome“ prašo laikyti ilgiau? Laikykite nuspaudę Cmd ir Q, kol užsidarys. Vis tiek neužsidaro? Kaip uždaryti užstrigusią programą, rodo 120 pamoka.
  - title: Uždarykite naršyklę
    kind: read
    only: [chromebook]
    text: Dabar spausti nereikia – tik įsiminkite. Pamatę tokį puslapį, laikykite nuspaudę Ctrl (1) ir Shift (2), tada paspauskite W (3). Naršyklė klausia, ar išeiti? Spustelėkite „Išeiti“.
    image:
      src: media/shared/virus/close-chromebook.svg
      alt: 'Klaviatūra. 1 – apatinėje eilėje kairėje apibrėžtas pirmasis klavišas. 2 – virš jo apibrėžtas klavišas su rodykle aukštyn. 3 – raidžių eilėje apibrėžtas antrasis klavišas.'
    tip: Neužsidaro? Paleiskite kompiuterį iš naujo. Kaip tai padaryti, rodo 125 pamoka.
---
Jau paskambinote, leidote prisijungti prie kompiuterio ar sumokėjote? Atjunkite internetą (spustelėkite „Wi-Fi“ ženklą prie laikrodžio arba ištraukite laidą). Paskambinkite į banką kortelėje ar banko programėlėje nurodytu numeriu ir pasakykite, kas nutiko. Kaip elgtis su sukčiais, rodo 04 pamoka.

Vėl atidarę naršyklę, mygtuko „Atkurti“ nespauskite – puslapis grįžtų.
