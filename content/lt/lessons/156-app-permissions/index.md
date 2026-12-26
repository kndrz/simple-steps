---
# Įrenginio pamoka: patikrinti, kurios programėlės naudoja kamerą, mikrofoną ir vietą. Ne mokinio tekstas.
# Kodėl ši pamoka: žibintuvėlio ar žaidimo programėlė, prašanti mikrofono ar vietos, – įspėjimo ženklas; telefonas parodo
# kiekvienos programėlės leidimus ir leidžia juos išjungti. Pamokos 34 (įdiegti programėlę) ir 20 (naršyklės plėtiniai) šalia.
# Šaltiniai (skaityta 2026-12-26): „Android“ – „Settings“ › „Security & Privacy“ › „Privacy“ › „Permission manager“ › rūšis ›
# programėlė › „Allow only while using the app“, „Ask every time“, „Don't allow“ (https://support.google.com/android/answer/9431959);
# kelias skiriasi pagal gamintoją, todėl pamoka naudoja nustatymų paiešką (kaip 134 pamoka). „iPhone“ – „Settings“ ›
# „Privacy & Security“ › „Camera“ / „Microphone“ (jungikliai) ar „Location Services“ („Never“).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/permissions/perm-*.svg).
id: 156-app-permissions
status: published
order: 396
group: safe
reviewed: 2026-12-26
unverified: "Eiga paimta iš „Google“ ir „Apple“ pagalbos anglų kalba; lietuviškų užrašų tikrame ekrane niekas nematė"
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
  - „Android“ – Nustatymų paieškoje įrašykite „leidim“ ir paspauskite „Leidimų tvarkytuvė“ („Samsung“ – „Leidimų tvarkyklė“).
  - „iPhone“ – Nustatymai, „Privatumas ir saugumas“.
  - Pasirinkite mikrofoną, kamerą ar vietą ir peržiūrėkite programėles.
  - Programėlei, kuriai to nereikia, leidimą išjunkite.
steps:
  - title: Kam ko reikia
    kind: read
    text: |
      Programėlė gali naudoti tik tai, ką leidote. Leidimas turi atitikti jos darbą.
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
    text: Nustatymų paieškoje įrašykite „leidim“ ir paspauskite **Leidimų tvarkytuvė** (1); „Samsung“ – „Leidimų tvarkyklė“. Pasirinkite, ką tikrinate, pavyzdžiui, mikrofoną (2).
    image:
      src: media/shared/permissions/perm-android-open.svg
      alt: 'Du telefonai. 1 – paieškos rezultatuose apibrėžta eilutė su rankos ženklu. 2 – kitame sąraše apibrėžta eilutė su mikrofono ženklu.'
      marked: [Leidimų tvarkytuvė]
    tip: Paieška nepadeda? Nustatymai, „Sauga ir privatumas“, „Privatumas“, tada „Leidimų tvarkytuvė“.
  - title: Išjunkite nereikalingą
    kind: do
    only: [android]
    away: true
    text: Paspauskite programėlę, kuriai to nereikia (1). Pasirinkite paskutinę eilutę (2) – **Neleisti**; „Samsung“ ji vadinasi „Atmesti“. Suklydote? Tame pačiame sąraše leidimą galite vėl įjungti.
    image:
      src: media/shared/permissions/perm-android-deny.svg
      alt: 'Du telefonai. 1 – programėlių sąraše apibrėžta eilutė su žibintuvėlio ženklu. 2 – kitame ekrane apibrėžta trečioji, pažymėta eilutė.'
      marked: [Neleisti]
    tip: „Leisti tik naudojant programą“ tinka žemėlapiams ir kamerai.
  - title: Atidarykite privatumą
    kind: do
    only: [iphone]
    away: true
    text: Nustatymuose paspauskite eilutę su rankos ženklu – **Privatumas ir saugumas** (1). Tada pasirinkite, ką tikrinate, pavyzdžiui, mikrofoną (2).
    image:
      src: media/shared/permissions/perm-iphone-open.svg
      alt: 'Du telefonai. 1 – Nustatymų sąraše apibrėžta eilutė su rankos ženklu. 2 – kitame sąraše apibrėžta eilutė su mikrofono ženklu.'
      marked: [Privatumas ir saugumas]
  - title: Išjunkite nereikalingą
    kind: do
    only: [iphone]
    away: true
    text: Prie programėlės, kuriai to nereikia, išjunkite jungiklį (1).
    image:
      src: media/shared/permissions/perm-iphone-deny.svg
      alt: 'Telefonas su programėlių sąrašu ir žaliais jungikliais. 1 – apibrėžtas jungiklis prie žibintuvėlio ženklo.'
    tip: Vietos sąraše jungiklių nėra – paspauskite programėlę ir pasirinkite pirmąją eilutę.
---
Programėlę, kuri nuolat prašo nereikalingų leidimų, geriau ištrinti. Naujos programėlės prašymą „Leisti?“ irgi vertinkite: ar jai to tikrai reikia?
