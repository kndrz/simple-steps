---
# Kompiuterio pamoka: kiek laiko ekranas lieka įjungtas, kai nieko nespaudžiate („Windows“, „Mac“, „Chromebook“).
# Ne mokinio tekstas.
# Kodėl ši pamoka: 91 pamoka tai daro telefone, o kompiuterio ekranas užgęsta skaitant receptą ar pildant formą.
# Prisijungti nereikia. 111 pamoka (užrakinti kompiuterį) – greta, todėl pamoka primena užrakinti pasitraukus.
# Faktai (skaityta 2026-12-26 ir 2026-12-27):
# - „Windows 11“ (https://support.microsoft.com/en-us/windows/0d6a2b6b-2e87-4611-9980-ac9ea2175734): „Settings“ ›
#   „System“ › „Power & battery“ › „Screen, sleep, & hibernate timeouts“ › „Turn my screen off after“ (kai
#   kraunasi ir kai veikia su akumuliatoriumi). Lietuviškas puslapis šiuos žodžius verčia nevienodai, todėl tekstas
#   jų nevadina: eilutė, prasidedanti žodžiu „Maitinimas“, skiltis su ekrano ženklu, pirmasis meniu.
# - „Mac“ (https://support.apple.com/guide/mac-help/mh11784): obuolio meniu › „System Settings“ › „Lock Screen“ ›
#   „Turn display off on battery when inactive“, tada „Turn display off on power adapter when inactive“. Meniu siūlo
#   1, 2, 3, 5, 10, 20, 30 minučių ir valandas, todėl pavyzdys – 10 minučių (jį turi ir „Windows“).
# - „Chromebook“ (https://support.google.com/chromebook/answer/3420029?hl=lt, 2587994): „Nustatymai“ › „Sistemos
#   nuostatos“ › „Maitinimas“ › „Kai neaktyvus ir veikia su akumuliatoriumi“ › „Palikti ekraną įjungtą“; minučių
#   nesiūlo (numatyta: 8 min. prijungus kroviklį, 6 – su akumuliatoriumi).
# Paveikslėliai – piešiniai be žodžių (media/shared/computer-screen-off/).
id: 220-computer-screen-timeout
status: published
order: 461
group: device
reviewed: 2026-12-27
unverified: "„Windows“ ir „Chromebook“ maitinimo nustatymų lietuviškų žodžių bei „Mac“ meniu tikrame kompiuteryje niekas nematė"
title: Palikite kompiuterio ekraną įjungtą ilgiau
summary: Skaitote receptą ar pildote formą, o ekranas vis užgęsta? Nustatymuose pailginkite laiką – tai užtruks minutę.
minutes: 3
recipe: how-to
level: everyday
teaches: [screen-timeout-computer]
skills: {screen-timeout-computer: 'Pailginti laiką, po kurio kompiuterio ekranas užgęsta'}
platforms: [windows, mac, chromebook]
short:
  - Ekranas užgęsta, kai kelias minutes nieko nespaudžiate. Tą laiką galima pailginti.
  - „Windows“ kompiuteryje spustelėkite „Pradžia“, „Parametrai“, „Sistema“, „Maitinimas“, tada skiltyje su ekrano ženklu pasirinkite ilgesnį laiką.
  - „Mac“ kompiuteryje spustelėkite obuolį, „System Settings“, „Lock Screen“ ir pirmajame meniu pasirinkite ilgesnį laiką.
  - „Chromebook“ kompiuteryje spustelėkite laiką, „Nustatymai“, „Sistemos nuostatos“, „Maitinimas“, tada pasirinkite „Palikti ekraną įjungtą“.
  - Pasitraukdami nuo kompiuterio, vis tiek jį užrakinkite.
steps:
  - title: Kodėl ekranas užgęsta?
    kind: read
    text: Skaitote receptą ekrane, o jis vis užgęsta. Ką daryti?
    compare:
      - text: Nustatymuose pailginti laiką, po kurio ekranas užgęsta
        why: Tinka. Ekranas švies ilgiau, o pasitraukus vis tiek užges.
        good: true
      - text: Kas minutę pajudinti pelę
        why: Veikia, bet vargina. Geriau vieną kartą pakeisti nustatymą.
        good: false
      - text: Išjungti kompiuterį ir vėl įjungti
        why: Nepadės – po kelių minučių ekranas vėl užges.
        good: false
  - title: Pailginkite laiką
    kind: do
    only: [windows]
    away: true
    text: Spustelėkite „Pradžia“, tada „Parametrai“. Kairėje spustelėkite „Sistema“, dešinėje – eilutę, kuri prasideda žodžiu „Maitinimas“. Išskleiskite skiltį su ekrano ženklu (1) ir pirmajame meniu pasirinkite, pavyzdžiui, 10 minučių (2).
    image:
      src: media/shared/computer-screen-off/screen-off-windows.svg
      alt: 'Maitinimo nustatymai. 1 – viršuje apibrėžta išskleista skiltis su ekrano ženklu. 2 – po ja, pirmojoje eilutėje, apibrėžtas meniu.'
    tip: Ekrano užgesimo laikas nustatomas atskirai dviem atvejams – kai kompiuteris kraunasi ir kai veikia su akumuliatoriumi. Pakeiskite abu.
  - title: Pailginkite laiką
    kind: do
    only: [mac]
    away: true
    text: Viršuje kairėje spustelėkite obuolį, tada „System Settings“. Kairėje spustelėkite **Lock Screen** (1). Pirmajame meniu (2) pasirinkite, pavyzdžiui, 10 minučių.
    image:
      src: media/shared/computer-screen-off/screen-off-mac.svg
      alt: 'Nustatymų langas. 1 – kairėje apibrėžta eilutė su spynos ženklu. 2 – dešinėje, pirmojoje eilutėje, apibrėžtas meniu su dviem rodyklėmis.'
      marked: [Lock Screen]
    tip: Pirmasis meniu – kai „Mac“ veikia su akumuliatoriumi, antrasis – kai prijungtas prie kroviklio.
  - title: Palikite ekraną įjungtą
    kind: do
    only: [chromebook]
    away: true
    text: Apačioje dešinėje spustelėkite laiką, tada „Nustatymai“. Kairėje spustelėkite „Sistemos nuostatos“, dešinėje – „Maitinimas“. Prie eilutės **Kai neaktyvus ir veikia su akumuliatoriumi** (1) pasirinkite **Palikti ekraną įjungtą** (2).
    image:
      src: media/shared/computer-screen-off/screen-off-chromebook.svg
      alt: 'Nustatymų langas. 1 – dešinėje apibrėžta eilutė su akumuliatoriaus ženklu ir jos meniu. 2 – atsidariusiame meniu apibrėžtas paskutinis pasirinkimas.'
      marked: [Kai neaktyvus ir veikia su akumuliatoriumi, Palikti ekraną įjungtą]
    tip: „Chromebook“ minučių nesiūlo – ekranas neužges, kol kompiuteris atidarytas. Todėl pasitraukdami užrakinkite jį patys.
---
Pasitraukiate nuo kompiuterio? Užrakinkite jį. Kaip tai padaryti, rodo pamoka [Užrakinkite kompiuterį, kai nuo jo pasitraukiate](lesson:111-lock-computer). Kaip ekraną ilgiau palikti įjungtą telefone, rodo pamoka [Palikite ekraną įjungtą, kol skaitote](lesson:91-screen-timeout).
