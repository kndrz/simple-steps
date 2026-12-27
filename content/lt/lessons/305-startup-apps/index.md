---
# Įrenginio pamoka: išjungti programas, kurios pasileidžia kartu su kompiuteriu. Ne mokinio tekstas.
# Kodėl ši pamoka: senas nešiojamasis kompiuteris kelias minutes stringa, nes kartu su juo pasileidžia pokalbių,
# muzikos, nuotraukų ir atnaujinimų programos. Išjungus jos neišsitrina – tik nebesileidžia pačios.
# Žodžiai: „Windows“ – „Microsoft“ pagalba lietuviškai („Paleisties programėlių konfigūravimas“, perskaityta
# 2026-12-27): Parametrai › Programėlės › Paleistis, jungiklis Įjungta / Išjungta; pirmas žingsnis – kaip 176 pamokos.
# „Mac“ lietuviškai nekalba (docs/ui-labels.md), todėl žodžiai angliški, iš „Apple“ vadovo „Open items automatically
# when you log in on Mac“: System Settings › General › Login Items & Extensions, pažymėti programą, minuso mygtukas
# po sąrašu (senesniuose – „Login Items“). „Chromebook“ tokių programų neturi.
# Šalia: 176 (pašalinti programą), 211 (vieta diske), 300 („Windows“ sauga).
# Paveikslėliai – piešiniai be žodžių (media/shared/startup/), pirmasis – 176 pamokos (media/shared/programs/).
id: 305-startup-apps
status: published
order: 574
group: device
reviewed: 2026-12-27
unverified: "„Windows“ žodžiai – iš lietuviško „Microsoft“ pagalbos puslapio, „Mac“ – iš „Apple“ vadovo; ekranų tikrame kompiuteryje niekas nematė"
title: Kompiuteris ilgai įsijungia? Išjunkite programas, kurios pasileidžia pačios
summary: Įjungus kompiuterį, kartu pasileidžia pokalbių, muzikos ir atnaujinimų programos, ir viskas stringa. Išjunkite nereikalingas – niekas neišsitrins.
minutes: 4
recipe: how-to
level: confident
teaches: [startup-apps]
skills: {startup-apps: 'Išjungti programas, kurios pasileidžia kartu su kompiuteriu'}
platforms: [windows, mac]
short:
  - „Windows“ kompiuteryje atidarykite nustatymus **Parametrai**, tada **Programėlės** ir **Paleistis**. Nereikalingų programų jungiklius išjunkite.
  - „Mac“ kompiuteryje atidarykite „System Settings“, tada bendruosius nustatymus (**General**) ir prisijungimo elementus (**Login Items & Extensions**). Pažymėkite programą ir spustelėkite minusą.
  - Programos neišsitrins, tik nebesileis pačios.
  - Nežinote, kam programa reikalinga? Palikite ją.
steps:
  - title: Kodėl kompiuteris stringa
    kind: read
    text: |
      Kartu su kompiuteriu pasileidžia daug programų: pokalbių, muzikos, nuotraukų, atnaujinimų. Kol jos įsijungia, viskas stringa. Ką daryti?
    compare:
      - text: Pirkti naują kompiuterį
        why: Ne visada reikia. Dažnai užtenka išjungti kelias programas.
        good: false
      - text: Išjungti programas, kurios pasileidžia pačios
        why: Tinka. Jos neišsitrins, tik nebesileis įjungus kompiuterį.
        good: true
  - title: Atidarykite nustatymus
    kind: do
    only: [windows]
    away: true
    text: Ekrano apačioje spustelėkite „Windows“ ženklą (1). Atsidariusiame lange spustelėkite krumpliaratį **Parametrai** (2).
    image:
      src: media/shared/programs/settings-windows.svg
      alt: 'Kompiuterio ekranas. 1 – apačioje apibrėžtas ženklas iš keturių mėlynų kvadratėlių. 2 – atsidariusiame lange apibrėžtas krumpliaratis.'
      marked: [Parametrai]
    tip: Krumpliaračio nematote? Tame pačiame lange parašykite „Parametrai“ ir paspauskite Enter.
  - title: Atidarykite paleisties sąrašą
    kind: do
    only: [windows]
    away: true
    text: Lango kairėje spustelėkite **Programėlės** (1), tada dešinėje – **Paleistis** (2).
    image:
      src: media/shared/startup/apps-windows.svg
      alt: 'Nustatymų langas. 1 – kairėje apibrėžta eilutė su keturiais kvadratėliais. 2 – dešinėje apibrėžta apatinė eilutė su ekrano ženklu.'
      marked: [Programėlės, Paleistis]
    tip: Eilutės „Paleistis“ nematote? Slinkite sąrašą žemyn.
  - title: Išjunkite nereikalingas
    kind: do
    only: [windows]
    away: true
    text: Prie programos, kurios nereikia vos įjungus kompiuterį, spustelėkite jungiklį (1), kad jis išsijungtų. Taip padarykite su visomis nereikalingomis.
    image:
      src: media/shared/startup/switch-windows.svg
      alt: 'Programų sąrašas, prie kiekvienos – įjungtas mėlynas jungiklis. 1 – apibrėžtas antrosios eilutės jungiklis.'
    tip: Nežinote, kam programa reikalinga? Palikite ją įjungtą.
  - title: Atidarykite nustatymus
    kind: do
    only: [mac]
    away: true
    text: Viršuje kairėje spustelėkite obuolį, tada „System Settings“. Kairėje spustelėkite bendruosius nustatymus (**General**) (1), dešinėje – prisijungimo elementus (**Login Items & Extensions**) (2).
    image:
      src: media/shared/startup/items-mac.svg
      alt: 'Nustatymų langas. 1 – kairėje apibrėžta eilutė su krumpliaračiu. 2 – dešinėje apibrėžta eilutė su ekrano ženklu, penkta iš viršaus.'
      marked: [General, Login Items & Extensions]
    tip: Eilutės nematote? Slinkite sąrašą žemyn. Senesniame „Mac“ ji vadinasi „Login Items“.
  - title: Išimkite nereikalingas
    kind: do
    only: [mac]
    away: true
    text: Sąraše spustelėkite programą, kurios nereikia vos įjungus kompiuterį (1). Po sąrašu spustelėkite minusą (2). Taip padarykite su visomis nereikalingomis.
    image:
      src: media/shared/startup/remove-mac.svg
      alt: 'Nustatymų langas. 1 – programų sąraše apibrėžta pažymėta antroji eilutė. 2 – po sąrašu apibrėžtas mygtukas su minusu.'
    tip: Nežinote, kam programa reikalinga? Palikite ją sąraše.
---
Skirtumą pajusite, kai kitą kartą įjungsite kompiuterį. Programos neišsitrins: atidaryti jas galėsite kaip visada.

Kompiuteris vis tiek lėtas? Gal trūksta vietos diske – kaip ją atlaisvinti, rodo pamoka [„Atlaisvinkite vietos kompiuteryje“](lesson:211-computer-space). Programos visai nereikia? Ją galima pašalinti, kaip rodo pamoka [„Pašalinkite nereikalingą programą iš kompiuterio“](lesson:176-remove-program).
