---
# Pamoka: telefono klaviatūroje parašyti skaičių ar ženklą – klavišas ?123 („iPhone“ – 123), daugiau ženklų – klavišas
#   virš ABC, raidės grįžta klavišu ABC. Ne mokinio tekstas.
# Kodėl ši pamoka: rašant žinutę, adresą ar laiką reikia skaičių, klaustuko ar @, o klaviatūroje matyti tik raidės.
#   Pradedantieji nežino, kad ženklai – po vienu klavišu. Šalia – 69 (lietuviškos raidės telefone), 127 (@ kompiuteryje).
# Faktai (skaityta 2026-12-28):
# - „Zebra“ „Gboard“ aprašas „Entering Numbers, Symbols, and Special Characters“
#   (https://docs.zebra.com/us/en/mobile-computers/handheld/tc1-series/tc101-prg/c-tc101-settings/t-using-android-and-gboard-keyboards/t-entering-numbers-symbols-special-characters.html):
#   „Touch ?123 to switch to the numbers and symbols keyboard“; „Touch the =\< key … to view additional symbols“.
# - „Apple“ „Type with the onscreen keyboard on iPhone“ (https://support.apple.com/en-cn/guide/iphone/iph3c50f96e/ios):
#   skaičius ir ženklus įjungia skaičių klavišas, daugiau ženklų – ženklų klavišas (klaviatūroje – 123 ir #+=).
# - „Samsung“ „How do I use the keyboard on my phone?“ (https://www.samsung.com/uk/support/mobile-devices/how-do-i-use-the-keyboard-on-my-phone,
#   atnaujinta 2021-09-07): ženklų klaviatūra, „Tap 1/2 to select more symbols“, „Tap ABC to return“. Ženklų klavišo
#   užrašas puslapyje nenurodytas („Samsung“ klaviatūroje dažniausiai – !#1).
# Paveikslėliai: nauji bežodžiai media/shared/phonekb/letters.svg, numbers.svg, more.svg (klavišų užrašai – kaip
#   klaviatūroje).
id: 485-phone-symbols
status: published
unverified: "„Samsung“ klaviatūros ženklų klavišo užrašo „!#1“ niekas nematė – „Samsung“ pagalba jo nenurodo"
order: 754
group: device
reviewed: 2026-12-28
title: Telefono klaviatūroje nerandate skaičių ar ženklų? Paspauskite ?123
summary: Telefono klaviatūroje matyti tik raidės? Skaičiai ir ženklai slepiasi po vienu klavišu apačioje kairėje. Paspauskite ?123, o raides grąžinsite klavišu ABC.
minutes: 2
recipe: how-to
level: everyday
teaches: [phone-symbols]
skills: {phone-symbols: Parašyti skaičių ar ženklą telefone}
uses: [type-text]
platforms: [android, iphone]
short:
  - Skaičiai ir ženklai slepiasi po klavišu apačioje kairėje – **?123**.
  - „iPhone“ telefone ant jo parašyta „123“, „Samsung“ telefone – „!#1“.
  - Reikia daugiau ženklų? Paspauskite klavišą kairėje, virš ABC.
  - Raides grąžinsite paspaudę klavišą ABC.
steps:
  - title: Kur skaičiai?
    kind: read
    text: |
      Klaviatūroje matyti tik raidės (1). Skaičiai, klaustukas, @ ir kiti ženklai slepiasi po vienu klavišu apačioje kairėje (2).
    image:
      src: media/shared/phonekb/letters.svg
      alt: 'Telefonas su atidaryta klaviatūra. 1 – apibrėžtos trys raidžių eilės. 2 – apačioje kairėje apibrėžtas klavišas ?123.'
  - title: Ką darote?
    kind: read
    text: |
      Rašote žinutę ir norite parašyti laiką 18:30. Ką darote?
    compare:
      - text: Rašau žodžiais – aštuoniolika trisdešimt
        why: Galima, bet ilgai. Skaičiai – po vienu klavišu.
        good: false
      - text: Spaudžiu ?123 ir renkuosi skaičius
        why: Tinka. Ten yra ir dvitaškis.
        good: true
  - title: Paspauskite ?123
    kind: do
    away: none
    field: Parašykite čia
    text: Paspauskite laukelį žemiau – atsiras klaviatūra. Paspauskite **?123** (1) ir parašykite 18:30 (2).
    image:
      src: media/shared/phonekb/numbers.svg
      alt: 'Du telefonai, tarp jų rodyklė. Kairėje 1 – raidžių klaviatūroje apibrėžtas klavišas ?123. Dešinėje 2 – skaičių klaviatūroje apibrėžta viršutinė eilė su skaičiais.'
      marked: ['?123']
    tip: „iPhone“ telefone šis klavišas – „123“, „Samsung“ telefone – „!#1“.
  - title: Daugiau ženklų ir vėl raidės
    kind: do
    away: none
    field: Parašykite čia
    text: Nematote ženklo, pavyzdžiui, %? Paspauskite klavišą virš ABC (1). Raidės grįš paspaudus **ABC** (2).
    image:
      src: media/shared/phonekb/more.svg
      alt: 'Skaičių klaviatūra iš arti. 1 – kairėje apibrėžtas klavišas virš ABC. 2 – apačioje kairėje apibrėžtas klavišas ABC.'
      marked: [ABC]
---
Rašote lietuviškai? Raides ą, č, š rašyti moko pamoka [„Rašykite raidėmis ą, č, š telefone“](lesson:69-own-letters).

Rašote kompiuteriu? Padės pamoka [„Parašykite @ kompiuteryje“](lesson:127-type-at-sign).
