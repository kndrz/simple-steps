---
# Saugumo pamoka: prieš perkant naudotą telefoną patikrinti, ar jis išvalytas ir atsietas nuo ankstesnio savininko
#   paskyros. Ne mokinio tekstas.
# Kodėl ši pamoka: telefonas, susietas su kito žmogaus „Google“ ar „Apple“ paskyra, po išvalymo prašo jo slaptažodžio,
#   ir be jo telefonu naudotis neįmanoma; pinigai dingsta.
# Faktai (skaityta 2026-12-28):
# - „Apple“ pagalba „If you want to buy a preowned iPhone“ (https://support.apple.com/104999, 2026-03-16): įjungus turi
#   būti užrakinimo ekranas, ekranas „Hello“ arba „iPhone Locked to Owner“; „Hello“ – telefonas išvalytas; užrakinimo
#   ekranas – paprašyti pardavėjo jį išvalyti; „Locked to Owner“ – paprašyti pardavėjo įrašyti slaptažodį, kitaip
#   nepirkti („Don't buy an iPhone if Activation Lock is enabled“); neįsijungia – pakrauti, nesikrauna – nepirkti;
#   išbandyti „Wi-Fi“, mygtukus, kamerą, garsiakalbius, mikrofoną; perkant internetu – grąžinti.
# - „Android“ pagalba (https://support.google.com/android/answer/9459346): apsaugotą telefoną po atkūrimo galima
#   naudoti tik prisijungus prie anksčiau jame buvusios „Google“ paskyros; jei to nepadarysite, telefonu „visai
#   negalėsite naudotis“; apsauga išsijungia, kai paskyra pašalinama iš telefono.
# Nustatymo ekranų užrašų lietuviškai niekas nematė (unverified), todėl žingsniai juos apibūdina.
# Paveikslėliai: nauji piešiniai be žodžių media/shared/usedphone/.
# Šalia: 200 (išvalyti telefoną prieš parduodant – pardavėjo pusė), 226 (IMEI), 63 (naujas telefonas), 162 (pardavimo
#   apgaulė).
id: 383-buy-used-phone
status: published
unverified: "Nustatymo ekranų užrašų lietuviškai niekas nematė"
order: 652
group: safe
reviewed: 2026-12-28
title: Perkate naudotą telefoną? Prieš mokėdami patikrinkite, ar jis išvalytas
summary: Telefonas, susietas su ankstesnio savininko paskyra, gali visai neveikti. Susitikite su pardavėju, įjunkite telefoną ir patikrinkite vietoje.
minutes: 4
recipe: stay-safe
level: everyday
teaches: [buy-used-phone]
uses: [spot-scam]
skills: {buy-used-phone: Patikrinti naudotą telefoną prieš perkant}
platforms: [android, iphone]
short:
  - Telefoną įjunkite ir patikrinkite prieš mokėdami.
  - Išvalytas telefonas rodo pasisveikinimo ekraną su kalbų sąrašu. Matote užrakinimo ekraną? Paprašykite pardavėjo išvalyti telefoną jūsų akivaizdoje.
  - Telefonas prašo ankstesnio savininko paskyros slaptažodžio? Neperkite, kol pardavėjas jo neįrašys.
  - Įdėkite savo SIM kortelę ir paskambinkite. Išbandykite kamerą ir krovimą.
steps:
  - title: Kodėl verta patikrinti
    kind: read
    text: Telefonas gali likti susietas su savininko „Google“ ar „Apple“ paskyra. Toks telefonas po išvalymo prašo savininko slaptažodžio. Be jo telefonu naudotis neįmanoma.
    image:
      src: media/shared/usedphone/idea.svg
      alt: 'Telefonas su spynos ir žmogaus ženklu ekrane. Šalia – pinigai, perbraukti raudonu kryžiumi.'
  - title: Ką daryti?
    kind: read
    text: 'Pardavėjas sako: „Telefonas išvalytas. Slaptažodžio neprisimenu, bet jums jo ir nereikės.“'
    compare:
      - text: Pirkti – kaina gera
        why: Jei telefonas paprašys pardavėjo slaptažodžio, juo nesinaudosite, o pinigų niekas negrąžins.
        good: false
      - text: Įjungti telefoną ir patikrinti vietoje
        why: Tinka. Po kelių minučių žinosite, ar telefonas tikrai išvalytas.
        good: true
  - title: Įjunkite telefoną
    kind: do
    away: none
    text: Palaikykite nuspaudę šoninį mygtuką (1). Išvalytas telefonas rodo pasisveikinimo ekraną su kalbų sąrašu (2). Matote užrakinimo ekraną? Paprašykite pardavėjo išvalyti telefoną jūsų akivaizdoje.
    image:
      src: media/shared/usedphone/on.svg
      alt: 'Du telefonai. 1 – kairėje apibrėžtas šoninis mygtukas. 2 – dešinėje apibrėžtas pasisveikinimo ekranas su ranka ir kalbų sąrašu.'
    tip: Telefonas neįsijungia? Prijunkite kroviklį. Nesikrauna – neperkite.
  - title: Pradėkite nustatymą
    kind: do
    only: [android]
    away: none
    sensitive: true
    text: Pradėkite nustatymą ir prisijunkite prie „Wi-Fi“. Telefonas prašo ankstesnio savininko „Google“ paskyros (1)? Tegu pardavėjas įrašo savo slaptažodį. Neįrašo – neperkite.
    image:
      src: media/shared/usedphone/account-android.svg
      alt: 'Telefonas su nustatymo ekranu. 1 – apibrėžti paskyros ir slaptažodžio laukeliai po spynos ženklu.'
    tip: Telefonas leidžia prisijungti prie jūsų pačių paskyros? Viskas gerai – jis išvalytas tinkamai.
  - title: Pradėkite nustatymą
    kind: do
    only: [iphone]
    away: none
    sensitive: true
    text: Pradėkite nustatymą ir prisijunkite prie „Wi-Fi“. Telefonas prašo ankstesnio savininko „Apple“ paskyros slaptažodžio (1)? Tegu pardavėjas jį įrašo. Neįrašo – neperkite.
    image:
      src: media/shared/usedphone/lock-iphone.svg
      alt: '„iPhone“ su nustatymo ekranu. 1 – apibrėžti spynos ženklas ir slaptažodžio laukelis.'
    tip: Telefoną nusipirkote internetu, ir jis rodo tokį ekraną? Grąžinkite jį pardavėjui.
  - title: Išbandykite telefoną
    kind: do
    away: none
    text: Įdėkite savo SIM kortelę (1) ir kam nors paskambinkite (2). Išbandykite kamerą ir prijunkite kroviklį.
    image:
      src: media/shared/usedphone/test.svg
      alt: 'Du telefonai. 1 – kairėje apibrėžtas ištrauktas SIM kortelės dėklas su kortele. 2 – dešinėje apibrėžtas skambučio ekranas su raudonu mygtuku.'
    tip: Viskas veikia? Tik tada mokėkite.
---
Pardavėjas siūlo atsiųsti telefoną paštu, jei sumokėsite iš anksto? Geriau susitikite – telefoną patikrinsite vietoje.

Parduodate savo seną telefoną? Pirma jį išvalykite. Kaip tai padaryti, rodo pamoka [„Išvalykite telefoną prieš parduodami ar atiduodami“](lesson:200-erase-phone).
