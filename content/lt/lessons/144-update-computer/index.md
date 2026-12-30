---
# Įrenginio pamoka: atnaujinti kompiuterį („Windows“, „Mac“, „Chromebook“). Ne mokinio tekstas.
# Kodėl ši pamoka: 48 pamoka atnaujina tik telefoną; kompiuterio naujiniai taip pat užtaiso spragas, o svetainės
# „Atnaujinkite dabar“ langas niekada nėra tikras naujinys. 125 pamoka (perkrauti) – greta, 141 – netikri įspėjimai.
# Faktai (skaityta 2026-12-26):
# - „Windows 11“: Pradžia › „Parametrai“ › „Windows Update“ › „Tikrinti, ar yra naujinimų“
#   (https://support.microsoft.com/lt-LT/accessibility/windows/use-a-screen-reader-to-check-and-run-windows-updates –
#   mygtuko lietuvišką vardą puslapis duoda tik kaip ekrano skaitytuvo vertimą, todėl unverified).
# - „Mac“: obuolio meniu › „System Settings“ › „General“ › „Software Update“ (macOS lietuviškai neišverstas).
# - „Chromebook“ (https://support.google.com/chromebook/answer/177889?hl=lt): laikas › „Nustatymai“ › „Apie „ChromeOS““ ›
#   „Patikrinkite, ar nėra naujinių“; naujinys atsisiunčia pats, tada pranešime „Paleisti iš naujo“.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/computer-update/).
id: 144-update-computer
status: published
order: 384
group: device
reviewed: 2026-12-26
unverified: "„Windows“ mygtuko „Tikrinti, ar yra naujinimų“ ir „Chromebook“ mygtuko „Patikrinkite, ar nėra naujinių“ lietuviškai ekrane niekas nematė"
title: Atnaujinkite kompiuterį
summary: Naujiniai užtaiso spragas, pro kurias lenda sukčiai. Ieškokite jų kompiuterio nustatymuose, ne svetainėse.
minutes: 4
recipe: how-to
level: everyday
teaches: [update-computer]
skills: {update-computer: Atnaujinti kompiuterio sistemą}
platforms: [windows, mac, chromebook]
short:
  - Naujiniai taiso klaidas ir užtaiso spragas, pro kurias lenda sukčiai.
  - Ieškokite jų tik kompiuterio nustatymuose. Svetainės langas „Atnaujinkite dabar“ – apgaulė.
  - „Windows“ kompiuteryje spustelėkite „Parametrai“, „Windows Update“, tada „Tikrinti, ar yra naujinimų“.
  - „Mac“ kompiuteryje spustelėkite obuolį, „System Settings“, „General“, tada „Software Update“.
  - „Chromebook“ kompiuteryje spustelėkite laiką, **Nustatymai**, **Apie „ChromeOS“**, tada **Patikrinkite, ar nėra naujinių**.
steps:
  - title: Kur ieškoti naujinių
    kind: read
    text: |
      Naršant iššoka langas: „Jūsų kompiuteris pasenęs, atsisiųskite naujinį.“
    compare:
      - text: Spustelėti ir atsisiųsti naujinį iš svetainės
        why: Taip dažnai atsisiunčiamas virusas. Tikri naujiniai ateina ne iš svetainių.
        good: false
      - text: Uždaryti langą ir patikrinti nustatymuose
        why: Tinka. Kompiuterio nustatymai rodo tik tikrus naujinius.
        good: true
  - title: Raskite naujinius
    kind: do
    only: [windows]
    away: true
    text: Spustelėkite „Pradžia“, tada „Parametrai“. Kairėje apačioje spustelėkite **Windows Update** (1), viršuje dešinėje – **Tikrinti, ar yra naujinimų** (2).
    image:
      src: media/shared/computer-update/update-windows.svg
      alt: 'Nustatymų langas. 1 – kairėje apačioje apibrėžta eilutė su apskritos rodyklės ženklu. 2 – viršuje dešinėje apibrėžtas mėlynas mygtukas.'
      marked: [Windows Update, 'Tikrinti, ar yra naujinimų']
    tip: Nešiojamąjį kompiuterį prijunkite prie kroviklio. Senesnėje „Windows“ versijoje eilutė **Windows Update** yra skiltyje „Naujinimas ir sauga“.
  - title: Raskite naujinius
    kind: do
    only: [mac]
    away: true
    text: Viršuje kairėje spustelėkite obuolį, tada „System Settings“. Kairėje spustelėkite **General** (1), dešinėje – **Software Update** (2).
    image:
      src: media/shared/computer-update/update-mac.svg
      alt: 'Nustatymų langas. 1 – kairėje apibrėžta eilutė su krumpliaračiu. 2 – dešinėje apibrėžta antroji eilutė su apskritos rodyklės ženklu.'
      marked: [General, Software Update]
    tip: Nešiojamąjį kompiuterį prijunkite prie kroviklio. Senesniame „Mac“ spustelėkite obuolį, „System Preferences“, tada „Software Update“.
  - title: Raskite naujinius
    kind: do
    only: [chromebook]
    away: true
    text: Apačioje dešinėje spustelėkite laiką, tada „Nustatymai“. Kairėje apačioje spustelėkite **Apie „ChromeOS“** (1), dešinėje – **Patikrinkite, ar nėra naujinių** (2).
    image:
      src: media/shared/computer-update/update-chromebook.svg
      alt: 'Nustatymų langas. 1 – kairėje apačioje apibrėžta eilutė su raidės i ženklu. 2 – viršuje dešinėje apibrėžtas baltas mygtukas mėlynu kraštu.'
      marked: ['Apie „ChromeOS“', 'Patikrinkite, ar nėra naujinių']
    tip: Parašyta, kad kompiuteris atnaujintas? Nieko daryti nereikia. Ant mygtuko dabar parašyta „Paleisti iš naujo“? Spustelėkite jį.
  - title: Įdiekite ir paleiskite iš naujo
    kind: read
    text: |
      Kompiuteris rado naujinį? Spustelėkite mygtuką, kuris jį atsisiunčia ir įdiegia. Pabaigoje kompiuteris paprašys paleisti jį iš naujo – sutikite.
    warning: Kol diegiama, kompiuterio neišjunkite ir neuždarykite dangčio.
---
Parašyta, kad viskas atnaujinta? Tada nieko daryti nereikia. Kompiuteris dažnai pats pasiūlo atsinaujinti – sutikite, kai turite laiko. Kaip paleisti kompiuterį iš naujo, rodo 125 pamoka.
