---
# Saugumo pamoka: sukurti „Google“ paskyros prieigos raktą, kad prisijungtumėte telefono užraktu. Ne mokinio tekstas.
# Kodėl ši pamoka: slaptažodį pamirštame, užrašome ant lapelio ar įrašome netikrame puslapyje; prieigos raktas
# saugomas telefone ir atrakinamas piršto atspaudu, veidu ar PIN kodu, todėl jo neatspėsi ir neišviliosi.
# Faktai (skaityta 2026-12-27): „Google“ puslapis lietuviškai (google.com/intl/lt/account/about/passkeys/):
# mygtukas „Sukurti prieigos raktą“; prisijungiama įrenginio užraktu („piršto atspaudą, veidą, PIN kodą ar
# šabloną“); biometriniai duomenys lieka įrenginyje. „Google“ pagalba (13548313): puslapis
# myaccount.google.com/signinoptions/passkeys; be ekrano užrakto prieigos rakto nesukursite; slaptažodis lieka;
# „Android“ telefone prieigos raktas galėjo būti sukurtas automatiškai. Telefono patvirtinimo lango žodžių
# niekas nematė, todėl tekstas jį aprašo, o ne vardija.
# Šalia: 80 (apsauga telefonu), 03 (slaptažodžiai), 207 (slaptažodžių patikra), 49 (ekrano užraktas).
# Paveikslėliai – piešiniai be žodžių (media/shared/passkey/): puslapis su mygtuku; telefono patvirtinimas.
id: 331-passkey
status: published
order: 600
group: safe
reviewed: 2026-12-27
unverified: "„Sukurti prieigos raktą“ – iš „Google“ puslapio lietuviškai; paskyros puslapio ir telefono patvirtinimo lango tikrame ekrane niekas nematė"
title: 'Be slaptažodžio: prisijunkite prie „Google“ paskyros piršto atspaudu'
summary: Slaptažodį pamirštate arba bijote, kad sukčiai jį išvilios? Sukurkite prieigos raktą – prisijungsite piršto atspaudu, veidu ar telefono PIN kodu.
minutes: 3
recipe: how-to
level: confident
teaches: [passkey]
uses: [screen-lock]
skills: {passkey: Prisijungti prieigos raktu}
platforms: [android, iphone]
short:
  - Žemiau paspauskite **Atidaryti myaccount.google.com** ir prisijunkite prie „Google“ paskyros.
  - Paspauskite **Sukurti prieigos raktą**.
  - Patvirtinkite telefono užraktu – piršto atspaudu, veidu ar PIN kodu.
  - Kitą kartą „Google“ paprašys ne slaptažodžio, o atrakinti telefoną.
open: {url: https://myaccount.google.com/signinoptions/passkeys, label: myaccount.google.com, name: Google}
steps:
  - title: Kuo prieigos raktas geresnis
    kind: read
    text: Slaptažodį galima pamiršti, atspėti ar įrašyti netikrame puslapyje. Prieigos raktas saugomas jūsų telefone ir atrakinamas piršto atspaudu, veidu ar PIN kodu.
    compare:
      - text: Slaptažodis
        why: Reikia prisiminti ir įrašyti. Sukčiai gali jį išvilioti netikrame puslapyje.
        good: false
      - text: Prieigos raktas
        why: Tinka. Užtenka atrakinti telefoną, o atspėti ar išvilioti jo negalima.
        good: true
  - title: Sukurkite prieigos raktą
    kind: do
    open: {url: https://myaccount.google.com/signinoptions/passkeys, label: myaccount.google.com, name: Google}
    text: Atsidarys „Google“ paskyros prieigos raktų puslapis. Prašoma prisijungti? Prisijunkite.
    there: Ten paspauskite **Sukurti prieigos raktą** (1).
    image:
      src: media/shared/passkey/create.svg
      alt: 'Telefonas su atidarytu puslapiu. Viršuje – rakto ženklas ir kelios eilutės. 1 – apibrėžtas mėlynas mygtukas.'
      marked: [Sukurti prieigos raktą]
    tip: Telefone nėra ekrano užrakto? Pirma jį nustatykite – be jo prieigos rakto sukurti nepavyks.
  - title: Patvirtinkite telefono užraktu
    kind: do
    sensitive: true
    text: Telefonas paprašys patvirtinti. Pridėkite pirštą prie jutiklio, pažiūrėkite į ekraną arba įrašykite PIN kodą (1).
    image:
      src: media/shared/passkey/confirm.svg
      alt: 'Telefonas, apačioje iškilęs nedidelis langas. 1 – apibrėžtas piršto atspaudo ženklas.'
    tip: Puslapyje jau matote prieigos raktą? Vadinasi, jis sukurtas – daugiau nieko daryti nereikia.
---
Kai prisijungsite kitą kartą, „Google“ paprašys ne slaptažodžio, o atrakinti telefoną. Slaptažodis niekur nedingsta – laikykite jį saugioje vietoje: jo prireiks, jei pamestumėte telefoną.

Kaip užrakinti telefoną PIN kodu, rodo pamoka [„Užrakinkite telefoną PIN kodu“](lesson:49-screen-lock).
