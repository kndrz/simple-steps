---
# Saugumo pamoka: telefonas klausia „Bandote prisijungti?“, o tai ne jūs – paspausti „Ne, neleisti“ ir pakeisti
#   „Google“ slaptažodį. Ne mokinio tekstas.
# Kodėl ši pamoka: kas nors, žinantis slaptažodį, bando prisijungti, ir telefone iššoka klausimas; „padėti“ pasisiūlęs
#   skambintojas prašo jį patvirtinti. Vienas paspaudimas jį sustabdo. Kaimynės: 158 (laiškas apie naują prisijungimą),
#   80 (el. pašto apsauga telefonu), 03 (saugūs slaptažodžiai), 29 (prisijungimas prie banko telefonu).
# Faktai (skaityta 2026-12-28):
# - „Google“ pagalba 7026266 (lt, „Prisijungimas naudojant „Google“ raginimus“): raginimas „Bandote prisijungti?“; jei
#   nebandėte prisijungti, „palieskite Ne, neleisti“. Raginimus gauna „Android“ telefonai, kuriuose prisijungta prie
#   paskyros, ir „iPhone“ su „Gmail“, „Google“, „YouTube“ ar kita „Google“ programėle. Kartais reikia paspausti skaičių,
#   rodomą kompiuterio ekrane. Leidžiančio mygtuko vardo pagalba nemini, todėl pamoka jo nevadina.
# - „Google“ pagalba 41078 (lt): slaptažodžio keitimo nuoroda myaccount.google.com/smartlink/password; gali reikėti
#   prisijungti; „Įveskite naują slaptažodį, tada pasirinkite Keisti slaptažodį.“
# Paveikslėliai – piešiniai be žodžių (media/shared/signprompt/).
id: 473-sign-in-prompt
status: published
unverified: "raginimas nupieštas pagal „Google“ pagalbą, ne pagal ekrano nuotrauką"
order: 742
group: safe
reviewed: 2026-12-28
title: Telefonas klausia „Bandote prisijungti?“, o tai ne jūs? Neleiskite
summary: Telefone „Google“ klausia, ar tai jūs prisijungiate prie paskyros. Jei ne jūs, kažkas bando patekti į jūsų paštą. Vienu paspaudimu tą žmogų sustabdysite.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [sign-in-prompt]
uses: [spot-scam]
skills: {sign-in-prompt: Neleisti svetimo prisijungimo prie „Google“ paskyros}
platforms: [android, iphone]
short:
  - „Bandote prisijungti?“ – „Google“ klausia, ar tai jūs prisijungiate prie paskyros.
  - Prisijungiate patys, dabar? Tada galite leisti.
  - Ne jūs? Paspauskite „Ne, neleisti“ ir pasikeiskite slaptažodį.
  - Patvirtinti prisijungimą prašo skambinantis „banko“ ar „Google“ darbuotojas? Padėkite ragelį.
steps:
  - title: Ką reiškia šis klausimas
    kind: read
    text: Kai kas nors prisijungia prie jūsų „Google“ paskyros, telefonas parodo užrašą „Bandote prisijungti?“ (1). Po juo matyti, iš kokio įrenginio, kur ir kada prisijungiama.
    image:
      src: media/shared/signprompt/prompt.svg
      alt: 'Telefonas su klausimu. 1 – apibrėžta didelė antraštė po keturių spalvų ženklu. Žemiau – kompiuterio, vietos ir laikrodžio ženklai, apačioje du mygtukai.'
  - title: Leisti ar neleisti
    kind: read
    text: Telefonas klausia, ar tai jūs bandote prisijungti. Kada leisti?
    compare:
      - text: Leisti, kad klausimas greičiau dingtų
        why: Pavojinga. Taip įleisite į savo paštą svetimą žmogų.
        good: false
      - text: Leisti tik tada, kai prisijungiate patys, dabar
        why: Tinka. Jei prisijungiate ne jūs, neleiskite.
        good: true
  - title: Ne jūs? Neleiskite
    kind: do
    away: true
    text: Matote pranešimą? Paspauskite jį (1). Tada paspauskite **Ne, neleisti** (2).
    image:
      src: media/shared/signprompt/no.svg
      alt: 'Du telefonai. 1 – užrakinto ekrano viršuje apibrėžtas pranešimas su keturių spalvų ženklu. 2 – atsidariusiame klausime apibrėžtas kairysis, baltas mygtukas.'
      marked: ["Ne, neleisti"]
    warning: Skambinantis „banko“, „Google“ ar policijos darbuotojas prašo patvirtinti prisijungimą? Tai sukčius. Padėkite ragelį.
    tip: Prašoma paspausti skaičių? Spauskite tik tada, kai prisijungiate patys – skaičius turi sutapti su rodomu jūsų kompiuteryje.
  - title: Pasikeiskite slaptažodį
    kind: do
    sensitive: true
    open: {url: https://myaccount.google.com/smartlink/password, name: Google}
    text: Kažkas gali žinoti jūsų slaptažodį. Mygtukas žemiau atidaro puslapį, kuriame jį pakeisite.
    there: Du kartus įrašykite naują slaptažodį (1) ir paspauskite **Keisti slaptažodį** (2).
    image:
      src: media/shared/signprompt/password.svg
      alt: 'Telefono naršyklėje – slaptažodžio keitimo puslapis. 1 – apibrėžti du laukeliai su taškais. 2 – apibrėžtas mėlynas mygtukas po jais.'
      marked: [Keisti slaptažodį]
    tip: Prašoma prisijungti? Pirmiausia įrašykite dabartinį slaptažodį. Naujojo niekur kitur nenaudokite.
---
Gavote laišką apie naują prisijungimą? [Patikrinkite, ar tai buvote jūs](lesson:158-sign-in-alert). Kaip sugalvoti gerą slaptažodį, rodo pamoka [„Saugūs slaptažodžiai“](lesson:03-passwords).
