---
# Kasdienė pamoka: atsispausdinti dokumentą ar puslapį kompiuteriu. Ne mokinio tekstas.
# Faktai patikrinti 2026-12-25:
# - Ctrl + P („Windows“, „Chromebook“) ir Command + P („Mac“) atveria spausdinimą naršyklėse, el. pašte ir dokumentuose.
# - „Chrome“ spausdinimo langas: dešinėje pirmas laukelis – spausdintuvas („Destination“), jame ir „Save as PDF“;
#   apačioje „Print“ (su PDF – „Save“), šalia „Cancel“. „Edge“ – tas pats išdėstymas. „Mac“ („Safari“): „Printer“ viršuje,
#   „Print“ apačioje dešinėje; macOS neturi lietuviškos sąsajos, todėl „Mac“ žingsnis sako angliškai.
# - Lietuviški „Chrome“ ir „Edge“ žodžiai („Spausdinti“, „Išsaugoti kaip PDF“, „Išsaugoti“, „Puslapiai“) paimti ne nuo
#   tikro ekrano: todėl unverified. 2026-12-25 su „Google“ „Chrome“ pagalba lietuviškai
#   (https://support.google.com/chrome/answer/1069693?hl=lt) sutampa „Spausdinti“, „Išsaugoti“, „Išsaugoti kaip PDF“;
#   „Puslapiai“, „Visi“, „Atšaukti“ ten neminimi.
# - „Chrome“ lango „Pages“ variantai: „All“, „Odd pages only“, „Even pages only“, „Custom“ (Chromium printing_strings.grdp,
#   IDS_PRINT_PREVIEW_OPTION_CUSTOM_PAGES); „Range“ – „Safari“ (macOS) žodis.
# Paveikslėliai – piešiniai, bendri visoms kalboms (media/shared/print/*.svg); klavišų užrašai – kaip ant klaviatūros.
id: 57-print
status: published
unverified: "„Spausdinti“, „Išsaugoti“ ir „Išsaugoti kaip PDF“ sutikrinti su „Chrome“ pagalba lietuviškai (2026-12-25); „Puslapiai“, „Visi“ ir „Atšaukti“ dar nepatvirtinti; nuo tikro ekrano niekas neperskaitė"
order: 279
group: device
reviewed: 2026-12-25
title: Atsispausdinkite dokumentą
summary: Reikia popierinės sąskaitos, bilieto ar prašymo? Kompiuteryje du klavišai atidaro spausdinimo langą beveik bet kurioje programoje.
minutes: 3
recipe: how-to
level: everyday
teaches: [print]
skills: {print: Atsispausdinti dokumentą}
platforms: [windows, mac, chromebook]
short:
  - Atidarykite tai, ką norite atsispausdinti.
  - Laikydami nuspaustą Ctrl („Mac“ kompiuteryje – Command), paspauskite P.
  - Lange pasirinkite spausdintuvą – tai pirmas laukelis.
  - Apačioje spustelėkite „Spausdinti“ („Mac“ kompiuteryje – „Print“).
steps:
  - title: Kaip tai atrodo
    kind: read
    text: Spausdinimo langą galite atidaryti naršyklėje, el. pašte ar dokumente. Jame pasirinksite spausdintuvą – tai pirmas laukelis (1), o apačioje spustelėsite spausdinimo mygtuką (2). Langas uždengs šį puslapį, todėl viską perskaitykite dabar.
    image:
      src: media/shared/print/print-window.svg
      alt: 'Kompiuterio ekranas su spausdinimo langu: lapo vaizdas ir laukeliai. 1 – apibrėžtas pirmasis laukelis su spausdintuvu. 2 – apačioje apibrėžtas tamsus mygtukas.'
  - title: Atsispausdinkite šį puslapį
    kind: do
    only: [windows, chromebook]
    away: none
    text: Laikydami nuspaustą **Ctrl** (1), paspauskite **P** (2). Lange patikrinkite, ar pirmame laukelyje – jūsų spausdintuvas, ir apačioje spustelėkite „Spausdinti“. Spausdintuvo nėra? Laukelyje pasirinkite „Išsaugoti kaip PDF“, tada „Išsaugoti“. Persigalvojote – spustelėkite „Atšaukti“. Vėl matysite šį puslapį.
    image:
      src: media/shared/print/keys-ctrl-p.svg
      alt: 'Klaviatūra. 1 – apatinės eilės kairėje apibrėžtas klavišas Ctrl. 2 – raidžių eilėje apibrėžta raidė P.'
      marked: [Ctrl, P]
    tip: Lapas neišlindo? Patikrinkite, ar spausdintuve yra popieriaus ir ar jis įjungtas.
  - title: Atsispausdinkite šį puslapį
    kind: do
    only: [mac]
    away: none
    text: Laikydami nuspaustą **Command** (1), klavišą su ženklu ⌘, paspauskite **P** (2). Lange patikrinkite, ar pirmame laukelyje – jūsų spausdintuvas, ir apačioje spustelėkite „Print“ (lietuviškai – „Spausdinti“). Spausdintuvo nėra? Ieškokite „Save as PDF“. Persigalvojote – spustelėkite „Cancel“. Vėl matysite šį puslapį.
    image:
      src: media/shared/print/keys-cmd-p.svg
      alt: 'Klaviatūra. 1 – kairėje nuo tarpo klavišo apibrėžtas klavišas Command. 2 – raidžių eilėje apibrėžta raidė P.'
      marked: [Command, P]
    tip: „Save as PDF“ nerandate? Naršyklėje „Safari“ ieškokite apačioje kairėje, po mygtuku „PDF“, naršyklėje „Chrome“ – spausdintuvų sąraše, tada spustelėkite „Save“.
  - title: Dabar – jūsų dokumentas
    kind: do
    only: [windows, chromebook]
    away: true
    text: Atidarykite sąskaitą, bilietą ar laišką, kurį reikia atsispausdinti. Paspauskite tuos pačius klavišus – **Ctrl** (1) ir **P** (2).
    image:
      src: media/shared/print/keys-ctrl-p.svg
      alt: 'Klaviatūra. 1 – apatinės eilės kairėje apibrėžtas klavišas Ctrl. 2 – raidžių eilėje apibrėžta raidė P.'
      marked: [Ctrl, P]
    tip: Reikia tik vieno puslapio? Lange prie „Puslapiai“ pasirinkite kitą variantą (ne „Visi“) ir įrašykite numerį.
  - title: Dabar – jūsų dokumentas
    kind: do
    only: [mac]
    away: true
    text: Atidarykite sąskaitą, bilietą ar laišką, kurį reikia atsispausdinti. Paspauskite tuos pačius klavišus – **Command** (1) ir **P** (2).
    image:
      src: media/shared/print/keys-cmd-p.svg
      alt: 'Klaviatūra. 1 – kairėje nuo tarpo klavišo apibrėžtas klavišas Command. 2 – raidžių eilėje apibrėžta raidė P.'
      marked: [Command, P]
    tip: Reikia tik vieno puslapio? Lange prie „Pages“ pasirinkite „Range“ („Chrome“ – „Custom“) ir įrašykite jo numerį.
---
Ši pamoka skirta kompiuteriui. Spausdinti galima ir telefonu, bet paprasčiausia – kompiuteriu, prijungtu prie to paties „Wi-Fi“ kaip ir spausdintuvas.
