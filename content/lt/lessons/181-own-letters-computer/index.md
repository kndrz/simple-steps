---
# Kompiuterio pamoka: raidės su ženklais (ą, č, ę, ė, į, š, ų, ū, ž) kompiuterio klaviatūroje. Ne mokinio tekstas.
# Kodėl ši pamoka: 69 pamoka – tik telefonams. Angliškai nustatytas kompiuteris ą ir š nerašo, o netyčia perjungta
# klaviatūra vietoj 1 rašo ą. Klaviatūrą perjungia du klavišai, prisijungti nereikia. 127 pamoka (@) – greta.
# Faktai (skaityta 2026-12-26):
# - „Windows“ išdėstymas „Lithuanian“ (KBDLT1): klavišai 1–8 rašo ą, č, ę, ė, į, š, ų, ū, klavišas = – ž; skaičiai
#   1–8 – su dešiniuoju Alt (https://kbdlayout.info/00010427/). Tai numatytasis lietuvių kalbos išdėstymas; jo .klc
#   failas (https://kbdlayout.info/00010427/download/klc) rodo: be klavišų – ą…ū, su Ctrl+Alt (dešiniuoju Alt) – 1–8.
#   „Chromebook“ (xkeyboard-config „lt“) – tas pats
#   (https://ftp.riken.jp/NetBSD/NetBSD-current/xsrc/external/mit/xkeyboard-config/dist/symbols/lt).
# - „Mac“ lietuviškas įvesties šaltinis raides irgi laiko viršutinėje eilėje, o skaičius iki „macOS 26“ – už
#   „mirusio“ klavišo (https://gist.github.com/rimas-kudelis/c5d2ee25f0d9a5c6d3467d9e4ac5c247); ž vietos nematėme.
# - Perjungimas: „Windows“ – „Windows“ klavišas ir tarpas; klaviatūra pridedama „Parametrai“ › „Laikas ir kalba“ ›
#   „Kalba ir regionas“ › „Kalbos parinktys“ › „Įtraukti klaviatūrą“ (https://support.microsoft.com/lt-LT/Windows/Hardware/Input-Devices/manage-the-language-and-keyboard-input-layout-settings-in-windows).
#   „Chromebook“ – Ctrl ir tarpas grįžta į ankstesnę klaviatūrą, Ctrl, Shift ir tarpas – į kitą; pridedama
#   „Nustatymai“ › „Įrenginys“ › „Klaviatūra ir įvestys“ › „Įvesties nustatymai“ › „Pridėti įvesties metodus“
#   (https://support.google.com/chromebook/answer/1059492?hl=lt; angliškame puslapyje dar senas kelias „Keyboard“ ›
#   „Change input settings“). „Windows“ pagalbos puslapis rašo „Laikas & kalbą“ ir „Kalba & regioną“ – tai vertimo
#   klaida (ekrano užrašas būna vardininku), todėl pamokoje – „Laikas ir kalba“, „Kalba ir regionas“.
#   „Mac“ – Control ir tarpas (https://support.apple.com/guide/mac-help/mchlp1406). „Mac“ sąsaja lietuviškai neverčiama,
#   todėl jo meniu žodžiai – angliški, paryškinti skliaustuose, kaip 105, 107 ir 111 pamokose (docs/style/lt.md).
# Paveikslėliai – piešiniai be žodžių (media/shared/keyboard/own-letters*.svg); raidės nupieštos brūkšniais.
id: 181-own-letters-computer
status: published
order: 452
group: device
reviewed: 2026-12-26
unverified: "„Windows“ ir „Chromebook“ meniu žodžiai – iš lietuviškų pagalbos puslapių, „Mac“ – iš angliškų; „Mac“ lietuviškos klaviatūros ž vietos ir visų trijų ekranų tikrame kompiuteryje niekas nematė"
title: Rašykite raidėmis ą, č, š kompiuteryje
summary: Kompiuteris nerašo ą ir š, o vietoj 1 kartais rašo ą? Kalta klaviatūros kalba. Perjunkite ją dviem klavišais.
minutes: 3
recipe: how-to
level: everyday
teaches: [own-letters-computer]
skills: {own-letters-computer: Rašyti lietuviškomis raidėmis kompiuteryje}
uses: [type-text]
platforms: [windows, mac, chromebook]
short:
  - Lietuvių klaviatūroje ą, č, ę, ė, į, š, ų, ū yra ant klavišų 1–8, ž – ant klavišo =.
  - Didžiąją raidę parašysite laikydami nuspaustą Shift.
  - Kitą klaviatūrą įjungsite laikydami nuspaustą „Windows“ klavišą ir paspaudę tarpą („Mac“ – Control ir tarpas, „Chromebook“ – Ctrl ir tarpas).
  - Vietoj skaičių rašomos raidės? Perjunkite klaviatūrą atgal tais pačiais klavišais.
  - Lietuvių klaviatūros sąraše nėra? Pridėkite ją nustatymuose.
country:
  short 1: where this country's own layout puts its letters
  step 1 tip: every letter of this language and the key that types it
  step 5 tip: which keys type the digits on this country's own layout
steps:
  - title: Kur yra ą, č, š
    kind: read
    text: |
      Raidės su ženklais turi savo klavišus (1) (2), dažnai jos ant jų ir užrašytos. Bet rašomos tik tada, kai įjungta lietuvių klaviatūra.
    image:
      src: media/shared/keyboard/own-letters.svg
      alt: 'Klaviatūra. 1 – viršutinėje eilėje apibrėžti aštuoni klavišai, ant jų skaičiai 1–8 ir raidės Ą, Č, Ę, Ė, Į, Š, Ų, Ū. 2 – apibrėžtas klavišas su = ir Ž.'
    tip: Lietuvių klaviatūroje klavišai 1–8 rašo ą, č, ę, ė, į, š, ų, ū, o klavišas = rašo ž.
  - title: Įjunkite lietuvių klaviatūrą
    kind: do
    only: [windows]
    away: none
    field: Parašykite čia
    text: Laikykite nuspaudę „Windows“ klavišą (1) ir spauskite tarpą (2), kol rasite lietuvių klaviatūrą. Parašykite ą – ji ant klavišo 1.
    image:
      src: media/shared/keyboard/own-letters-windows.svg
      alt: 'Klaviatūra. 1 – apatinėje eilėje apibrėžtas klavišas su „Windows“ ženklu. 2 – apibrėžtas tarpo klavišas.'
    tip: 'Klaviatūrų sąrašas matomas, kol laikote nuspaudę „Windows“ klavišą. Lietuvių klaviatūros jame nėra? Nustatymuose atidarykite skiltį **Laikas ir kalba** › **Kalba ir regionas**. Prie kalbos paspauskite tris taškus › **Kalbos parinktys** › **Įtraukti klaviatūrą** › **Lietuvių**.'
  - title: Įjunkite lietuvių klaviatūrą
    kind: do
    only: [mac]
    away: none
    field: Parašykite čia
    text: Laikykite nuspaudę Control (1) ir paspauskite tarpą (2) – įsijungs kita klaviatūra. Parašykite ą – ji ant klavišo 1.
    image:
      src: media/shared/keyboard/own-letters-mac.svg
      alt: 'Klaviatūra. 1 – apatinėje eilėje, antras iš kairės, apibrėžtas klavišas su stogeliu. 2 – apibrėžtas tarpo klavišas.'
    tip: 'Kuri klaviatūra įjungta, rodo ženklas viršuje dešinėje. Lietuvių klaviatūros nėra? Nustatymuose (**System Settings**) atidarykite klaviatūros skiltį (**Keyboard**). Prie įvesties šaltinių (**Input Sources**) paspauskite Redaguoti (**Edit**), tada pliusą ir pasirinkite lietuvių kalbą (**Lithuanian**).'
  - title: Įjunkite lietuvių klaviatūrą
    kind: do
    only: [chromebook]
    away: none
    field: Parašykite čia
    text: Laikykite nuspaudę Ctrl (1) ir paspauskite tarpą (2) – įsijungs kita klaviatūra. Parašykite ą – ji ant klavišo 1.
    image:
      src: media/shared/keyboard/own-letters-chromebook.svg
      alt: 'Klaviatūra. 1 – apatinėje eilėje, pačioje kairėje, apibrėžtas klavišas. 2 – apibrėžtas tarpo klavišas.'
    tip: 'Klaviatūrų daugiau nei dvi? Laikydami nuspaustus Ctrl ir Shift, spauskite tarpą, kol įsijungs lietuvių klaviatūra. Lietuvių klaviatūros nėra? Nustatymuose atidarykite skiltį **Įrenginys** › **Klaviatūra ir įvestys** › **Įvesties nustatymai** › **Pridėti įvesties metodus**.'
  - title: Parašykite savo žodį
    kind: do
    away: none
    field: Parašykite čia
    text: Parašykite savo gatvės pavadinimą, pavyzdžiui, „Šiaulių gatvė“. Didžiajai raidei reikia Shift (1) ir raidės (2).
    image:
      src: media/shared/keyboard/own-letters-shift.svg
      alt: 'Klaviatūra. 1 – kairėje apibrėžtas klavišas su rodykle aukštyn. 2 – viršutinėje eilėje apibrėžtas klavišas su 6 ir Š.'
    tip: Laikykite nuspaudę Shift ir paspauskite raidės klavišą. Vietoj skaičių rašomos raidės? Perjunkite klaviatūrą atgal tais pačiais klavišais. „Windows“ ir „Chromebook“ kompiuteriuose skaičių parašysite ir laikydami nuspaustą dešinįjį Alt.
---
Rašote telefonu? [Tos pačios raidės telefone](lesson:69-own-letters). Ženklo @ ieškote? [Parašykite @ kompiuteryje](lesson:127-type-at-sign).
