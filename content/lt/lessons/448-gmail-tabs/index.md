---
# Pamoka: laukiamo laiško nėra tarp pagrindinių – „Gmail“ jį įdėjo į skiltį „Reklamos“ ar „Socialiniai tinklai“.
#   Ne mokinio tekstas.
# Kodėl ši pamoka: bilietas, užsakymo patvirtinimas ar sąskaita iš parduotuvės „neatėjo“, nors guli kitoje skiltyje.
#   Daug kas tų skilčių niekada neatidaro. Šalia – 147 (šlamštas), 114 (rasti seną laišką), 441 (nepristatytas laiškas).
# Faktai (skaityta 2026-12-28):
# - „Gmail“ žinynas lietuviškai „El. laiškų tvarkymas pagal kategorijas“ (https://support.google.com/mail/answer/3094499?hl=lt),
#   kompiuteris: kategorijos „Pagrindiniai“, „Socialiniai tinklai“, „Reklamos“, „Naujiniai“, „Forumai“; „Nuvilkite el.
#   laišką į tinkamos kategorijos skirtuką“, apačioje kairėje pasirodo patvirtinimas, atšaukti – „Anuliuoti“.
# - Tas pats žinynas, „Android“: atidarius laišką – „Palieskite „Daugiau““, „Perkelti į“, „Pasirinkite kategoriją“.
# - Kad programėlės meniu rodo kategorijas („Reklamos“ ir kt.), žinyne neparašyta; „iPhone“ teksto nematėme – laikoma,
#   kad taip pat kaip „Android“, todėl unverified.
# Paveikslėliai: nauji bežodžiai piešiniai media/shared/gmailtabs/. Šalies faktų nėra.
id: 448-gmail-tabs
status: published
unverified: "Programėlės „Gmail“ meniu eilutės „Reklamos“ ir „iPhone“ žodžių „Daugiau“ bei „Perkelti į“ lietuviškai tikrame ekrane niekas nematė"
order: 717
group: internet
reviewed: 2026-12-28
title: Laukiamo laiško nėra? Pažiūrėkite „Gmail“ skiltyje „Reklamos“
summary: Parduotuvių ir socialinių tinklų laiškus „Gmail“ sudeda į atskiras skiltis – „Reklamos“ ir „Socialiniai tinklai“. Bilieto ar sąskaitos nėra tarp pagrindinių laiškų? Gal jie ten.
minutes: 3
recipe: how-to
level: everyday
teaches: [gmail-tabs]
skills: {gmail-tabs: Rasti laišką „Gmail“ skiltyse „Reklamos“ ir „Socialiniai tinklai“}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - „Gmail“ dalį laiškų pats sudeda į skiltis „Reklamos“ ir „Socialiniai tinklai“.
  - Kompiuteryje šios skiltys – skirtukai virš laiškų sąrašo.
  - Telefone viršuje kairėje paspauskite meniu ženklą, tada **Reklamos**.
  - Radote svarbų laišką? Perkelkite jį į skiltį **Pagrindiniai**.
steps:
  - title: Kur dingsta laiškai?
    kind: read
    text: |
      Laiškus „Gmail“ rūšiuoja pats. Parduotuvių laiškai keliauja į skiltį „Reklamos“, socialinių tinklų – į skiltį „Socialiniai tinklai“. Atidarę paštą, matote tik skiltį „Pagrindiniai“ (1).
    image:
      src: media/shared/gmailtabs/tabs.svg
      alt: 'Pašto langas kompiuteryje. Virš laiškų sąrašo trys skirtukai. 1 – apibrėžtas pirmasis, pažymėtas skirtukas.'
  - title: Ką darote?
    kind: read
    text: |
      Pirkote bilietą internetu. Svetainėje parašyta, kad bilietas išsiųstas el. paštu, bet tarp laiškų jo nėra. Ką darote?
    compare:
      - text: Perku bilietą dar kartą
        why: Ne. Bilietas tikriausiai jau atėjo – tik ne ten, kur žiūrite.
        good: false
      - text: Pažiūriu skiltyje „Reklamos“
        why: Tinka. Parduotuvių laiškai dažnai keliauja ten.
        good: true
  - title: Atidarykite skiltį „Reklamos“
    kind: do
    only: [android, iphone]
    away: true
    text: Atidarykite programėlę „Gmail“. Viršuje kairėje paspauskite meniu ženklą – tris brūkšnius (1), tada **Reklamos** (2).
    image:
      src: media/shared/gmailtabs/menu-phone.svg
      alt: 'Du telefonai. 1 – viršuje kairėje apibrėžtas trijų brūkšnių ženklas. 2 – atsidariusiame sąraše apibrėžta eilutė su etiketės ženklu.'
      marked: [Reklamos]
    tip: Laiško nėra ir ten? Pažiūrėkite skiltyje **Socialiniai tinklai** ir aplanke **Šlamštas**.
  - title: Atidarykite skiltį „Reklamos“
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: Naršyklėje atidarykite „Gmail“. Virš laiškų sąrašo spustelėkite skirtuką **Reklamos** (1).
    image:
      src: media/shared/gmailtabs/tabs-computer.svg
      alt: 'Pašto langas. 1 – virš laiškų sąrašo apibrėžtas skirtukas su etiketės ženklu.'
      marked: [Reklamos]
    tip: Laiško nėra ir ten? Pažiūrėkite skirtuke **Socialiniai tinklai** ir aplanke **Šlamštas**.
  - title: Perkelkite laišką į skiltį „Pagrindiniai“
    kind: do
    only: [android, iphone]
    away: true
    text: Atidarykite laišką. Viršuje dešinėje paspauskite **Daugiau** (1) – tris taškus, tada **Perkelti į** (2) ir pasirinkite **Pagrindiniai**.
    image:
      src: media/shared/gmailtabs/move-phone.svg
      alt: 'Du telefonai su atidarytu laišku. 1 – viršuje dešinėje apibrėžti trys taškai. 2 – atsidariusiame meniu apibrėžta eilutė.'
      marked: [Daugiau, Perkelti į]
      unmarked: {Pagrindiniai: later}
  - title: Perkelkite laišką į skiltį „Pagrindiniai“
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: Užveskite pelės žymeklį ant laiško, nuspauskite pelės mygtuką ir, jo neatleisdami, nuvilkite laišką ant skirtuko **Pagrindiniai** (1). Suklydote? Apačioje kairėje spustelėkite **Anuliuoti** (2).
    image:
      src: media/shared/gmailtabs/move-computer.svg
      alt: 'Pašto langas. Laiškas tempiamas aukštyn. 1 – apibrėžtas pirmasis skirtukas. 2 – apačioje kairėje apibrėžtas tamsus pranešimas.'
      marked: [Pagrindiniai, Anuliuoti]
---
Laiško nėra ir skiltyse? Gal jis pateko į šlamštą – padės pamoka [„Laiškas neatėjo? Pažiūrėkite šlamšte“](lesson:147-email-spam).
