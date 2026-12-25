---
# Kasdienė pamoka: atsispausdinti dokumentą ar puslapį kompiuteriu. Ne mokinio tekstas.
# Faktai patikrinti 2026-12-25:
# - Ctrl + P („Windows“, „Chromebook“) ir Command + P („Mac“) atveria spausdinimą naršyklėse, el. pašte ir dokumentuose.
# - „Chrome“ spausdinimo langas: dešinėje pirmas laukelis – spausdintuvas („Destination“), jame ir „Save as PDF“;
#   apačioje „Print“ (su PDF – „Save“), šalia „Cancel“. „Edge“ – tas pats išdėstymas. „Mac“ („Safari“): „Printer“ viršuje,
#   „Print“ apačioje dešinėje; macOS neturi lietuviškos sąsajos, todėl „Mac“ žingsnis sako angliškai.
# - Lietuviški „Chrome“ ir „Edge“ žodžiai („Spausdinti“, „Išsaugoti kaip PDF“, „Išsaugoti“, „Puslapiai“) paimti ne nuo
#   tikro ekrano: todėl unverified.
# Paveikslėliai – piešiniai, bendri visoms kalboms (media/shared/print/*.svg); klavišų užrašai – kaip ant klaviatūros.
id: 57-print
status: published
unverified: lietuviški naršyklių spausdinimo lango žodžiai paimti ne nuo tikro ekrano
order: 279
group: device
reviewed: 2026-12-25
title: Atsispausdinkite dokumentą
summary: Reikia popierinės sąskaitos, bilieto ar prašymo? Kompiuteryje du klavišai atveria spausdinimą beveik bet kurioje programoje.
minutes: 3
recipe: how-to
level: everyday
teaches: [print]
skills: {print: Atsispausdinti dokumentą}
platforms: [windows, mac, chromebook]
short:
  - Atidarykite, ką norite atsispausdinti.
  - Kartu paspauskite klavišus Ctrl ir P („Mac“ kompiuteryje – Command ir P).
  - Viršuje dešinėje pasirinkite spausdintuvą.
  - Spustelėkite **Spausdinti**.
steps:
  - title: Kam to reikia
    kind: read
    text: Sąskaitą, bilietą ar prašymą atsispausdinsite iš naršyklės, el. pašto ar dokumento. Spausdinimo lange pasirinksite spausdintuvą (1). Išbandysite su šiuo puslapiu.
    image:
      src: media/shared/print/print-printer.svg
      alt: 'Kompiuterio ekranas su spausdinimo langu: kairėje lapo vaizdas, dešinėje laukeliai. 1 – apibrėžtas pirmasis laukelis su spausdintuvu.'
  - title: Atverkite spausdinimą
    kind: do
    only: [windows, chromebook]
    away: none
    text: Šiame puslapyje kartu paspauskite **Ctrl** (1) ir **P** (2). Atsivers spausdinimo langas.
    image:
      src: media/shared/print/keys-ctrl-p.svg
      alt: 'Klaviatūra. 1 – apatinės eilės kairėje apibrėžtas klavišas Ctrl. 2 – raidžių eilėje apibrėžta raidė P.'
      marked: [Ctrl, P]
    tip: Nieko neatsivėrė? Spustelėkite bet kur šiame puslapyje ir paspauskite dar kartą.
  - title: Atverkite spausdinimą
    kind: do
    only: [mac]
    away: none
    text: Šiame puslapyje kartu paspauskite **Command** (1) – klavišą su ženklu ⌘ – ir **P** (2). Atsivers spausdinimo langas.
    image:
      src: media/shared/print/keys-cmd-p.svg
      alt: 'Klaviatūra. 1 – kairėje nuo tarpo klavišo apibrėžtas klavišas Command. 2 – raidžių eilėje apibrėžta raidė P.'
      marked: [Command, P]
    tip: Nieko neatsivėrė? Spustelėkite bet kur šiame puslapyje ir paspauskite dar kartą.
  - title: Pasirinkite spausdintuvą
    kind: do
    away: none
    text: Dešinėje, pirmame laukelyje, spustelėkite rodyklę ir pasirinkite savo spausdintuvą (1).
    image:
      src: media/shared/print/print-printer.svg
      alt: 'Kompiuterio ekranas su spausdinimo langu: kairėje lapo vaizdas, dešinėje laukeliai. 1 – apibrėžtas pirmasis laukelis su spausdintuvu.'
    tip: Spausdintuvo neturite? Pasirinkite „Išsaugoti kaip PDF“ – gausite failą. Tada mygtukas apačioje vadinsis „Išsaugoti“.
  - title: Spausdinkite
    kind: do
    only: [windows, chromebook]
    away: none
    text: Apačioje dešinėje spustelėkite **Spausdinti** (1). Po minutės lapas išlįs iš spausdintuvo.
    image:
      src: media/shared/print/print-button.svg
      alt: 'Tas pats spausdinimo langas. 1 – apačioje dešinėje apibrėžtas tamsus mygtukas.'
      marked: [Spausdinti]
    tip: Nieko neišlindo? Patikrinkite, ar spausdintuvas įjungtas ir jame yra popieriaus.
  - title: Spausdinkite
    kind: do
    only: [mac]
    away: none
    text: Apačioje dešinėje spustelėkite **Print** (1) – taip angliškai vadinasi „Spausdinti“. Po minutės lapas išlįs iš spausdintuvo.
    image:
      src: media/shared/print/print-button.svg
      alt: 'Tas pats spausdinimo langas. 1 – apačioje dešinėje apibrėžtas tamsus mygtukas.'
      marked: [Print]
    tip: Nieko neišlindo? Patikrinkite, ar spausdintuvas įjungtas ir jame yra popieriaus.
  - title: Dabar – jūsų dokumentas
    kind: do
    only: [windows, chromebook]
    away: true
    text: Atidarykite sąskaitą, bilietą ar laišką, kurį reikia atsispausdinti. Darykite tą patį – **Ctrl** (1) ir **P** (2).
    image:
      src: media/shared/print/keys-ctrl-p.svg
      alt: 'Klaviatūra. 1 – apatinės eilės kairėje apibrėžtas klavišas Ctrl. 2 – raidžių eilėje apibrėžta raidė P.'
      marked: [Ctrl, P]
    tip: Reikia tik vieno puslapio? Spausdinimo lange, laukelyje „Puslapiai“, nurodykite jo numerį.
  - title: Dabar – jūsų dokumentas
    kind: do
    only: [mac]
    away: true
    text: Atidarykite sąskaitą, bilietą ar laišką, kurį reikia atsispausdinti. Darykite tą patį – **Command** (1) ir **P** (2).
    image:
      src: media/shared/print/keys-cmd-p.svg
      alt: 'Klaviatūra. 1 – kairėje nuo tarpo klavišo apibrėžtas klavišas Command. 2 – raidžių eilėje apibrėžta raidė P.'
      marked: [Command, P]
    tip: Reikia tik vieno puslapio? Spausdinimo lange, laukelyje „Pages“, nurodykite jo numerį.
---
Telefonu spausdinti irgi galima. Paprasčiausia – kompiuteriu, prijungtu prie to paties „Wi-Fi“ kaip spausdintuvas.
