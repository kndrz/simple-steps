---
# Pamoka: ar kompiuteris apsaugotas nuo virusų – „Windows“ sauga, „Mac“ ir „Chromebook“. Ne mokinio tekstas.
# Kodėl ši pamoka: daug kas mano, kad apsaugą nuo virusų reikia pirkti, arba nežino, ar ji įjungta. „Windows“ ją turi
#   nemokamai, o „Mac“ ir „Chromebook“ – įmontuotą. Šalia – 141 (netikras įspėjimas apie virusus), 144 (naujiniai).
# Faktai (skaityta 2026-12-27):
# - „Microsoft“ pagalba (straipsnis 17187, „Windows 11“ ir „Windows 10“): „Windows“ sauga įmontuota į „Windows“;
#   atidaroma paieška meniu Pradžia; „Apsauga nuo virusų ir grėsmių“ › „Spartusis žvalgymas“. Lietuviški žodžiai –
#   iš to paties straipsnio lietuviškai.
# - „Microsoft“ pagalba (straipsnis 4012987): įdiegus kitą suderinamą antivirusinę programą, „Microsoft Defender“
#   antivirusinė apsauga išsijungia pati.
# - HP pagalba (2025-07-15): žalias skritulys su varnele – įjungta, nieko daryti nereikia; raudonas skritulys su
#   kryželiu – reikia veiksmo, spustelėkite ir įjunkite apsaugą.
# - „Apple“ platformos saugos vadovas: „macOS“ turi įmontuotą antivirusinę „XProtect“, jos duomenys atnaujinami
#   automatiškai, kasdien.
# - „Google“ administratoriaus pagalba (1290515): „Chromebook“ atsinaujina automatiškai, turi „smėlio dėžę“ ir
#   „Verified Boot“, kuris pažeistą sistemą atkuria pats.
# Paveikslėliai – piešiniai be žodžių (media/shared/winsec/); naujinių žingsniai „Mac“ ir „Chromebook“ – kaip 144 pamokoje
#   (media/shared/computer-update/).
id: 300-windows-security
status: published
unverified: "„Windows“ žodžiai „Windows sauga“, „Apsauga nuo virusų ir grėsmių“, „Spartusis žvalgymas“ ir „Chromebook“ mygtukas „Patikrinkite, ar nėra naujinių“ – iš „Microsoft“ ir „Google“ pagalbos lietuviškai, tikrame ekrane jų niekas nematė"
order: 569
group: device
reviewed: 2026-12-27
title: Patikrinkite, ar kompiuteris apsaugotas nuo virusų
summary: „Windows“ turi nemokamą apsaugą nuo virusų – „Windows“ saugą. Per minutę pamatysite, ar ji įjungta.
minutes: 3
recipe: how-to
level: everyday
teaches: [antivirus-check]
skills: {antivirus-check: "Patikrinti, ar kompiuteris apsaugotas nuo virusų"}
platforms: [windows, mac, chromebook]
short:
  - „Windows“ jau turi nemokamą apsaugą nuo virusų – programą „Windows sauga“.
  - Apačioje spustelėkite „Windows“ ženklą, parašykite „Windows sauga“ ir atidarykite ją.
  - Visur žalios varnelės? Viskas gerai. Matote raudoną kryželį? Spustelėkite mygtuką po juo.
  - „Mac“ ir „Chromebook“ kompiuteriuose apsauga jau įdiegta ir atsinaujina pati.
steps:
  - title: Atidarykite „Windows“ saugą
    kind: do
    only: [windows]
    away: true
    text: Apačioje spustelėkite „Windows“ ženklą (1) ir parašykite „Windows sauga“. Viršuje spustelėkite **Windows sauga** (2).
    image:
      src: media/shared/winsec/open.svg
      alt: 'Kompiuterio ekranas su atidarytu meniu. 1 – apačioje apibrėžtas „Windows“ ženklas iš keturių langelių. 2 – meniu viršuje, po paieškos laukeliu, apibrėžta pirmoji eilutė su skydo ženklu.'
      marked: [Windows sauga]
    tip: Klaviatūroje yra „Windows“ klavišas su tuo pačiu ženklu. Paspauskite jį ir iškart rašykite.
  - title: Žiūrėkite į ženklus
    kind: do
    only: [windows]
    away: true
    text: Žalia varnelė (1) reiškia, kad viskas gerai. Raudonas kryželis (2) – kažkas išjungta. Spustelėkite mygtuką po juo.
    image:
      src: media/shared/winsec/home.svg
      alt: '„Windows“ saugos langas: kairėje sąrašas, dešinėje šešios plytelės. 1 – apibrėžta žalia varnelė prie pirmos plytelės ženklo. 2 – apibrėžta trečia plytelė su raudonu kryželiu ir mėlynu mygtuku.'
    tip: Įsidiegėte kitą antivirusinę programą? Tada „Windows“ savo apsaugą nuo virusų išjungia pati – taip ir turi būti.
  - title: Patikrinkite kompiuterį
    kind: do
    only: [windows]
    away: true
    text: Kairėje spustelėkite skydo ženklą – **Apsauga nuo virusų ir grėsmių** (1). Tada spustelėkite **Spartusis žvalgymas** (2) ir palaukite kelias minutes.
    image:
      src: media/shared/winsec/scan.svg
      alt: '„Windows“ saugos langas. 1 – kairėje apibrėžta antra eilutė su skydo ženklu. 2 – dešinėje apibrėžtas mėlynas mygtukas.'
      marked: [Apsauga nuo virusų ir grėsmių, Spartusis žvalgymas]
    tip: Kompiuterį „Windows“ sauga tikrina ir pati, nuolat. Patys tikrinkite, kai kas nors atrodo įtartina.
  - title: „Mac“ ir „Chromebook“
    kind: read
    only: [mac, chromebook]
    text: Čia apsauga nuo virusų jau įdiegta ir atsinaujina pati – įjungti nieko nereikia. Jums lieka viena – neatidėti sistemos naujinių.
    image:
      src: media/shared/winsec/built-in.svg
      alt: 'Du nešiojamieji kompiuteriai: kairėje su meniu juosta viršuje ir programų eile apačioje, dešinėje su apskritimu apatiniame kairiajame kampe. Abiejų ekranuose – žalias skydas su balta varnele.'
  - title: Patikrinkite naujinius
    kind: do
    only: [mac]
    away: true
    text: Viršuje kairėje spustelėkite obuolį, tada „System Settings“. Kairėje spustelėkite **General** (1), dešinėje – **Software Update** (2).
    image:
      src: media/shared/computer-update/update-mac.svg
      alt: 'Nustatymų langas. 1 – kairėje apibrėžta eilutė su krumpliaračiu. 2 – dešinėje apibrėžta antroji eilutė su apskritos rodyklės ženklu.'
      marked: [General, Software Update]
    tip: Nešiojamąjį kompiuterį prijunkite prie kroviklio. Senesniame „Mac“ kompiuteryje spustelėkite obuolį, „System Preferences“, tada „Software Update“.
  - title: Patikrinkite naujinius
    kind: do
    only: [chromebook]
    away: true
    text: Apačioje dešinėje spustelėkite laiką, tada „Nustatymai“. Kairėje apačioje spustelėkite **Apie „ChromeOS“** (1), dešinėje – **Patikrinkite, ar nėra naujinių** (2).
    image:
      src: media/shared/computer-update/update-chromebook.svg
      alt: 'Nustatymų langas. 1 – kairėje apačioje apibrėžta eilutė su raidės i ženklu. 2 – viršuje dešinėje apibrėžtas baltas mygtukas mėlynu kraštu.'
      marked: ['Apie „ChromeOS“', 'Patikrinkite, ar nėra naujinių']
    tip: Parašyta, kad kompiuteris atnaujintas? Nieko daryti nereikia. Ant mygtuko dabar parašyta „Paleisti iš naujo“? Spustelėkite jį.
---
Svetainėje iššoko langas „Rasta virusų!“ su telefono numeriu? Tai ne „Windows“ sauga, o apgavystė – ką daryti, rodo [141 pamoka](lesson:141-fake-virus-page). Kaip atnaujinti kompiuterį, rodo [144 pamoka](lesson:144-update-computer).
