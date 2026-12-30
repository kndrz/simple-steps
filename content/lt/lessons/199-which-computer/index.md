---
# Kompiuterio pamoka: sužinoti kompiuterio modelį ir sistemos versiją („Windows“, „Mac“, „Chromebook“). Ne mokinio
# tekstas.
# Kodėl ši pamoka: 189 pamoka tai daro telefone, o meistrai, parduotuvės ir pagalbos puslapiai klausia „koks jūsų
# kompiuteris ir kokia sistema?“. Prisijungti nereikia. 144 pamoka (atnaujinti kompiuterį) – greta.
# Faktai (skaityta 2026-12-26):
# - „Windows 11“ (Microsoft lietuviškas puslapis a66d52c8): dešiniuoju spustelėti „Pradžia“ › „Parametrai“ ›
#   „Sistema“ › „Apie“; modelis – po įrenginio vardu, „Windows specifikacijos“ (leidimas, versija), „Įrenginio
#   specifikacijos“.
# - „Mac“: obuolio meniu › „About This Mac“: modelis (pvz., „MacBook Air“), lustas, „macOS“ versija.
# - „Chromebook“ (https://support.google.com/chromebook/answer/177889?hl=lt): laikas › „Nustatymai“ › kairėje apačioje
#   „Apie „ChromeOS““ › versija po „Google ChromeOS“; „Papildoma išsami informacija“ › „Naujinimo tvarkaraštis“
#   (iki kada gaus naujinius). Modelis – lipduke apačioje.
# Paveikslėliai – piešiniai be žodžių (media/shared/computer-about/).
id: 199-which-computer
status: published
order: 459
group: device
reviewed: 2026-12-27
unverified: "„Windows“ ir „Chromebook“ langų lietuviškų žodžių tikrame kompiuteryje niekas nematė"
title: Sužinokite savo kompiuterio modelį ir sistemą
summary: Taisykloje ar pagalbos puslapyje klausiama, koks jūsų kompiuteris ir kokia sistema? Atsakymą per minutę rasite nustatymuose.
minutes: 2
recipe: how-to
level: everyday
teaches: [which-computer]
skills: {which-computer: Sužinoti kompiuterio modelį ir sistemos versiją}
platforms: [windows, mac, chromebook]
short:
  - Taisyklose, parduotuvėse ir pagalbos puslapiuose klausiama kompiuterio modelio ir sistemos versijos.
  - „Windows“ kompiuteryje spustelėkite „Pradžia“, „Parametrai“, „Sistema“, tada „Apie“.
  - „Mac“ kompiuteryje spustelėkite obuolį, tada „About This Mac“.
  - „Chromebook“ kompiuteryje spustelėkite laiką, **Nustatymai**, tada **Apie „ChromeOS“**. Modelis – lipduke apačioje.
  - Nufotografuokite tą langą telefonu – nereikės nieko perrašinėti.
steps:
  - title: Ko klausia meistras?
    kind: read
    text: Meistras telefonu klausia, koks jūsų kompiuteris ir kokia jame sistema. Kaip atsakyti?
    compare:
      - text: Pažiūrėti kompiuterio nustatymuose
        why: Tinka. Ten parašytas ir modelis, ir sistemos versija.
        good: true
      - text: Pasakyti, kokios spalvos kompiuteris
        why: Gražu, bet meistrui reikia modelio ir sistemos.
        good: false
      - text: Pasakyti savo slaptažodį, kad pažiūrėtų pats
        why: Ne. Slaptažodžio niekam nesakykite – modelį ir sistemą rasite patys.
        good: false
  - title: Raskite modelį ir sistemą
    kind: do
    only: [windows]
    away: true
    text: Spustelėkite „Pradžia“, tada „Parametrai“. Kairėje spustelėkite „Sistema“, dešinėje apačioje – „Apie“. Modelis parašytas po kompiuterio vardu (1), sistemos versija – skiltyje **Windows specifikacijos** (2).
    image:
      src: media/shared/computer-about/about-windows.svg
      alt: 'Langas „Apie“. 1 – viršuje apibrėžta pilka eilutė po kompiuterio vardu. 2 – apibrėžta antroji skiltis su „Windows“ ženklu.'
      marked: [Windows specifikacijos]
    tip: Eilutė „Apie“ – pačioje sąrašo apačioje. Jos nematote? Slinkite žemyn.
  - title: Raskite modelį ir sistemą
    kind: do
    only: [mac]
    away: true
    text: Viršuje kairėje spustelėkite obuolį (1), tada pirmąją eilutę – **About This Mac** (2). Lange parašytas modelis, pavyzdžiui, „MacBook Air“, ir „macOS“ versija.
    image:
      src: media/shared/computer-about/about-mac.svg
      alt: 'Kompiuterio ekranas. 1 – viršuje kairėje apibrėžtas obuolio ženklas. Rodyklė veda į meniu: 2 – apibrėžta pirmoji jo eilutė.'
      marked: [About This Mac]
  - title: Raskite modelį ir sistemą
    kind: do
    only: [chromebook]
    away: true
    text: Apačioje dešinėje spustelėkite laiką, tada „Nustatymai“. Kairėje apačioje spustelėkite **Apie „ChromeOS“** (1). Versija parašyta po užrašu „Google ChromeOS“ (2).
    image:
      src: media/shared/computer-about/about-chromebook.svg
      alt: 'Nustatymų langas. 1 – kairėje apačioje apibrėžta eilutė su raidės i ženklu. 2 – dešinėje viršuje apibrėžta pilka eilutė po pavadinimu.'
      marked: ['Apie „ChromeOS“']
    tip: Modelio pavadinimas parašytas lipduke kompiuterio apačioje. Spustelėję „Papildoma išsami informacija“, pamatysite, iki kada kompiuteris gaus naujinius.
---
Meistrui užtenka modelio ir sistemos versijos, slaptažodžio jam sakyti nereikia. Kaip rasti telefono modelį, rodo pamoka [„Sužinokite savo telefono modelį“](lesson:189-phone-model).
