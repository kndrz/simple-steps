---
# Pamoka: patvirtinti el. pašto adresą po registracijos svetainėje. Ne mokinio tekstas.
# Kodėl ši pamoka: parduotuvės, poliklinikos, „ChatGPT“ ir įstaigų svetainės po registracijos atsiunčia laišką su
#   mygtuku ar kodu. Pradedantieji laukia svetainėje, kol ji „atsinaujins“, ir neatidaro el. pašto. Šalia – 01 (el.
#   pašto dėžutė), 147 (laiškas šlamšte).
# Faktai (skaityta 2026-12-28):
# - „Google“ paskyros pagalba „Use another email to sign in to your Google Account“
#   (https://support.google.com/accounts/answer/176347): įrašius kitą el. pašto adresą, į jį siunčiamas patvirtinimo
#   laiškas, adresas patvirtinamas paspaudus nuorodą laiške; laiškas gali ateiti ne iš karto; gavus tokį laišką dėl
#   paskyros, kurios nekūrėte, jūsų paskyra saugi.
# - Kiek laiko nuoroda veikia, kiekviena svetainė nustato pati, todėl pamoka sako tik „neilgai“ ir moko paprašyti
#   laiško dar kartą.
# - Bendri žingsniai, jokios vienos svetainės ekranų. Aplanko pavadinimas „Šlamštas“ – kaip 147 pamokoje.
# Paveikslėliai: nauji bežodžiai piešiniai media/shared/confirmemail/. Šalies faktų nėra.
id: 433-confirm-email
status: published
order: 702
group: internet
reviewed: 2026-12-28
title: Svetainė prašo patvirtinti el. pašto adresą? Paspauskite mygtuką jos laiške
summary: Užsiregistravę svetainėje, gausite laišką su mygtuku ar kodu. Atidarykite el. paštą ir paspauskite mygtuką – taip patvirtinsite, kad adresas tikrai jūsų.
minutes: 2
recipe: how-to
level: everyday
teaches: [confirm-email]
skills: {confirm-email: Patvirtinti el. pašto adresą}
uses: [email-address]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Užsiregistravote, o svetainė prašo patvirtinti el. pašto adresą? Ji jau atsiuntė jums laišką.
  - Svetainės neuždarykite. Atidarykite el. paštą ir raskite naujausią tos svetainės laišką.
  - Paspauskite laiške esantį mygtuką arba įrašykite kodą svetainėje.
  - Laiško nėra? Palaukite minutę ir pažiūrėkite aplanke „Šlamštas“.
  - Patvirtinimo laiško neprašėte? Nieko nespauskite ir ištrinkite jį.
steps:
  - title: Ko iš jūsų prašoma?
    kind: read
    text: |
      Užsiregistravote parduotuvės ar poliklinikos svetainėje ir matote: „Patvirtinkite el. pašto adresą.“ Ką darote?
    compare:
      - text: Laukiu, kol svetainė atsinaujins
        why: Nesulauksite. Pirmiausia paspauskite mygtuką svetainės laiške.
        good: false
      - text: Atidarau el. paštą
        why: Tinka. Svetainė ten jau atsiuntė laišką.
        good: true
  - title: Raskite laišką
    kind: do
    away: true
    text: Svetainės neuždarykite. Atidarykite el. paštą ir raskite naujausią tos svetainės laišką (1) – jis būna sąrašo viršuje. Atidarykite jį.
    image:
      src: media/shared/confirmemail/inbox.svg
      alt: 'Telefone el. pašto programėlė. 1 – sąrašo viršuje apibrėžtas naujas laiškas su paryškinta eilute ir apskritu ženklu kairėje.'
    tip: Laiško nėra? Palaukite minutę ir pažiūrėkite aplanke „Šlamštas“.
  - title: Paspauskite mygtuką
    kind: do
    away: true
    text: Laiške paspauskite didelį mygtuką (1), dažnai su žodžiu „Patvirtinti“. Atsidarys svetainė su pranešimu, kad adresas patvirtintas (2).
    image:
      src: media/shared/confirmemail/button.svg
      alt: 'Du telefonai. 1 – atidaryto laiško viduryje apibrėžtas didelis spalvotas mygtukas. 2 – kitame telefone, svetainėje, apibrėžta žalia varnelė.'
    tip: Laiške ne mygtukas, o skaitmenų kodas? Įrašykite jį svetainėje, kurią palikote atidarytą.
  - title: Mygtukas veikia neilgai
    kind: read
    text: |
      Laiško mygtukas veikia ribotą laiką. Nespėjote? Svetainėje paprašykite atsiųsti laišką dar kartą.
    warning: Gavote patvirtinimo laišką, nors niekur nesiregistravote? Nieko nespauskite ir laišką ištrinkite – gal kas nors suklydo rašydamas adresą.
---
Laiškas taip ir neatėjo? Kur dar jo ieškoti, rodo pamoka [„Laiškas neatėjo? Pažiūrėkite šlamšte“](lesson:147-email-spam).

Dar neturite el. pašto? Pradėkite nuo pamokos [„Susikurkite el. pašto dėžutę“](lesson:01-email).
