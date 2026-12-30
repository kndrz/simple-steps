---
# Kompiuterio pamoka: pelės žymeklis lekia per greitai ar šliaužia per lėtai – pakeisti jo greitį nustatymuose
#   („Windows“, „Mac“, „Chromebook“). Ne mokinio tekstas.
# Kodėl ši pamoka: per greitas žymeklis nušoka pro mygtuką, per lėtas vargina; dažnas mano, kad kalta pelė.
#   Kaimynės: 107 (didesnis žymeklis), 169 (pelė ir jutiklinis pultas), 419 (neveikia jutiklinis pultas).
# Faktai (skaityta 2026-12-28):
# - „Microsoft“ pagalba „Pelės parametrų keitimas“ (lietuviškai): „Pradžia“ › „Parametrai“ › „Bluetooth ir įrenginiai“
#   (ekrane taip, 419 pamoka) › „Pelė“, slankiklis „Pelės žymiklio greitis“. Jutiklinis pultas – „Jutiklinė dalis“
#   (jo slankiklio pavadinimas nepatikrintas, todėl pamokoje neminimas). „Windows“ klavišas ir I atidaro „Parametrus“.
# - „Apple“ „Mac“ naudotojo vadovas (angliškai, macOS lietuviškai neišverstas): „System Settings“, šoninėje juostoje
#   „Mouse“ arba „Trackpad“, slankiklis „Tracking speed“; jutikliniam pultui – skiltis „Point & Click“.
# - „Chromebook“ pagalba 1047367 (lietuviškai): laikas apačioje dešinėje › „Nustatymai“ › „Įrenginys“ › „Pelė“ arba
#   „Jutiklinė dalis“; slankikliai „Pelės greitis“ ir „Jutiklinės dalies greitis“.
# Paveikslėliai – piešiniai be žodžių (media/shared/pointerspeed/).
id: 454-pointer-speed
status: published
unverified: "„Mac“ ir „Chromebook“ ekranai nupiešti pagal pagalbą"
order: 723
group: device
reviewed: 2026-12-28
title: Pelės žymeklis per greitas ar per lėtas? Pakeiskite jo greitį
summary: Žymeklis nušoka per toli ar šliaužia per lėtai? Pelė greičiausiai tvarkinga – tereikia patempti vieną slankiklį nustatymuose.
minutes: 3
recipe: how-to
level: everyday
teaches: [pointer-speed]
uses: [mouse-touchpad]
skills: {pointer-speed: Pakeisti pelės žymeklio greitį}
platforms: [windows, mac, chromebook]
short:
  - „Windows“ kompiuteryje atidarykite programą „Parametrai“, spustelėkite „Bluetooth ir įrenginiai“, tada „Pelė“. Patempkite pelės greičio slankiklį.
  - „Mac“ kompiuteryje atidarykite nustatymus („System Settings“) ir spustelėkite „Mouse“ arba „Trackpad“. Patempkite slankiklį „Tracking speed“.
  - „Chromebook“ kompiuteryje atidarykite nustatymus, spustelėkite „Įrenginys“, tada „Pelė“ arba „Jutiklinė dalis“. Patempkite greičio slankiklį.
  - Kairėn – lėčiau, dešinėn – greičiau.
steps:
  - title: Kas kaltas?
    kind: read
    text: Pajudinate pelę vos vos, o žymeklis nušoka per pusę ekrano.
    compare:
      - text: Pirkti naują pelę
        why: Pelė tvarkinga – tiesiog nustatytas per didelis greitis.
        good: false
      - text: Sulėtinti žymeklį nustatymuose
        why: Tinka. Vienas slankiklis – ir žymeklis judės taip, kaip jums patogu.
        good: true
  - title: Pakeiskite greitį
    kind: do
    away: true
    only: [windows]
    text: Laikydami nuspaustą „Windows“ klavišą, paspauskite I – atsidarys „Parametrai“. Kairėje spustelėkite **Bluetooth ir įrenginiai** (1), tada „Pelė“. Patempkite slankiklį **Pelės žymiklio greitis** (2) – kairėn lėčiau, dešinėn greičiau.
    image:
      src: media/shared/pointerspeed/windows.svg
      alt: 'Parametrų langas. 1 – kairėje apibrėžta antra sąrašo eilutė. 2 – dešinėje apibrėžta eilutė su slankikliu.'
      marked: [Bluetooth ir įrenginiai, Pelės žymiklio greitis]
    tip: Nešiojamajame kompiuteryje jutiklinio pulto greitį rasite spustelėję „Bluetooth ir įrenginiai“, tada „Jutiklinė dalis“.
  - title: Pakeiskite greitį
    kind: do
    away: true
    only: [mac]
    text: Atidarykite nustatymus („System Settings“). Kairėje spustelėkite pelės (**Mouse**) (1) arba jutiklinio pulto („Trackpad“) nustatymus. Patempkite greičio slankiklį (**Tracking speed**) (2) – kairėn lėčiau, dešinėn greičiau.
    image:
      src: media/shared/pointerspeed/mac.svg
      alt: 'Nustatymų langas. 1 – kairėje apibrėžta sąrašo eilutė. 2 – dešinėje apibrėžta eilutė su slankikliu.'
      marked: [Mouse, Tracking speed]
    tip: Jutiklinio pulto nustatymuose šis slankiklis yra skiltyje „Point & Click“.
  - title: Pakeiskite greitį
    kind: do
    away: true
    only: [chromebook]
    text: Apačioje dešinėje spustelėkite laiką, tada nustatymų ženklą. Kairėje spustelėkite **Įrenginys** (1), tada „Pelė“. Patempkite slankiklį **Pelės greitis** (2) – kairėn lėčiau, dešinėn greičiau.
    image:
      src: media/shared/pointerspeed/chromebook.svg
      alt: 'Nustatymų langas. 1 – kairėje apibrėžta sąrašo eilutė. 2 – dešinėje apibrėžta eilutė su slankikliu.'
      marked: [Įrenginys, Pelės greitis]
    tip: Jutiklinio pulto greitį rasite puslapyje „Jutiklinė dalis“ – tai slankiklis „Jutiklinės dalies greitis“.
  - title: Išbandykite
    kind: do
    away: true
    text: Nuveskite žymeklį (1) nuo vieno ekrano krašto iki kito. Vis dar per greitai ar per lėtai? Patempkite slankiklį dar kiek. Pakeitimas išsisaugo pats.
    image:
      src: media/shared/pointerspeed/try.svg
      alt: 'Nešiojamojo kompiuterio ekranas. 1 – kairėje apibrėžtas pelės žymeklis, nuo jo per visą ekraną eina punktyrinė rodyklė į dešinę.'
---
Žymeklis per mažas ir sunku jį rasti? [Padidinkite jį](lesson:107-bigger-pointer). Jutiklinis pultas visai neveikia? [Įjunkite jį vėl](lesson:419-touchpad-off).
