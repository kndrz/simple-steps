---
# Kompiuterio pamoka: langas atsidarė mažas – išskleisti jį per visą ekraną ir grąžinti ankstesnį dydį („Windows“ ir
#   „Chromebook“ – kvadratėlis viršuje dešinėje, „Mac“ – žalias mygtukas viršuje kairėje). Ne mokinio tekstas.
# Kodėl ši pamoka: mažame lange sunku įskaityti ir viskas atrodo susigrūdę, o mygtuko, kuris jį padidina, pradedantieji
#   dažnai nežino. Kaimynės: 106 (du langai greta), 180 (paslėpti langą ir susigrąžinti).
# Faktai (skaityta 2026-12-28):
# - „Microsoft“ sparčiųjų klavišų sąrašas (lietuviškai): „Windows + rodyklė aukštyn: Maksimizuoti aktyvųjį langą.“
# - „Apple“ „Mac“ naudotojo vadovas mchl9c21d2be (angliškai, macOS lietuviškai neišverstas): „Click the green button in
#   the top-left corner of the window“ – langas per visą ekraną; meniu juosta pasirodo nuvedus žymeklį prie ekrano
#   viršaus, „Dock“ – nuvedus prie jo vietos; išeiti – vėl žalias mygtukas arba „Exit Full Screen“.
# - „Chromebook“ pagalba 177891 (lietuviškai): „Lango padidinimas: viršuje dešinėje spustelėkite „Padidinti“.“ „Viso
#   ekrano peržiūra: klaviatūros viršuje paspauskite viso ekrano klavišą (arba F4).“ „Chromium“ lietuviškame vertime
#   lango mygtukas vadinasi „Išskleisti“, todėl pamoka mygtuko pavadinimo necituoja.
# - Žingsniai daromi čia pat – galima išskleisti ir šios pamokos langą (away: none).
# Paveikslėliai – piešiniai be žodžių (media/shared/winmax/).
id: 453-fill-screen
status: published
order: 722
group: device
reviewed: 2026-12-28
title: Langas per mažas? Išskleiskite jį per visą ekraną
summary: Programa ar puslapis atsidarė mažame lange, ir sunku įskaityti? Vienu spustelėjimu langas užims visą ekraną, o kitu – grįš į ankstesnį dydį.
minutes: 2
recipe: how-to
level: start
teaches: [fill-screen]
uses: [mouse-touchpad]
skills: {fill-screen: Išskleisti langą per visą ekraną}
platforms: [windows, mac, chromebook]
short:
  - „Windows“ ir „Chromebook“ kompiuteriuose lango viršuje dešinėje, šalia kryželio, spustelėkite kvadratėlį. Langas užims visą ekraną.
  - „Mac“ kompiuteryje lango viršuje kairėje spustelėkite žalią mygtuką.
  - Norite, kad langas vėl būtų mažesnis? Spustelėkite tą patį mygtuką dar kartą.
steps:
  - title: Kaip padidinti langą?
    kind: read
    text: Puslapis atsidarė mažame lange, o aplink matyti darbalaukis.
    compare:
      - text: Uždaryti langą ir atidaryti iš naujo
        why: Langas dažniausiai vėl atsidaro tokio pat dydžio.
        good: false
      - text: Išskleisti langą per visą ekraną
        why: Tinka. Vienas spustelėjimas – ir langas užims visą ekraną.
        good: true
  - title: Išskleiskite langą
    kind: do
    away: none
    only: [windows]
    text: Lango viršuje dešinėje, tarp brūkšnelio ir kryželio, spustelėkite kvadratėlį (1). Langas užims visą ekraną.
    image:
      src: media/shared/winmax/windows-fill.svg
      alt: 'Nešiojamasis kompiuteris, darbalaukyje nedidelis langas. 1 – lango viršuje dešinėje apibrėžtas kvadratėlis tarp brūkšnelio ir kryželio.'
    tip: Tą patį padarysite klavišais – laikykite nuspaudę „Windows“ klavišą ir paspauskite rodyklę aukštyn.
  - title: Grąžinkite ankstesnį dydį
    kind: do
    away: none
    only: [windows]
    text: Kvadratėlio vietoje dabar du persidengę kvadratėliai (1). Spustelėkite juos – langas grįš į ankstesnį dydį.
    image:
      src: media/shared/winmax/windows-back.svg
      alt: 'Langas per visą nešiojamojo kompiuterio ekraną. 1 – viršuje dešinėje apibrėžti du persidengę kvadratėliai tarp brūkšnelio ir kryželio.'
  - title: Išskleiskite langą
    kind: do
    away: none
    only: [mac]
    text: Lango viršuje kairėje spustelėkite žalią mygtuką (1). Langas užims visą ekraną.
    image:
      src: media/shared/winmax/mac-fill.svg
      alt: 'Nešiojamasis kompiuteris, darbalaukyje nedidelis langas. 1 – lango viršuje kairėje apibrėžtas žalias mygtukas.'
    tip: Viršutinė meniu juosta ir programų juosta apačioje pasislėps. Nuveskite žymeklį prie ekrano viršaus ar apačios – jos vėl pasirodys.
  - title: Grąžinkite ankstesnį dydį
    kind: do
    away: none
    only: [mac]
    text: Nuveskite žymeklį prie ekrano viršaus – pasirodys lango mygtukai. Spustelėkite žalią mygtuką dar kartą (1). Langas grįš į ankstesnį dydį.
    image:
      src: media/shared/winmax/mac-back.svg
      alt: 'Langas per visą nešiojamojo kompiuterio ekraną, viršuje meniu juosta ir žymeklis. 1 – lango viršuje kairėje apibrėžtas žalias mygtukas.'
  - title: Išskleiskite langą
    kind: do
    away: none
    only: [chromebook]
    text: Lango viršuje dešinėje, tarp brūkšnelio ir kryželio, spustelėkite kvadratėlį (1). Langas užims visą ekraną.
    image:
      src: media/shared/winmax/chromebook-fill.svg
      alt: 'Nešiojamasis kompiuteris, darbalaukyje nedidelis langas, apačioje tamsi juosta. 1 – lango viršuje dešinėje apibrėžtas kvadratėlis tarp brūkšnelio ir kryželio.'
    tip: Norite, kad dingtų ir lango viršus? Paspauskite viso ekrano klavišą klaviatūros viršuje (arba F4). Paspaudus dar kartą, viskas grįš.
  - title: Grąžinkite ankstesnį dydį
    kind: do
    away: none
    only: [chromebook]
    text: Mygtukas, kurį spustelėjote, dabar atrodo kitaip (1). Spustelėkite jį dar kartą – langas grįš į ankstesnį dydį.
    image:
      src: media/shared/winmax/chromebook-back.svg
      alt: 'Langas per visą nešiojamojo kompiuterio ekraną, apačioje tamsi juosta. 1 – viršuje dešinėje, tarp brūkšnelio ir kryželio, apibrėžtas mygtukas.'
---
Norite matyti du langus greta? [Štai kaip juos sudėti](lesson:106-side-by-side). Langą paslėpėte ir neberandate? [Štai kaip jį susigrąžinti](lesson:180-hide-window).
