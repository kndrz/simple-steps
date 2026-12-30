---
# Pirmųjų žingsnių pamoka: iš naujo paleisti užstrigusį telefoną. Ne mokinio tekstas.
# Faktai patikrinti 2026-12-25:
# - „Samsung“ („Kaip iš naujo paleisti užstrigusį „Samsung“ telefoną?“,
#   https://www.samsung.com/lt/support/mobile-devices/how-to-reboot-a-frozen-galaxy-device/): „vienu metu
#   paspausdami ir palaikydami garsumo mažinimo ir šoninį mygtukus“.
# - „Pixel“ (https://support.google.com/pixelphone/answer/7374159): „Pixel 6“ ir naujesni – palaikyti maitinimo
#   ir garsumo didinimo mygtukus, ekrane paliesti „Restart“; senesni – palaikyti maitinimo mygtuką. Užstrigęs –
#   laikyti maitinimo mygtuką iki 60 sekundžių. Lietuviškas meniu žodis „Paleisti iš naujo“ – „Android“ maitinimo
#   meniu vertimas, „Samsung“ puslapio pavadinime tas pats žodis.
# - „iPhone“ (https://support.apple.com/118259): su „Face ID“ – laikyti bet kurį garsumo ir šoninį mygtuką, kol
#   atsiras išjungimo slankiklis, jį perbraukti, palaukti 30 sekundžių, tada laikyti šoninį mygtuką, kol atsiras
#   „Apple“ logotipas. Su pradžios mygtuku – tik šoninis mygtukas.
# - „iPad“ (https://support.apple.com/101603, skaityta 2026-12-25): tie patys žingsniai, tik vietoj šoninio – viršutinis
#   mygtukas (su pradžios mygtuku – vien viršutinis). Dauguma „iPad“ žibintuvėlio neturi, „iPad Pro“ turi
#   (https://support.apple.com/105001; 47 pamoka). Užstrigusi „iPad“ su pradžios mygtuku: laikyti viršutinį ir pradžios
#   mygtukus kartu, kol atsiras „Apple“ logotipas (https://support.apple.com/101603).
# - Po paleidimo telefonas prašo kodo, o ne veido ar piršto: todėl primename kodą.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/restart/*.svg).
id: 56-restart-phone
status: published
order: 129
group: device
reviewed: 2026-12-25
title: Telefonas užstrigo? Paleiskite jį iš naujo
summary: Programėlė sustingo, telefonas lėtas ar keistai elgiasi? Paleistas iš naujo jis dažniausiai atsigauna. Nieko neištrinama.
minutes: 3
recipe: how-to
level: everyday
teaches: [restart-phone]
skills: {restart-phone: Paleisti telefoną iš naujo}
platforms: [android, iphone]
short:
  - Paleidimas iš naujo išsprendžia daugybę bėdų. Nuotraukos, žinutės ir programėlės lieka.
  - „Android“ telefone palaikykite nuspaudę šoninį mygtuką (dažnai kartu su garsumo mygtuku) ir paspauskite **Paleisti iš naujo**.
  - „iPhone“ telefone palaikykite nuspaudę šoninį ir garsumo mygtukus. Atsiradus slankikliui, mygtukus iškart atleiskite, o slankiklį perbraukite. Po pusės minutės vėl palaikykite nuspaudę šoninį mygtuką.
  - Po paleidimo telefonas prašo atrakinimo kodo, o kartais ir SIM kortelės PIN kodo. Tai du skirtingi kodai, tad prisiminkite abu.
steps:
  - title: Kam to reikia
    kind: read
    text: Telefonas kartais užstringa. Paleistas iš naujo jis dažniausiai atsigauna, o nuotraukos ir žinutės lieka. Prisiminkite telefono kodą – jo prireiks.
    sensitive: false
    warning: Telefonas prašo SIM PIN? Tai SIM kortelės kodas, ne telefono. Tris kartus suklydus, kortelė užsiblokuoja.
    image:
      src: media/shared/restart/restart-idea.svg
      alt: 'Užstrigęs telefonas su smėlio laikrodžiu, rodyklė ratu ir tas pats telefonas su švariu pradžios ekranu.'
  - title: Paleiskite iš naujo
    kind: do
    only: [android]
    away: true
    text: Palaikykite nuspaudę šoninį ir garsumo mygtukus (1). „Samsung“ telefone – garsumo mažinimo, „Pixel“ – didinimo. Kai ekrane atsiras dideli mygtukai, paspauskite **Paleisti iš naujo** (2), jei reikia – du kartus. Po paleidimo įrašykite kodą ir atidarykite naršyklę – ši pamoka bus ten pat.
    image:
      src: media/shared/restart/restart-hold-android.svg
      alt: 'Du telefonai. 1 – dešiniajame šone apibrėžti mygtukai. 2 – patamsėjusiame ekrane du apvalūs mygtukai, apibrėžtas apatinis su rodykle ratu.'
      marked: [Paleisti iš naujo]
    tip: Kitoks telefonas? Šoninį mygtuką palaikykite su vienu garsumo mygtuku, paskui su kitu. Nieko neatsiranda? Palaikykite nuspaudę vien šoninį. Ekranas visai nereaguoja? Laikykite mygtukus toliau, kol ekranas užges („Pixel“ – vien šoninį, iki minutės, kol atsiras raidė G).
  - title: Įrašykite kodą
    kind: do
    only: [android]
    away: true
    text: 'Ekranas užgeso ir vėl įsijungė. Telefonas paprašė kodo (1)? Taip ir turi būti: po paleidimo veidas ar piršto atspaudas pirmą kartą netinka. Vėl matote šią pamoką? Telefonas paleistas iš naujo.'
    image:
      src: media/shared/restart/restart-code-android.svg
      alt: 'Du telefonai. Pirmasis tamsus, jame sukasi ratukas. 1 – antrajame apibrėžti skaičių mygtukai kodui.'
      marked: [kodą]
  - title: Išjunkite telefoną
    kind: do
    only: [iphone]
    away: true
    text: Palaikykite nuspaudę šoninį ir bet kurį garsumo mygtuką (1). Kai viršuje atsiras slankiklis, mygtukus iškart atleiskite, o jį perbraukite į dešinę (2). Po pusės minutės palaikykite nuspaudę šoninį mygtuką, kol ekranas nušvis, tada atidarykite naršyklę – ši pamoka bus ten pat.
    image:
      src: media/shared/restart/restart-hold-iphone.svg
      alt: 'Du „iPhone“ ekranai. 1 – apibrėžti šoninis mygtukas dešinėje ir garsumo mygtukas kairėje. 2 – viršuje apibrėžtas slankiklis su raudonu apskritimu ir rodykle į dešinę.'
      marked: [slankiklis]
    tip: Pasigirdo signalas? Atleiskite mygtukus – telefonas niekur nepaskambins. Skambutis vis tiek prasidėjo? Nepadėkite ragelio, pasakykite, kad paskambinote per klaidą. Telefonas su apvaliu mygtuku apačioje? Palaikykite nuspaudę vien šoninį. Ekranas nereaguoja? Greitai paspauskite ir atleiskite garsumo didinimo, tada mažinimo mygtuką, tada laikykite nuspaudę šoninį, kol atsiras „Apple“ logotipas. „iPad“ planšetėje šoninio mygtuko darbą atlieka viršutinis. Planšetė turi pradžios mygtuką ir nereaguoja? Laikykite nuspaudę viršutinį ir pradžios mygtukus, kol atsiras „Apple“ logotipas.
  - title: Įjunkite ir įrašykite kodą
    kind: do
    only: [iphone]
    away: true
    text: 'Ekranas nušvito, kai palaikėte nuspaudę šoninį mygtuką (1). Telefonas paprašė kodo (2)? Taip ir turi būti: po paleidimo veidas ar piršto atspaudas pirmą kartą netinka. Vėl matote šią pamoką? Telefonas paleistas iš naujo.'
    image:
      src: media/shared/restart/restart-on-iphone.svg
      alt: 'Du „iPhone“ ekranai. 1 – tamsus telefonas, apibrėžtas šoninis mygtukas. 2 – apibrėžti skaičių mygtukai kodui.'
      marked: [šoninį mygtuką, kodą]
---
Telefoną verta paleisti iš naujo kartą per savaitę, net kai niekas neužstrigo: telefonas veiks sklandžiau. Jei bėda kartojasi kasdien, pažiūrėkite, ar telefone yra [laisvos vietos](lesson:33-free-space).
