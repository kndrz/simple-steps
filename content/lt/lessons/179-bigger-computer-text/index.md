---
# Įrenginio pamoka: didesnės raidės visame kompiuteryje (meniu, aplankuose, failų pavadinimuose). Ne mokinio tekstas.
# 27 pamoka (raidės telefone) – kaimynė.
# Faktai (skaityta 2026-12-26):
# - „Windows“: „Windows“ klavišas + U atidaro nustatymus „pritaikymo neįgaliesiems skiltyje“
#   (https://support.microsoft.com/lt-lt/accessibility/windows/keyboard-shortcuts-in-windows). „Pasirinkite teksto
#   dydį. Vilkite teksto dydžio slankiklį į dešinę … pasirinkite Taikyti“, keičiasi „pavadinimo juostos, meniu ir
#   piktogramų tekstai“; viskas kartu – „Ekranas“ › „Mastelis“; „Windows 10“ tais pačiais klavišais atidaro puslapį,
#   kuriame slankiklis jau yra (https://support.microsoft.com/lt-lt/accessibility/windows/make-text-and-apps-bigger).
#   Pavadinimai „Pritaikymas neįgaliesiems“ › „Teksto dydis“
#   (https://support.microsoft.com/lt-lt/accessibility/windows/change-the-size-of-text-in-windows).
# - „Mac“: „Apple“ meniu › „System Settings“ › šone „Accessibility“ › „Display“ › žemiau, dalyje „Text“, „Text size“ ›
#   slankiklis į dešinę; keičiasi darbalaukis, programų šoninės juostos ir sąraše esančios programos, o kitokį
#   programos dydį duoda meniu prie jos vardo (https://support.apple.com/lt-lt/guide/mac-help/mchld786f2cd/mac;
#   puslapis lietuviškoje svetainėje angliškas). „macOS 12“ ir senesnėse – „System Preferences“ (to paties
#   puslapio 12.0 versija). „Menu bar size“ › „Large“, tada atsijungti ir prisijungti
#   (https://support.apple.com/guide/mac-help/unac089/mac). Viskas kartu – „Displays“ › „Larger Text“
#   (https://support.apple.com/guide/mac-help/mchlbc4c53ca/mac). macOS neturi lietuviškos sąsajos (53 ir 57 pamokos).
# - „Chromebook“: apačioje dešinėje laikas › „Nustatymai“ › „Įrenginys“ › „Ekranai“ › „Pateikties ir teksto dydis“
#   (https://support.google.com/chromebook/answer/1060909?hl=lt). Kad tai slankiklis, sako „Google“ kūrėjų puslapis
#   (https://developers.google.com/chromeos/app-development/learn/optimizing-games-display.md). Klavišai: „Ctrl“,
#   „Shift“ ir + didina viską, su 0 – grąžina (https://support.google.com/chromebook/answer/6320705?hl=lt).
#   Pritaikomumo puslapyje „Pateikties nustatymai“ keičia tą patį dydį
#   (https://support.google.com/chromebook/answer/177893?hl=lt); čia kelias trumpesnis ir aprašytas iki galo.
# - Krumpliaračio vieta „Chromebook“ skydelyje, langų išdėstymas ir spalvos piešiniuose – ne iš šių puslapių.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/textsize/).
id: 179-bigger-computer-text
status: published
order: 419
group: device
reviewed: 2026-12-26
unverified: "mygtukų pavadinimai ir kelias – iš „Microsoft“, „Apple“ ir „Google“ pagalbos puslapių; tikrame kompiuteryje niekas jų dar nepatikrino"
title: Padidinkite raides kompiuteryje
summary: Meniu, aplankų ir failų pavadinimai per smulkūs? Vienas slankiklis nustatymuose padidins juos visame kompiuteryje.
minutes: 3
recipe: how-to
level: everyday
teaches: [computer-text-size]
skills: {computer-text-size: Padidinti raides kompiuteryje}
platforms: [windows, mac, chromebook]
short:
  - „Windows“ kompiuteryje, laikydami nuspaustą „Windows“ klavišą, paspauskite U, tada spustelėkite **Teksto dydis**. Pakeitę dydį, spustelėkite **Taikyti**.
  - „Mac“ kompiuteryje spustelėkite obuolį, tada sistemos nustatymus (**System Settings**), prieinamumą (**Accessibility**), ekraną (**Display**) ir teksto dydį (**Text size**).
  - „Chromebook“ kompiuteryje spustelėkite laiką, krumpliaratį, tada **Įrenginys** ir **Ekranai**.
  - Ten slankiklį patraukite į dešinę – raidės padidės. Per didelės? Patraukite jį į kairę.
steps:
  - title: 'Tas pats aplankas: smulkios ir didelės raidės'
    kind: read
    text: Kairėje meniu ir failų pavadinimai smulkūs, dešinėje – tie patys, tik didesni. Taip galite padaryti ir savo kompiuteryje.
    image:
      src: media/shared/textsize/before-after.svg
      alt: Du langai su tuo pačiu failų sąrašu. Kairėje raidės smulkios, tada rodyklė, dešinėje – didelės.
  - title: Atidarykite nustatymus
    kind: do
    only: [windows]
    away: true
    text: Laikydami nuspaustą klavišą su „Windows“ ženklu (1), paspauskite raidę U (2). Atsidarys nustatymų puslapis „Pritaikymas neįgaliesiems“ – jis naudingas visiems.
    image:
      src: media/shared/textsize/keys-windows.svg
      alt: 'Klaviatūra. 1 – apatinėje eilėje apibrėžtas klavišas su keturiais kvadratėliais. 2 – raidžių eilėje apibrėžta raidė U.'
    tip: Pirma nuspauskite ir laikykite „Windows“ klavišą, tada trumpai paspauskite U.
  - title: Atidarykite nustatymus
    kind: do
    only: [mac]
    away: true
    text: Ekrano viršuje kairėje spustelėkite obuolį (1). Sąraše pasirinkite sistemos nustatymus (**System Settings**) (2).
    image:
      src: media/shared/textsize/open-mac.svg
      alt: 'Kompiuterio ekrano viršus. 1 – kairiajame kampe apibrėžtas obuolio ženklas. 2 – atsidariusiame sąraše apibrėžta antroji eilutė.'
      marked: [System Settings]
    tip: Senesniame „Mac“ kompiuteryje matote „System Preferences“? Spustelėkite **Displays**, pasirinkite **Scaled**, tada **Larger Text**. Tolesnių žingsnių nereikės.
  - title: Atidarykite nustatymus
    kind: do
    only: [chromebook]
    away: true
    text: Ekrano apačioje dešinėje spustelėkite laiką (1). Atsidariusio skydelio apačioje dešinėje spustelėkite krumpliaratį (2).
    image:
      src: media/shared/textsize/open-chromebook.svg
      alt: 'Kompiuterio ekranas. 1 – apačioje dešinėje apibrėžtas laikas. 2 – virš jo atsidariusio skydelio apačioje dešinėje apibrėžtas krumpliaratis.'
    tip: Skydelį atidaro ir klavišai – laikydami nuspaustus Alt ir Shift, paspauskite S.
  - title: Raskite teksto dydį
    kind: do
    only: [windows]
    away: true
    text: Spustelėkite **Teksto dydis** (1). Tokios eilutės nėra, bet slankiklį jau matote? Eikite prie kito žingsnio.
    image:
      src: media/shared/textsize/find-windows.svg
      alt: 'Nustatymų langas. 1 – dešinėje, sąrašo viršuje, apibrėžta eilutė su raide A.'
      marked: [Teksto dydis]
    tip: Slankiklį iš karto mato tie, kurių kompiuteryje – „Windows 10“.
  - title: Raskite ekrano nustatymus
    kind: do
    only: [mac]
    away: true
    text: Lango kairėje spustelėkite prieinamumą (**Accessibility**) (1), tada dešinėje – ekraną (**Display**) (2).
    image:
      src: media/shared/textsize/find-mac.svg
      alt: 'Nustatymų langas. 1 – kairėje apibrėžta eilutė su žmogeliuku apskritime. 2 – dešinėje apibrėžta eilutė su saulės ženklu.'
      marked: [Accessibility, Display]
    tip: Eilutės nematote? Kairįjį sąrašą paslinkite žemyn.
  - title: Raskite ekrano nustatymus
    kind: do
    only: [chromebook]
    away: true
    text: Lango kairėje spustelėkite **Įrenginys** (1), tada dešinėje – **Ekranai** (2).
    image:
      src: media/shared/textsize/find-chromebook.svg
      alt: 'Nustatymų langas. 1 – kairėje apibrėžta eilutė su nešiojamuoju kompiuteriu. 2 – dešinėje apibrėžta eilutė su ekrano ženklu.'
      marked: [Įrenginys, Ekranai]
  - title: Padidinkite raides
    kind: do
    only: [windows]
    away: true
    text: Slankiklį (1) traukite į dešinę, kol pavyzdį bus patogu skaityti. Tada spustelėkite **Taikyti** (2).
    image:
      src: media/shared/textsize/slider-windows.svg
      alt: 'Nustatymų langas. Viršuje – teksto pavyzdys. 1 – po juo apibrėžtas slankiklio rutuliukas, rodyklė į dešinę. 2 – apibrėžtas tamsus mygtukas.'
      marked: [Taikyti]
    tip: Didėja tik pavyzdys? Taip ir turi būti – visos raidės pasikeis, kai spustelėsite „Taikyti“.
  - title: Padidinkite raides
    kind: do
    only: [mac]
    away: true
    text: Paslinkite žemyn ir spustelėkite teksto dydį (**Text size**) (1). Atsidariusiame lange slankiklį (2) patraukite į dešinę. Tokios eilutės nėra? Kairėje spustelėkite **Displays** ir pasirinkite **Larger Text**.
    image:
      src: media/shared/textsize/slider-mac.svg
      alt: 'Nustatymų langas. 1 – dešinėje apibrėžta eilutė. 2 – atsidariusiame lange apibrėžtas slankiklio rutuliukas, rodyklė į dešinę.'
      marked: [Text size]
      unmarked: {Displays: later, Larger Text: later}
    tip: Norite, kad padidėtų viskas, ne tik raidės? Tam irgi tinka **Displays** ir **Larger Text**.
  - title: Padidinkite raides
    kind: do
    only: [chromebook]
    away: true
    text: Raskite skiltį **Pateikties ir teksto dydis**. Ten slankiklį (1) patraukite truputį į dešinę – padidės ir raidės, ir visa kita.
    image:
      src: media/shared/textsize/slider-chromebook.svg
      alt: 'Nustatymų langas su ekrano ženklu. 1 – apibrėžtas slankiklio rutuliukas tarp mažos ir didelės raidės A, rodyklė į dešinę.'
      marked: [Pateikties ir teksto dydis]
    tip: Klavišais greičiau – laikydami nuspaustus Ctrl ir Shift, paspauskite +.
  - title: Patikrinkite, ar patogu
    kind: do
    only: [windows]
    away: true
    text: Atidarykite aplanką ir paskaitykite failų pavadinimus. Per dideli? Nustatymuose tą patį slankiklį (1) patraukite į kairę ir vėl spustelėkite **Taikyti** (2).
    image:
      src: media/shared/textsize/back-windows.svg
      alt: 'Nustatymų langas, teksto pavyzdys didelis. 1 – apibrėžtas slankiklio rutuliukas, rodyklė į kairę. 2 – apibrėžtas tamsus mygtukas.'
      marked: [Taikyti]
    tip: Kurioje nors programoje raidės liko smulkios? Nustatymuose spustelėkite **Ekranas** ir prie žodžio **Mastelis** pasirinkite didesnį skaičių – padidės viskas.
  - title: Patikrinkite, ar patogu
    kind: do
    only: [mac]
    away: true
    text: Paskaitykite failų pavadinimus darbalaukyje. Per dideli? Tą patį slankiklį (1) patraukite į kairę. Vienos programos raides pakeisite sąraše prie jos pavadinimo (2).
    image:
      src: media/shared/textsize/back-mac.svg
      alt: 'Teksto dydžio langas. 1 – apibrėžtas slankiklio rutuliukas, rodyklė į kairę. 2 – programų sąraše apibrėžtas laukelis prie pirmosios programos.'
    tip: Meniu ekrano viršuje liko smulkus? Ten pat, kur „Text size“, prie žodžių „Menu bar size“ pasirinkite „Large“. Tada paleiskite kompiuterį iš naujo.
  - title: Patikrinkite, ar patogu
    kind: do
    only: [chromebook]
    away: true
    text: Atidarykite paštą ar failus ir paskaitykite. Per didelės raidės? Nustatymuose tą patį slankiklį (1) patraukite į kairę.
    image:
      src: media/shared/textsize/back-chromebook.svg
      alt: 'Nustatymų langas su ekrano ženklu. 1 – apibrėžtas slankiklio rutuliukas arčiau didelės raidės A, rodyklė į kairę.'
    tip: Pradinį dydį grąžina klavišai – laikydami nuspaustus Ctrl ir Shift, paspauskite 0.
---
Smulkus tik vienas tinklalapis? Naršyklėje, laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite +. Pradinį dydį grąžinsite lygiai taip, tik vietoj + paspauskite 0.

Dydį galite keisti kada panorėję. Kaip padidinti pelės žymeklį, rodo [107 pamoka](lesson:107-bigger-pointer), kaip raides telefone – [27 pamoka](lesson:27-bigger-text).
