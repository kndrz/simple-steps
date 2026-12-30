---
# Kompiuterio pamoka: atsisiuntėte programą, o kompiuteris jos neatidaro ir įspėja („Windows“ – mėlynas „Microsoft
#   Defender SmartScreen“ langas, „Mac“ – „Apple“ negali patikrinti programos). Neatidaryti, failą išmesti. Ne mokinio
#   tekstas.
# Kodėl ši pamoka: sukčiai iš anksto „perspėja“, kad kompiuteris programos neatidarys, ir moko, kaip įspėjimą apeiti.
#   Kaimynės: 452 (užblokuotas atsisiuntimas), 300 („Windows“ sauga), 04 (sukčiai).
# Faktai (skaityta 2026-12-28):
# - „Windows“: „Windows protected your PC – Microsoft Defender SmartScreen prevented an unrecognized app from starting.
#   Running this app might put your PC at risk.“; po „More info“ atsiranda „Run anyway“ (UW–Madison KB 144696).
#   Pradžioje lange vienas mygtukas apačioje dešinėje („Don't run“). Lietuviško lango teksto šaltinio neradome,
#   todėl pamoka langą aprašo, o mygtuko neįvardija.
# - „Mac“ („Apple“ 102445): „Apple“ negali patikrinti programos dėl kenkėjiškų programų; pasirinkimai „Move to Trash“
#   arba „Done“; atidaryti vis tiek – tik jei esate tikri („System Settings“ › „Privacy & Security“ › „Open Anyway“).
#   „macOS“ lietuviškai neišversta, todėl mygtukas angliškas.
# Paveikslėliai – piešiniai be žodžių (media/shared/unsafeapp/).
id: 462-unknown-program
status: published
unverified: "lietuviško „Windows“ lango žodžių neradome; ekranai nupiešti pagal pagalbą"
order: 731
group: safe
reviewed: 2026-12-28
title: Kompiuteris neleidžia paleisti programos? Ir nepaleiskite
summary: Atsisiuntėte programą, o kompiuteris jos nepaleidžia ir įspėja? Jis jus saugo – tokios programos jis nepažįsta. Nepaleiskite jos.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [unknown-program]
uses: [download-warning]
skills: {unknown-program: 'Nepaleisti programos, kurios kompiuteris nepažįsta'}
platforms: [windows, mac]
short:
  - Atsisiuntėte programą, o kompiuteris ją sustabdė ir įspėja? Jis tokios programos nepažįsta ir neleidžia jos paleisti.
  - Įspėjimo neapeikite. „Windows“ kompiuteryje spustelėkite mygtuką lango apačioje dešinėje. „Mac“ kompiuteryje spustelėkite „Move to Trash“.
  - Puslapis ar laiškas moko, kaip įspėjimą apeiti? Taip elgiasi sukčiai.
  - Programos tikrai reikia? Atsisiųskite ją iš „Microsoft Store“, „App Store“ ar programos kūrėjo svetainės.
steps:
  - title: Kaip tai atrodo
    kind: read
    only: [windows]
    text: Paleidote atsisiųstą programą, o vietoj jos atsidarė mėlynas langas (1). Jame parašyta, kad „Windows“ apsaugojo kompiuterį, nes programos neatpažįsta.
    image:
      src: media/shared/unsafeapp/windows-seen.svg
      alt: 'Kompiuterio ekranas. 1 – apibrėžtas didelis mėlynas langas su antrašte, keliomis eilutėmis, pabraukta nuoroda ir vienu mygtuku apačioje dešinėje.'
  - title: Kaip tai atrodo
    kind: read
    only: [mac]
    text: Paleidote atsisiųstą programą, o vietoj jos atsidarė nedidelis langas su įspėjimo ženklu (1). Jame parašyta, kad „Apple“ negali patikrinti, ar programa nekenkėjiška.
    image:
      src: media/shared/unsafeapp/mac-seen.svg
      alt: '„Mac“ kompiuterio ekranas. 1 – apibrėžtas nedidelis langas su programos ženklu ir geltonu trikampiu, keliomis eilutėmis ir dviem mygtukais apačioje.'
  - title: Ką daryti?
    kind: read
    text: Atsisiuntėte nemokamą programą iš nežinomo puslapio, o kompiuteris jos nepaleidžia.
    compare:
      - text: Ieškoti, kaip ją vis tiek paleisti
        why: Taip sukčiai ir moko. Tokia programa gali pavogti slaptažodžius ar užrakinti failus.
        good: false
      - text: Nepaleisti ir failą išmesti
        why: Tinka. Kompiuteris jus apsaugojo, o be programos nieko neprarasite.
        good: true
  - title: Uždarykite langą
    kind: do
    away: true
    only: [windows]
    text: Spustelėkite vienintelį mygtuką lango apačioje dešinėje (1). Langas užsidarys, o programa nebus paleista.
    image:
      src: media/shared/unsafeapp/windows-close.svg
      alt: 'Tas pats mėlynas langas. 1 – apačioje dešinėje apibrėžtas mygtukas baltu kraštu.'
    tip: Failas liko aplanke „Atsisiuntimai“. Jį galite ištrinti. Pabraukto užrašo nespustelėkite – jis veda prie mygtuko, kuris programą vis tiek paleidžia.
  - title: Išmeskite programą
    kind: do
    away: true
    only: [mac]
    text: Spustelėkite **Move to Trash** (1). Programa atsidurs šiukšliadėžėje ir nebus paleista.
    image:
      src: media/shared/unsafeapp/mac-trash.svg
      alt: 'Tas pats nedidelis langas. 1 – apačioje kairėje apibrėžtas pilkas mygtukas.'
      marked: [Move to Trash]
    tip: Programos tikrai reikia? Atsisiųskite ją iš „App Store“ ar programos kūrėjo svetainės.
---
Panašiai elgiasi ir naršyklė: [„Chrome“ užblokavo pavojingą failą?](lesson:452-dangerous-download) Jei kas nors skambina ir prašo įdiegti programą, kuri „sutvarkys“ kompiuterį, [tai sukčiai](lesson:04-scams).
