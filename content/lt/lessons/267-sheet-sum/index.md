---
# Kompiuterio pamoka: sudėti skaičius „Google Skaičiuoklėse“ (lentelėje) ir įrašyti sumą formule. Ne mokinio tekstas.
# Kodėl ši pamoka: medžiagų kainos darbui, atostogų ar mėnesio išlaidos – skaičiuoti ranka ilga ir lengva suklysti;
# nemokama lentelė naršyklėje sudeda pati ir perskaičiuoja, kai pakeičiate kainą. 151 pamoka (docs.new) – modelis.
# Faktai (skaityta 2026-12-27): „Google Skaičiuoklių“ pagalba, „View the sum & average of cells“
# (https://support.google.com/docs/answer/66032, tik angliškai): „Highlight the cells you want to calculate. In the
# bottom right, you'll see "Sum: total." To see more calculations, click Sum.“ Adresas sheets.new atveria naują lentelę.
# Funkcijų pavadinimai: lietuviškai jie neverčiami (kalbų su verstais pavadinimais sąraše lietuvių nėra,
# https://support.google.com/docs/answer/58515), todėl formulė – =SUM(B1:B3). Kortelės „Suma“ lietuviško užrašo
# niekas nematė, todėl pamoka jo neįrašo.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/sheets/).
id: 267-sheet-sum
status: published
order: 536
group: device
reviewed: 2026-12-27
title: Suskaičiuokite išlaidas lentelėje
summary: Medžiagų kainos, atostogų ar mėnesio išlaidos? Surašykite jas į nemokamą „Google“ lentelę – sumą ji suskaičiuos pati.
minutes: 5
recipe: how-to
level: everyday
teaches: [sheet-sum]
skills: {sheet-sum: Sudėti skaičius lentelėje}
uses: [type-text]
platforms: [windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti sheets.new** – naujame skirtuke atsidarys tuščia lentelė.
  - Viename stulpelyje surašykite, ką pirkote, kitame – kainas.
  - Pažymėkite kainas – apačioje dešinėje pamatysite jų sumą.
  - Kad suma liktų lentelėje, langelyje po kainomis įrašykite =SUM(B1:B3).
open: https://sheets.new
steps:
  - title: Atidarykite tuščią lentelę
    kind: do
    open: {url: https://sheets.new, name: Google Skaičiuoklės}
    text: Paspauskite **Atidaryti sheets.new**. Atsidarys „Google Skaičiuoklės“ su tuščia lentele (1).
    there: Prašoma prisijungti? Prisijunkite prie „Google“ paskyros, kaip prisijungiate prie „Gmail“.
    image:
      src: media/shared/sheets/sheets-open.svg
      alt: 'Naršyklėje – tuščia lentelė. 1 – apibrėžti tušti langeliai, pirmasis viršuje kairėje pažymėtas mėlynai.'
      marked: [Atidaryti sheets.new]
  - title: Surašykite pirkinius ir kainas
    kind: do
    text: 'Pirmame stulpelyje (1) surašykite pirkinius: plytelės, klijai, glaistas. Po kiekvieno žodžio paspauskite Enter. Tada spustelėkite langelį šalia žodžio „plytelės“ ir lygiai taip surašykite kainas: 120, 35, 18 (2).'
    image:
      src: media/shared/sheets/sheets-type.svg
      alt: 'Lentelė. 1 – pirmame stulpelyje apibrėžti trys žodžiai. 2 – antrame stulpelyje apibrėžti skaičiai 120, 35 ir 18.'
    tip: Įrašėte ne į tą langelį? Spustelėkite jį ir rašykite iš naujo – senas tekstas dings.
  - title: Pažiūrėkite sumą
    kind: do
    text: Spustelėkite 120, tada, laikydami nuspaustą Shift, spustelėkite 18 – visos kainos bus pažymėtos (1). Apačioje dešinėje pamatysite jų sumą – 173 (2).
    image:
      src: media/shared/sheets/sheets-select.svg
      alt: 'Lentelė. 1 – antrame stulpelyje apibrėžti trys pažymėti skaičiai. 2 – apačioje dešinėje apibrėžtas laukelis su skaičiumi 173.'
    tip: Spustelėję sumą, pamatysite ir vidurkį, mažiausią bei didžiausią skaičių.
  - title: Įrašykite sumą į lentelę
    kind: do
    text: Nukopijuokite formulę. Lentelėje spustelėkite langelį po 18 (1). Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: '=SUM(B1:B3)'
    image:
      src: media/shared/sheets/sheets-sum.svg
      alt: 'Lentelė su trimis kainomis. 1 – po jomis apibrėžtas langelis su skaičiumi 173.'
    tip: Pakeiskite kurią nors kainą – suma persiskaičiuos pati.
---
Lentelė išsisaugo pati. Pavadinimą pakeisite, spustelėję jį viršuje kairėje, o lentelę vėl rasite adresu sheets.google.com.
