---
# Kompiuterio pamoka: energijos taupymas nešiojamajame kompiuteryje („Windows“, „Mac“, „Chromebook“). Ne mokinio
# tekstas.
# Kodėl ši pamoka: 46 pamoka taupo tik telefono akumuliatorių, o nešiojamasis kompiuteris išsenka per susitikimą ar
# traukinyje. Vienas jungiklis, prisijungti nereikia. 206 pamoka (kas eikvoja akumuliatorių) – greta.
# Faktai (skaityta 2026-12-26 ir 2026-12-27):
# - „Windows 11“: sparčiųjų parametrų plytelė su lapeliu; „Settings“ › „System“ › „Power & battery“ › „Energy saver“
#   (https://support.microsoft.com/en-us/windows/0d6a2b6b-2e87-4611-9980-ac9ea2175734). Microsoft lietuviška lentelė
#   rašo „Parametrai > Sistema > Maitinimas & baterija > Energijos taupymas“; plytelės lietuviško vardo niekas nematė,
#   todėl unverified, o atsarginis kelias – paieška.
# - „Mac“: obuolio meniu › „System Settings“ › „Battery“ › „Low Power Mode“
#   (https://support.apple.com/guide/mac-help/mchlfc3b7879/mac). Kai kurie modeliai rodo „Energy Mode“ su meniu
#   „On battery“: „Low Power Mode“, „Automatic“, „High Power Mode“ (https://support.apple.com/101613, 2026-11-05).
#   macOS lietuviškai neišverstas.
# - „Chromebook“ (https://support.google.com/chromebook/answer/14428622?hl=lt): „Nustatymai“ › „Sistemos nuostatos“ ›
#   „Maitinimas“ › „Akumuliatoriaus tausojimo priemonė“; kol kraunasi, neįsijungia, o prijungus kroviklį išsijungia.
# Paveikslėliai – piešiniai be žodžių (media/shared/computer-battery/).
id: 198-laptop-battery-saver
status: published
order: 456
group: device
reviewed: 2026-12-27
unverified: "„Windows“ plytelės „Energijos taupymas“, „Chromebook“ jungiklio ir „Mac“ meniu tikrame kompiuteryje niekas nematė"
title: Pataupykite nešiojamojo kompiuterio akumuliatorių
summary: Kompiuteris išsikrauna per susitikimą ar traukinyje? Įjunkite energijos taupymą – akumuliatorius ištvers ilgiau.
minutes: 3
recipe: how-to
level: everyday
teaches: [battery-saver-computer]
skills: {battery-saver-computer: Įjungti energijos taupymą nešiojamajame kompiuteryje}
platforms: [windows, mac, chromebook]
short:
  - Energijos taupymas pritemdo ekraną ir apriboja tai, kas veikia fone. Akumuliatorius ištveria ilgiau.
  - „Windows“ kompiuteryje apačioje dešinėje spustelėkite akumuliatoriaus ženklą, tada plytelę su lapeliu.
  - „Mac“ kompiuteryje spustelėkite obuolį, „System Settings“, „Battery“, tada eilutėje „Low Power Mode“ pasirinkite „Only on Battery“.
  - „Chromebook“ kompiuteryje spustelėkite laiką, „Nustatymai“, „Sistemos nuostatos“, „Maitinimas“ ir įjunkite akumuliatoriaus tausojimą.
  - Prijungus kroviklį, taupymas paprastai išsijungia pats.
steps:
  - title: Kas iš tikrųjų taupo akumuliatorių?
    kind: read
    text: Laukia ilga kelionė traukiniu, o kompiuterio akumuliatorius – tik pusiau pilnas. Ką daryti?
    compare:
      - text: Įjungti energijos taupymą
        why: Tinka. Kompiuteris pritemdo ekraną ir mažiau dirba fone, todėl ištveria ilgiau.
        good: true
      - text: Atsisiųsti akumuliatoriaus taupymo programą
        why: Nereikia. Taupymas jau yra kompiuteryje, o tokios programos dažnai būna apgaulė.
        good: false
      - text: Iki galo iškrauti akumuliatorių ir tik tada krauti
        why: Ne. Šiuolaikiniam akumuliatoriui tai nepadeda. Krauti galima bet kada.
        good: false
  - title: Įjunkite energijos taupymą
    kind: do
    only: [windows]
    away: true
    text: Apačioje dešinėje spustelėkite tinklo, garso ir akumuliatoriaus ženklus (1). Atsidariusiame skydelyje spustelėkite plytelę su lapeliu – **Energijos taupymas** (2).
    image:
      src: media/shared/computer-battery/battery-windows.svg
      alt: 'Kompiuterio ekranas. 1 – apačioje dešinėje apibrėžti tinklo, garso ir akumuliatoriaus ženklai. Rodyklė veda į atsidariusį skydelį: 2 – apibrėžta plytelė su lapeliu.'
      marked: [Energijos taupymas]
    tip: Plytelės nėra? Spustelėkite „Pradžia“, parašykite „energijos taupymas“ ir atidarykite rastą parametrą.
  - title: Įjunkite energijos taupymą
    kind: do
    only: [mac]
    away: true
    text: Viršuje kairėje spustelėkite obuolį, tada „System Settings“. Kairėje spustelėkite **Battery** (1). Eilutėje **Low Power Mode** atidarykite meniu (2) ir pasirinkite **Only on Battery**.
    image:
      src: media/shared/computer-battery/battery-mac.svg
      alt: 'Nustatymų langas. 1 – kairėje apibrėžta eilutė su akumuliatoriaus ženklu. 2 – dešinėje, antrojoje eilutėje, apibrėžtas meniu su dviem rodyklėmis.'
      marked: [Battery, Low Power Mode]
      unmarked: {Only on Battery: later}
    tip: Vietoj „Low Power Mode“ matote „Energy Mode“? Eilutėje „On battery“ pasirinkite „Low Power Mode“.
  - title: Įjunkite energijos taupymą
    kind: do
    only: [chromebook]
    away: true
    text: Apačioje dešinėje spustelėkite laiką, tada „Nustatymai“. Kairėje spustelėkite „Sistemos nuostatos“, dešinėje – „Maitinimas“. Įjunkite jungiklį **Akumuliatoriaus tausojimo priemonė** (1).
    image:
      src: media/shared/computer-battery/battery-chromebook.svg
      alt: 'Nustatymų langas. Kairėje pažymėta eilutė su krumpliaračiu. 1 – dešinėje apibrėžtas jungiklis eilutėje su lapeliu.'
      marked: [Akumuliatoriaus tausojimo priemonė]
    tip: Kol kompiuteris kraunamas, jungiklio įjungti nepavyks. Prijungus kroviklį, taupymas išsijungia pats.
---
Kompiuteris vis tiek greitai išsikrauna? Pritemdykite ekraną ir uždarykite programas, kurių nenaudojate. Kaip taupyti telefono akumuliatorių, rodo pamoka [„Pataupykite telefono akumuliatorių“](lesson:46-battery-saver).
