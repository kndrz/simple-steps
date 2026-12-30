---
# Įrenginio pamoka: patikrinti, kurios programėlės naudoja kamerą, mikrofoną ir vietą. Ne mokinio tekstas.
# Kodėl ši pamoka: žibintuvėlio ar žaidimo programėlė, prašanti mikrofono ar vietos, – įspėjimo ženklas; telefonas parodo
# kiekvienos programėlės leidimus ir leidžia juos išjungti. Pamokos 34 (įdiegti programėlę) ir 20 (naršyklės plėtiniai) šalia.
# Šaltiniai (skaityta 2026-12-26): „Android“ – „Settings“ › „Security & Privacy“ › „Privacy“ › „Permission manager“ › rūšis ›
# programėlė › „Allow only while using the app“, „Ask every time“, „Don't allow“ (https://support.google.com/android/answer/9431959);
# kelias skiriasi pagal gamintoją, todėl pamoka naudoja nustatymų paiešką (kaip 134 pamoka). „iPhone“ – „Settings“ ›
# „Privacy & Security“ › „Camera“ / „Microphone“ (jungikliai) ar „Location Services“ („Never“).
# Lietuviškai: „Leidimų tvarkytuvė“, „Neleisti“ (https://support.google.com/android/answer/9431959?hl=lt); „iPhone“ –
# „Privatumas ir sauga“ (https://support.apple.com/lt-lt/guide/iphone/iph60ba71065/ios), bet kai kur „Privatumas ir saugumas“
# (https://support.apple.com/lt-lt/guide/iphone/iph168c4bbd5/26/ios/26), todėl unverified:.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/permissions/perm-*.svg).
id: 156-app-permissions
status: published
order: 396
group: safe
reviewed: 2026-12-26
unverified: "Žodžiai sutikrinti su „Google“ ir „Apple“ pagalba lietuviškai (2026-12-26); „Apple“ eilutę vadina ir „Privatumas ir sauga“, ir „Privatumas ir saugumas“ – tikrame ekrane niekas nematė"
title: Kurios programėlės girdi, mato ir žino, kur esate
summary: Žibintuvėliui nereikia mikrofono, o žaidimui – jūsų vietos. Patikrinkite leidimus ir išjunkite nereikalingus.
minutes: 3
recipe: how-to
level: everyday
teaches: [app-permissions]
skills: {app-permissions: Patikrinti programėlių leidimus}
uses: [install-app]
platforms: [android, iphone]
short:
  - „Android“ telefono nustatymų paieškoje įrašykite „leidim“ ir paspauskite „Leidimų tvarkytuvė“.
  - „iPhone“ telefono nustatymuose paspauskite „Privatumas ir sauga“.
  - Pasirinkite mikrofoną, kamerą ar vietą ir peržiūrėkite programėles.
  - Programėlei, kuriai to nereikia, leidimą išjunkite.
steps:
  - title: Kam ko reikia
    kind: read
    text: |
      Programėlė gali naudoti tik tai, ką leidote. Leidimas turi tikti tam, ką ji daro.
    compare:
      - text: Žemėlapiams reikia jūsų vietos
        why: Tinka. Be jos jie neparodys kelio.
        good: true
      - text: Žibintuvėliui reikia mikrofono
        why: Įtartina. Šviesai mikrofono nereikia – leidimą išjunkite.
        good: false
  - title: Atidarykite leidimus
    kind: do
    only: [android]
    away: true
    text: Nustatymų paieškoje įrašykite „leidim“ ir paspauskite **Leidimų tvarkytuvė** (1). Pasirinkite, ką tikrinate, pavyzdžiui, mikrofoną (2).
    image:
      src: media/shared/permissions/perm-android-open.svg
      alt: 'Du telefonai. 1 – paieškos rezultatuose apibrėžta eilutė su rankos ženklu. 2 – kitame sąraše apibrėžta eilutė su mikrofono ženklu.'
      marked: [Leidimų tvarkytuvė]
    tip: Paieška nepadeda? Nustatymuose paspauskite „Sauga ir privatumas“, „Privatumas“, tada „Leidimų tvarkytuvė“.
  - title: Išjunkite nereikalingą leidimą
    kind: do
    only: [android]
    away: true
    text: Paspauskite programėlę, kuriai to nereikia (1). Pasirinkite paskutinę eilutę (2) – **Neleisti**. Suklydote? Tame pačiame sąraše leidimą galite vėl įjungti.
    image:
      src: media/shared/permissions/perm-android-deny.svg
      alt: 'Du telefonai. 1 – programėlių sąraše apibrėžta eilutė su žibintuvėlio ženklu. 2 – kitame ekrane apibrėžta trečioji, pažymėta eilutė.'
      marked: [Neleisti]
    tip: „Leisti tik naudojant programą“ tinka žemėlapiams ir kamerai.
  - title: Atidarykite privatumą
    kind: do
    only: [iphone]
    away: true
    text: Nustatymuose paspauskite eilutę su rankos ženklu – **Privatumas ir sauga** (1). Tada pasirinkite, ką tikrinate, pavyzdžiui, mikrofoną (2).
    image:
      src: media/shared/permissions/perm-iphone-open.svg
      alt: 'Du telefonai. 1 – nustatymų sąraše apibrėžta eilutė su rankos ženklu. 2 – kitame sąraše apibrėžta eilutė su mikrofono ženklu.'
      marked: [Privatumas ir sauga]
  - title: Išjunkite nereikalingą leidimą
    kind: do
    only: [iphone]
    away: true
    text: Prie programėlės, kuriai to nereikia, išjunkite jungiklį (1).
    image:
      src: media/shared/permissions/perm-iphone-deny.svg
      alt: 'Telefonas su programėlių sąrašu ir žaliais jungikliais. 1 – apibrėžtas jungiklis prie žibintuvėlio ženklo.'
    tip: Vietos sąraše jungiklių nėra – paspauskite programėlę ir pasirinkite pirmąją eilutę.
---
Programėlę, kuri nuolat prašo nereikalingų leidimų, geriau ištrinti. Kai leidimo prašo nauja programėlė, irgi pagalvokite, ar jai to tikrai reikia.
