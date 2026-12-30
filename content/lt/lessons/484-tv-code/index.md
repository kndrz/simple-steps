---
# Pamoka: televizoriaus programėlėje „YouTube“ prisijungti telefonu – pasirinkti prisijungimą telefonu, telefone
#   atidaryti yt.be/activate ir įvesti televizoriaus rodomą kodą; įvesti tik savo televizoriaus kodą. Ne mokinio
#   tekstas.
# Kodėl ši pamoka: išmaniajame televizoriuje rašyti el. pašto adresą pulteliu ilgai ir nepatogu, todėl žmonės
#   neprisijungia. Telefonu tai trunka kelias sekundes. Kodas prijungia prie paskyros tą įrenginį, kurio ekrane jis
#   rodomas, todėl svetimo atsiųsto kodo įvesti negalima. Šalia – 212 (telefono nuotraukos televizoriuje).
# Faktai (skaityta 2026-12-28):
# - „YouTube“ pagalba lietuviškai apie prisijungimą išmaniajame televizoriuje
#   (https://support.google.com/youtube/answer/3015415?hl=lt): „Prisijunkite naudodami telefoną.“; „Nuskaitykite QR
#   kodą arba telefone, planšetiniame ar staliniame kompiuteryje eikite adresu yt.be/activate ir tada įveskite ekrane
#   pateiktą kodą.“; kitas būdas – „Prisijunkite naudodami nuotolinio valdymo pultelį.“; nepavykus – patikrinti, ar
#   išmanusis televizorius prijungtas prie to paties „Wi-Fi“ tinklo kaip telefonas.
# - Mygtukas atidaro https://youtube.com/activate: šis adresas nukreipia į „Google“ puslapį (tikrinta 2026-12-28,
#   https://accounts.google.com/o/oauth2/device/usercode?hl=lt): skirtuke „Prisijungti – „Google“ paskyros“,
#   antraštė „Prijunkite įrenginį“, „Įveskite įrenginyje pateiktą kodą“, mygtukas „Tęsti“. yt.be – Belgijos srities
#   adresas, todėl pamoka jo neatidaro.
# - Paskyros pasirinkimo ir patvirtinimo žodžiai telefone pagalboje neaprašyti, todėl necituojami.
# Paveikslėliai: nauji bežodžiai media/shared/tvcode/code.svg, menu.svg, phone.svg, account.svg (adresas ekrane – pilka
#   juosta be raidžių).
id: 484-tv-code
status: published
unverified: "niekas nematė lietuviškos „YouTube“ programėlės televizoriaus ekrane; mygtuko žodžiai – iš „YouTube“ pagalbos"
order: 753
group: device
reviewed: 2026-12-28
title: Norite prisijungti prie „YouTube“ televizoriuje? Įrašykite kodą telefone
summary: Rašyti el. pašto adresą televizoriaus pulteliu ilgai ir nepatogu. Televizoriuje pasirinkite prisijungimą telefonu – ekrane atsiras adresas ir kodas. Telefone atidarykite tą adresą, įrašykite kodą ir pasirinkite savo paskyrą.
minutes: 3
recipe: how-to
level: everyday
teaches: [tv-sign-in]
skills: {tv-sign-in: Prisijungti prie „YouTube“ televizoriuje telefonu}
short:
  - Televizoriaus programėlėje „YouTube“ pasirinkite **Prisijunkite naudodami telefoną**.
  - Paspauskite **Atidaryti youtube.com** ir įrašykite kodą iš televizoriaus ekrano.
  - Pasirinkite savo „Google“ paskyrą – televizorius prisijungs pats.
  - Įrašykite tik savo televizoriaus kodą. Kodo, kurį kas nors atsiuntė, nerašykite.
open: {url: https://youtube.com/activate, name: Google}
steps:
  - title: Kaip tai veikia?
    kind: read
    text: |
      Rašyti el. pašto adresą televizoriaus pulteliu ilgai ir nepatogu. Paprasčiau prisijungti telefonu: televizorius parodo kodą (1), o jūs jį įrašote telefone.
    image:
      src: media/shared/tvcode/code.svg
      alt: 'Televizorius. Ekrane – adresas, eilutė iš kelių langelių ir kvadratinis QR kodas. 1 – apibrėžta langelių eilutė.'
  - title: Ką darote?
    kind: read
    text: |
      Televizoriuje atidarėte programėlę „YouTube“ ir norite prisijungti prie savo paskyros. Kaip greičiau?
    compare:
      - text: Pulteliu raidė po raidės rašau el. pašto adresą
        why: Galima, bet ilgai. Telefonu – greičiau.
        good: false
      - text: Prisijungiu telefonu
        why: Tinka. Užtenka įrašyti trumpą kodą.
        good: true
  - title: Pasirinkite prisijungimą telefonu
    kind: do
    away: none
    text: Televizoriaus programėlėje „YouTube“ pulteliu pasirinkite **Prisijunkite naudodami telefoną** (1). Ekrane atsiras adresas ir kodas.
    image:
      src: media/shared/tvcode/menu.svg
      alt: 'Televizorius, šalia – pultelis. Ekrane – du dideli mygtukai vienas virš kito. 1 – apibrėžtas viršutinis.'
      marked: [Prisijunkite naudodami telefoną]
    warning: Įrašykite tik kodą iš savo televizoriaus. Kodo, kurį kas nors atsiuntė, nerašykite – taip prie jūsų paskyros prisijungtų svetimas įrenginys.
  - title: Įrašykite kodą
    kind: do
    open: {url: https://youtube.com/activate, name: Google}
    text: Paspauskite **Atidaryti youtube.com** – naujame skirtuke atsidarys „Google“ puslapis kodui įrašyti.
    there: Ten įrašykite kodą iš televizoriaus ekrano (1) ir paspauskite **Tęsti** (2).
    image:
      src: media/shared/tvcode/phone.svg
      alt: 'Telefono naršyklėje – puslapis su kodo laukeliu ir mėlynu mygtuku. 1 – apibrėžtas kodo laukelis. 2 – apibrėžtas mėlynas mygtukas.'
      marked: [Tęsti]
    tip: Telefonu galite ir nuskaityti QR kodą iš televizoriaus ekrano – tada puslapis atsidarys pats.
  - title: Pasirinkite paskyrą
    kind: do
    text: Pasirinkite savo „Google“ paskyrą (1) ir patvirtinkite. Po kelių sekundžių televizorius prisijungs.
    image:
      src: media/shared/tvcode/account.svg
      alt: 'Telefono ekrane – paskyrų sąrašas, prie kiekvienos paskyros – apskrita nuotrauka. 1 – apibrėžta pirmoji paskyra.'
---
Nepavyksta? Patikrinkite, ar televizorius ir telefonas prijungti prie to paties „Wi-Fi“ tinklo.

Norite televizoriuje parodyti telefono nuotraukas? Padės pamoka [„Telefono nuotraukos televizoriuje“](lesson:212-photos-on-tv).
