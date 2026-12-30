---
# Pamoka: telefone dingo mobilusis ryšys („Nėra ryšio“, „SOS“). Ne mokinio tekstas.
# Kodėl ši pamoka: vietoj ryšio stulpelių – tuščia ar „SOS“, skambinti ir rašyti SMS nepavyksta, ir žmogus mano, kad
#   telefonas sugedo. Dažniausiai padeda lėktuvo režimas ar paleidimas iš naujo, o kitais atvejais – ryšio operatorius.
#   Šalia – 124 (lėktuvo režimas), 56 (paleisti iš naujo), 221 (SIM PIN), 232 (skambučiai per „Wi-Fi“), 139 (užsienyje).
# Faktai (skaityta 2026-12-28):
# - „Apple“ pagalba „If you see SOS, No Service, or Searching on your iPhone or iPad“ (https://support.apple.com/120000,
#   paskelbta 2026-12-14): „SOS“ ar „SOS only“ – galima skambinti pagalbos numeriais; „No Service“ ar „Searching“ –
#   neprisijungta prie mobiliojo ryšio tinklo. Eilė: lėktuvo režimas bent 15 sekundžių ir išjungti; paleisti iš naujo;
#   kreiptis į operatorių (sąskaita, aprėptis, gedimai, užblokuotas įrenginys); atnaujinti; užsienyje – tarptinklinis
#   ryšys; SIM kortelė.
# - „iPhone“ žodžiai iš „iOS“ 26.7.1 eilučių (applelocalization.com): būsenos juostos „NO_SERVICE“ – „Nėra ryšio“,
#   „SOS_ONLY“ – „Tik SOS signalas“ (SystemStatusServer-Telephony); būsenos juostoje rodoma „SOS“.
# - „Android“ telefonai rodo tuščius ar perbrauktus ryšio stulpelius; užrašai skiriasi pagal gamintoją, todėl
#   necituojami. „Samsung“ pagalba (2022-01-03) tarp pirmųjų žingsnių taip pat siūlo išjungti lėktuvo režimą.
# - Lėktuvo režimo žingsniai ir piešiniai – kaip 124 pamokoje (tie patys alternatyvieji tekstai).
# Paveikslėliai: naujas bežodis piešinys media/shared/nosignal/; lėktuvo režimo piešiniai media/shared/airplane/.
#   Šalies faktų nėra.
id: 442-no-signal
status: published
order: 711
group: device
reviewed: 2026-12-28
title: Telefone dingo mobilusis ryšys? Įjunkite ir išjunkite lėktuvo režimą
summary: Ryšio stulpeliai tušti, o skambinti ir siųsti SMS nepavyksta? Dažniausiai padeda lėktuvo režimas – įjunkite jį ir po 15 sekundžių išjunkite. Nepadėjo? Paleiskite telefoną iš naujo.
minutes: 2
recipe: how-to
level: everyday
teaches: [no-signal]
skills: {no-signal: Sugrąžinti mobilųjį ryšį}
uses: [airplane-mode, restart-phone]
platforms: [android, iphone]
short:
  - Ryšio stulpeliai tušti ar vietoj jų matote „SOS“? Telefonas neprisijungė prie mobiliojo ryšio tinklo.
  - Įjunkite lėktuvo režimą, palaukite 15 sekundžių ir vėl jį išjunkite.
  - Nepadėjo? Paleiskite telefoną iš naujo.
  - Ryšio vis tiek nėra? Paskambinkite ryšio operatoriui iš kito telefono arba nueikite į jo saloną.
steps:
  - title: Kas tai?
    kind: read
    text: |
      Ekrano viršuje ryšio stulpeliai tušti (1), o „iPhone“ telefone – užrašas „Nėra ryšio“ ar „SOS“? Telefonas neprisijungė prie mobiliojo ryšio tinklo, todėl skambinti ir siųsti SMS negalite.
    image:
      src: media/shared/nosignal/status.svg
      alt: 'Padidintos dviejų telefonų ekranų viršutinės dalys. Kairėje – pilni ryšio stulpeliai ir žalia varnelė. Dešinėje 1 – apibrėžti tušti stulpeliai su kryželiu.'
    tip: Matote „SOS“? Pagalbos numeriu paskambinti vis tiek galite.
  - title: Įjunkite ir vėl išjunkite
    kind: do
    only: [android]
    away: none
    text: |
      Perbraukite žemyn nuo ekrano viršaus (1) ir paspauskite **Lėktuvo režimas** (2) – viršuje atsiras lėktuvas (3). Palaukite 15 sekundžių ir paspauskite mygtuką dar kartą.
    image:
      src: media/shared/airplane/airplane-android.svg
      alt: 'Telefonas su greitųjų nustatymų mygtukais. 1 – rodyklė žemyn nuo ekrano viršaus. 2 – apibrėžtas mėlynas mygtukas su lėktuvu. Dešinėje padidintas ekrano viršus; 3 – apibrėžtas lėktuvas šalia baterijos.'
      marked: [Lėktuvo režimas]
    tip: „Samsung“ telefone braukite nuo viršutinio dešiniojo kampo.
  - title: Įjunkite ir vėl išjunkite
    kind: do
    only: [iphone]
    away: none
    text: Perbraukite žemyn nuo viršutinio dešiniojo ekrano kampo (1). Paspauskite mygtuką su lėktuvu (2) – viršuje atsiras lėktuvas (3). Palaukite 15 sekundžių ir paspauskite mygtuką dar kartą.
    image:
      src: media/shared/airplane/airplane-iphone.svg
      alt: '„iPhone“ valdymo centras. 1 – rodyklė žemyn nuo viršutinio dešiniojo kampo. 2 – apibrėžtas oranžinis mygtukas su lėktuvu. Dešinėje padidintas ekrano viršus; 3 – apibrėžtas lėktuvas šalia baterijos.'
      marked: [mygtuką su lėktuvu]
    tip: Telefonas su apvaliu mygtuku apačioje? Valdymo centrą atidarysite perbraukę aukštyn nuo ekrano apačios.
  - title: Paleiskite iš naujo
    kind: read
    text: |
      Po minutės ryšio stulpeliai vis dar tušti? Paleiskite telefoną iš naujo – išsijungęs ir vėl įsijungęs, jis iš naujo ieškos tinklo.
    tip: Kaip paleisti iš naujo, rodo pamoka „Telefonas užstrigo? Paleiskite jį iš naujo“.
  - title: Vis dar nėra ryšio?
    kind: read
    text: |
      Paskambinkite ryšio operatoriui iš kito telefono arba nueikite į jo saloną. Jis patikrins, ar tinklas veikia ir ar jūsų numeris neužblokuotas. Gali prireikti naujos SIM kortelės.
    tip: Esate užsienyje? Patikrinkite, ar įjungtas tarptinklinis ryšys. Kaip tai padaryti, rodo pamoka „Išvenkite didelės telefono sąskaitos užsienyje“.
---
Kaip įjungti ir išjungti lėktuvo režimą, išsamiau rodo pamoka [„Įjunkite ir išjunkite lėktuvo režimą“](lesson:124-airplane-mode).

Namie ryšys silpnas, bet „Wi-Fi“ veikia? Padės pamoka [„Namie silpnas ryšys? Skambinkite per „Wi-Fi““](lesson:232-wifi-calling).
