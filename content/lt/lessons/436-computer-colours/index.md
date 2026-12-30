---
# Kompiuterio pamoka: ekranas staiga juodas su ryškiomis raidėmis, pilkas arba kaip negatyvas – išjungti kontrastingą
#   temą ir spalvų filtrus („Windows“), invertavimą ir spalvų filtrus („Mac“), spalvų inversiją ir spalvų taisymą
#   („Chromebook“). Ne mokinio tekstas.
# Kodėl ši pamoka: kontrastinga tema įsijungia nuo klavišų derinio, kurį lengva paspausti netyčia, ir atrodo, kad
#   kompiuteris sugedo. Telefono dvynė – 395 pamoka.
# Faktai (skaityta 2026-12-28):
# - „Microsoft“ pagalba apie kontrastingas temas (lietuviškai,
#   https://support.microsoft.com/lt-lt/accessibility/windows/change-color-contrast-in-windows): „Parametrai“ ›
#   „Pritaikymas neįgaliesiems“ › „Kontrastingos temos“; sąrašas „Kontrasto temos“ › „Nėra“ › „Taikyti“; temą greitai
#   įjungia ir išjungia kairysis Alt + kairysis Shift + Print Screen.
# - „Microsoft“ pagalba apie spalvų filtrus (lietuviškai,
#   https://support.microsoft.com/lt-lt/accessibility/windows/use-color-filters-in-windows): „Parametrai“ ›
#   „Pritaikymas neįgaliesiems“ › „Spalvų filtrai“, jungiklis „Spalvų filtrai“. Sparčiųjų klavišų sąrašas
#   (https://support.microsoft.com/lt-lt/windows/spartieji-klavi%C5%A1ai-sistemoje-windows-dcc61a57-8ff0-cffe-9796-cb9706c75eec):
#   „Windows klavišas + Ctrl + C: Jei įjungta parametruose, įgalinkite arba išjunkite spalvų filtrus.“
# - „Apple“ „Mac“ naudotojo vadovas unac089 (angliškai, macOS lietuviškai neišverstas): „System Settings“ ›
#   „Accessibility“ › „Display“ – „Invert colors“, „Color filters“, „Increase contrast“.
# - „Chromebook“ pagalba 177893 (lietuviškai): „Nustatymai“ › „Pritaikomumas“ › „Ekranas ir didinimas“ – „Spalvų
#   inversija“, „Spalvų taisymas“.
# Paveikslėliai – piešiniai be žodžių (media/shared/pccolours/).
id: 436-computer-colours
status: published
unverified: "„Mac“ ir „Chromebook“ nustatymų ekranai nupiešti pagal pagalbą; eilučių tvarka tikrame ekrane gali skirtis"
order: 705
group: device
reviewed: 2026-12-28
title: Kompiuterio ekranas juodas, pilkas ar kaip negatyvas? Grąžinkite spalvas
summary: Ekranas staiga tapo juodas su ryškiomis raidėmis, pilkas ar kaip negatyvas? Kompiuteris nesugedo – įsijungė spalvų nustatymas. Rasite jį ir išjungsite.
minutes: 3
recipe: how-to
level: everyday
teaches: [computer-colours]
uses: [mouse-touchpad]
skills: {computer-colours: Grąžinti įprastas kompiuterio ekrano spalvas}
platforms: [windows, mac, chromebook]
short:
  - Kompiuteris nesugedo – įsijungė spalvų nustatymas. Jį galima išjungti.
  - „Windows“ kompiuterio ekranas juodas su ryškiomis raidėmis? Laikydami nuspaustus kairįjį Alt ir kairįjį Shift, paspauskite Print Screen.
  - „Windows“ kompiuterio ekranas pilkas ar kaip negatyvas? Atidarykite nustatymus „Parametrai“ › „Pritaikymas neįgaliesiems“ › „Spalvų filtrai“ ir išjunkite jungiklį.
  - „Mac“ kompiuteryje atidarykite nustatymus „System Settings“ › „Accessibility“ › „Display“. Išjunkite jungiklius „Invert colors“ ir „Color filters“.
  - „Chromebook“ kompiuterio nustatymuose atidarykite skiltį „Pritaikomumas“ › „Ekranas ir didinimas“. Išjunkite spalvų inversiją ir spalvų taisymą.
steps:
  - title: Kaip tai atrodo
    kind: read
    text: Ekranas gali staiga tapti juodas su geltonomis ir baltomis raidėmis, pilkas arba kaip negatyvas – balta virsta juoda. Tai nustatymai tiems, kam taip lengviau matyti. Jei jums jų nereikia, išjunkite.
    image:
      src: media/shared/pccolours/seen.svg
      alt: 'Du nešiojamieji kompiuteriai. Kairėje – juodas ekranas: langas apvestas baltai, eilutės geltonos, baltos ir žydros. Dešinėje – įprastas darbalaukis, tik pilkais atspalviais.'
  - title: Juodas fonas su ryškiomis raidėmis
    kind: do
    away: true
    only: [windows]
    text: Tai kontrastinga tema. Laikydami nuspaustus kairįjį Alt (1) ir kairįjį Shift (2), paspauskite Print Screen (3). Shift dažnai pažymėtas rodykle aukštyn, o Print Screen – užrašu PrtSc.
    image:
      src: media/shared/pccolours/windows-keys.svg
      alt: 'Klaviatūra. 1 – apatinėje eilėje, kairėje nuo tarpo, apibrėžtas Alt. 2 – kairiajame krašte eile aukščiau apibrėžtas klavišas su rodykle aukštyn. 3 – viršutinėje eilėje dešinėje apibrėžtas PrtSc.'
    tip: Klavišai nepadėjo? Atidarykite nustatymus „Parametrai“ › „Pritaikymas neįgaliesiems“ › „Kontrastingos temos“. Sąraše „Kontrasto temos“ pasirinkite „Nėra“ ir spustelėkite „Taikyti“.
  - title: Pilkas ekranas ar negatyvas
    kind: do
    away: true
    only: [windows]
    text: Tai spalvų filtras. Atidarykite nustatymus „Parametrai“ ir kairėje spustelėkite **Pritaikymas neįgaliesiems** (1), tada „Spalvų filtrai“. Išjunkite jungiklį **Spalvų filtrai** (2).
    image:
      src: media/shared/pccolours/windows-filters.svg
      alt: 'Parametrų langas. 1 – kairiajame sąraše apibrėžta eilutė su žmogaus ženklu. 2 – dešinėje viršuje apibrėžta eilutė su įjungtu jungikliu, po ja – pasirinkimų sąrašas su apskritimais.'
      marked: [Pritaikymas neįgaliesiems, Spalvų filtrai]
    tip: Spalvos pasikeitė, kai kartu paspaudėte „Windows“ klavišą, Ctrl ir C? Laikydami nuspaustus „Windows“ klavišą ir Ctrl, dar kartą paspauskite C – filtras išsijungs.
  - title: Negatyvas ar pilkos spalvos
    kind: do
    away: true
    only: [mac]
    text: Atidarykite nustatymus („System Settings“) ir kairėje spustelėkite **Accessibility** (1), tada „Display“. Išjunkite jungiklius **Invert colors** ir **Color filters** (2).
    image:
      src: media/shared/pccolours/mac.svg
      alt: 'Nustatymų langas. 1 – kairiajame sąraše apibrėžta pažymėta mėlyna eilutė. 2 – dešinėje apibrėžtos dvi eilutės su įjungtais jungikliais.'
      marked: [Accessibility, Invert colors, Color filters]
    tip: Raidės ir rėmeliai tapo labai ryškūs? Ten pat išjunkite jungiklį „Increase contrast“.
  - title: Negatyvas ar pilkos spalvos
    kind: do
    away: true
    only: [chromebook]
    text: Apačioje dešinėje spustelėkite laiką, tada nustatymų ženklą. Kairėje spustelėkite **Pritaikomumas** (1), tada „Ekranas ir didinimas“. Išjunkite jungiklius **Spalvų inversija** ir **Spalvų taisymas** (2).
    image:
      src: media/shared/pccolours/chromebook.svg
      alt: 'Nustatymų langas. 1 – kairiajame sąraše apibrėžta pažymėta eilutė su žmogaus ženklu. 2 – dešinėje apibrėžtos dvi viršutinės eilutės su įjungtais jungikliais.'
      marked: [Pritaikomumas, Spalvų inversija, Spalvų taisymas]
---
Tas pats nutiko telefone? [Štai kaip grąžinti spalvas](lesson:395-screen-colours).
