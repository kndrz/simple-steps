---
# Kompiuterio pamoka: kompiuteris ėmė viską skaityti balsu – išjungti ekrano skaitytuvą („Windows“ – „Diktorius“,
#   „Mac“ – „VoiceOver“, „Chromebook“ – „ChromeVox“). Ne mokinio tekstas.
# Kodėl ši pamoka: vienas klavišų derinys įjungia skaitytuvą, kompiuteris kalba be paliovos, aplink mygtukus atsiranda
#   rėmelis, ir atrodo, kad kompiuteris sugedo. Telefono dvynė – 235 pamoka.
# Faktai (skaityta 2026-12-28):
# - „Microsoft“ pagalba 14234 (angliškai): „Windows“ logotipo klavišas + Ctrl + Enter paleidžia „Diktorių“, „To stop
#   the narrator, press these keys once more“; „Windows“ logotipo klavišas + Ctrl + N atidaro jo parametrus, kur
#   išjungiamas jungiklis „Use Narrator“. Lietuviškas sparčiųjų klavišų puslapis: Ctrl + „Windows“ + Enter –
#   „Atidaryti Diktorių“.
# - „Apple“ „VoiceOver“ vadovas vo2682 (angliškai, macOS lietuviškai neišverstas): „Press Command-F5“; su „Touch ID“ –
#   „press and hold the Command key, then quickly press Touch ID three times“; „System Settings“ › „Accessibility“ ›
#   „VoiceOver“.
# - „Chromebook“ pagalba 7031755 (lietuviškai): „„ChromeVox“ galite įjungti ar išjungti iš bet kurio puslapio
#   paspausdami Ctrl + Alt + z“.
# Paveikslėliai – piešiniai be žodžių (media/shared/readaloud/).
id: 416-computer-reader
status: published
unverified: "„Diktoriaus“ parametrų jungiklio pavadinimas lietuviškai nepatikrintas; klaviatūros nupieštos pagal pagalbą"
order: 685
group: device
reviewed: 2026-12-28
title: Kompiuteris viską skaito balsu? Išjunkite ekrano skaitytuvą
summary: Kompiuteris ėmė garsiai skaityti kiekvieną mygtuką, o aplink jį atsirado rėmelis? Kompiuteris nesugedo – įsijungė ekrano skaitytuvas. Jį išjungia tie patys klavišai, kurie įjungė.
minutes: 3
recipe: how-to
level: everyday
teaches: [computer-reader-off]
skills: {computer-reader-off: Išjungti netyčia įsijungusį kompiuterio ekrano skaitytuvą}
platforms: [windows, mac, chromebook]
short:
  - Kompiuteris nesugedo – netyčia įsijungė ekrano skaitytuvas. Jį išjungia tie patys klavišai, kurie įjungė.
  - „Windows“ kompiuteryje, laikydami nuspaustus Ctrl ir „Windows“ klavišus, paspauskite Enter.
  - „Mac“ kompiuteryje, laikydami nuspaustą Cmd (⌘), paspauskite F5.
  - „Chromebook“ kompiuteryje, laikydami nuspaustus Ctrl ir Alt, paspauskite Z.
  - Kai kompiuteris nekalba, šių klavišų nespauskite – taip skaitytuvas ir įsijungia.
steps:
  - title: Kaip tai atrodo
    kind: read
    text: Kompiuteris garsiai skaito viską, kas ekrane, o aplink mygtuką ar laukelį atsiranda rėmelis. Tai ekrano skaitytuvas – pagalba žmonėms, kurie ekrano nemato. Dažniausiai jis įsijungia netyčia paspaudus klavišų derinį. Tie patys klavišai jį ir išjungia.
    image:
      src: media/shared/readaloud/talking.svg
      alt: 'Nešiojamasis kompiuteris su atidarytu langu: vienas laukelis apvestas mėlynu rėmeliu. Šalia ekrano – garsiakalbio ženklas su garso bangomis.'
  - title: Išjunkite klavišais
    kind: do
    away: true
    only: [windows]
    text: Laikykite nuspaudę Ctrl (1) ir „Windows“ klavišą (2), tada paspauskite Enter (3). Kompiuteris nutils.
    image:
      src: media/shared/readaloud/windows-keys.svg
      alt: 'Klaviatūra. 1 – apatinėje eilėje kairėje apibrėžtas klavišas Ctrl. 2 – apibrėžtas „Windows“ klavišas su keturiais langeliais. 3 – dešinėje apibrėžtas platus klavišas Enter su lenkta rodykle.'
    tip: Kompiuteris vis dar kalba? Laikydami nuspaustus „Windows“ ir Ctrl klavišus, paspauskite N – atsidarys programos „Diktorius“ parametrai. Ten išjunkite viršutinį jungiklį.
  - title: Išjunkite klavišais
    kind: do
    away: true
    only: [mac]
    text: Laikykite nuspaudę Cmd (1) ir paspauskite F5 viršutinėje eilėje (2). Kompiuteris nutils. Cmd pažymėtas ženklu ⌘.
    image:
      src: media/shared/readaloud/mac-keys.svg
      alt: 'Klaviatūra. 1 – apatinėje eilėje šalia tarpo apibrėžtas klavišas su ženklu ⌘. 2 – viršutinėje eilėje apibrėžtas klavišas F5.'
    tip: Klaviatūroje yra „Touch ID“ mygtukas? Laikydami nuspaustą Cmd, tris kartus greitai paspauskite „Touch ID“. Arba atidarykite nustatymus („System Settings“) › „Accessibility“ › „VoiceOver“ ir išjunkite jungiklį.
  - title: Išjunkite klavišais
    kind: do
    away: true
    only: [chromebook]
    text: Laikykite nuspaudę Ctrl (1) ir Alt (2), tada paspauskite Z (3). Kompiuteris nutils, rėmelis dings.
    image:
      src: media/shared/readaloud/chromebook-keys.svg
      alt: 'Klaviatūra. 1 – apatinėje eilėje kairėje apibrėžtas klavišas Ctrl. 2 – šalia jo apibrėžtas klavišas Alt. 3 – eile aukščiau apibrėžtas klavišas Z.'
---
Viską balsu skaito telefonas? [Išjunkite telefono ekrano skaitytuvą](lesson:235-screen-reader-off).
