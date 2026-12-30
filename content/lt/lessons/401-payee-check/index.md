---
# Saugumo pamoka: banko gavėjo patikrinimas prieš pervedimą (vardas ir sąskaitos numeris). Ne mokinio tekstas.
# Kodėl ši pamoka: euro zonos bankai prieš pervedimą eurais patikrina, ar gavėjo vardas ar pavadinimas sutampa su
#   sąskaitos numeriu, ir parodo atsakymą. Žmonės nežino, ką reiškia „beveik sutampa“ ar „nesutampa“, o sukčiai liepia
#   įspėjimo nepaisyti. Pamoka moko perskaityti atsakymą ir sustoti, kai vardas nesutampa.
# Faktai (skaityta 2026-12-28):
# - Lietuvos bankas, „Gavėjo tikrinimo paslauga“ (https://www.lb.lt/lt/gavejo-tikrinimo-paslauga, atnaujinta
#   2025-09-17): nuo 2025-10-09 bankai prieš pervedimą eurais tikrina, ar gavėjo vardas sutampa su sąskaitos numeriu;
#   atsakymai: visiškai sutampa, beveik sutampa (parodomas tikrasis vardas), nesutampa, patikrinti nepavyksta;
#   galutinį sprendimą priimate jūs, o patvirtinę pervedimą, nors vardas nesutampa, riziką prisiimate patys; gavėjas
#   tikrinamas tik jūsų banko programėlėje ar internetinėje bankininkystėje, SMS ar laiškais bankai to daryti
#   neprašo. Data – šalies faktas (country:).
# - Atsakymų žodžiai skirtinguose bankuose skiriasi, todėl piešiniai bendri, o žingsniai juos aprašo savais žodžiais.
# Paveikslėliai: nauji piešiniai be žodžių media/shared/payee/.
# Šalia: 283 („saugi sąskaita“), 67 (sąskaitos apmokėjimas), 318 (svetimi pinigai per jūsų sąskaitą).
id: 401-payee-check
status: published
unverified: "atsakymų žodžiai skirtinguose bankuose skiriasi: žingsniai juos aprašo Lietuvos banko žodžiais, tikrame banko ekrane nematyti"
order: 670
group: safe
reviewed: 2026-12-28
title: Bankas rodo, kad gavėjo vardas nesutampa? Sustabdykite pervedimą
summary: Prieš pervedimą bankas patikrina, ar vardas sutampa su sąskaitos numeriu. Jei nesutampa, nesiųskite, kol neįsitikinsite, kam mokate.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [payee-check]
uses: [spot-scam]
skills: {payee-check: Suprasti gavėjo patikrinimą banke}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Prieš pervedimą bankas palygina gavėjo vardą su sąskaitos numeriu.
  - Sutampa – galite tęsti. Beveik sutampa – bankas parodo tikrą vardą, palyginkite.
  - Nesutampa – sustokite ir pasitikrinkite kitu būdu.
  - Gavėjas sako, kad tai banko klaida? Taip kalba sukčiai.
country:
  step 1 tip: 'since when banks in Lithuania check the payee: 9 October 2025, for transfers in euros, like the rest of the euro area'
steps:
  - title: Kas tai?
    kind: read
    text: Prieš siųsdamas pinigus, bankas palygina gavėjo vardą su sąskaitos numeriu (1). Atsakymą (2) pamatysite prieš patvirtindami pervedimą.
    image:
      src: media/shared/payee/check.svg
      alt: 'Telefonas su banko pervedimo forma. 1 – apibrėžti du laukeliai: gavėjo vardas ir sąskaitos numeris 00 0000 0000 0000. 2 – po jais apibrėžtas rausvas pranešimas su raudonu kryželiu ir teksto eilutėmis.'
    tip: Lietuvoje, kaip ir visoje euro zonoje, bankai gavėją tikrina nuo 2025 metų spalio 9 dienos, kai pervedate eurus.
  - title: Ką reiškia atsakymas?
    kind: read
    text: Sutampa (1) – galite tęsti. Beveik sutampa (2) – bankas parodo tikrą vardą, palyginkite. Nesutampa (3) – sustokite. Patikrinti nepavyksta (4) – įsitikinkite kitu būdu, kam mokate.
    image:
      src: media/shared/payee/results.svg
      alt: 'Keturios atsakymų eilutės viena po kita. 1 – žalia, su varnele. 2 – geltona, su bangelių ženklu, o prie antros jos eilutės – žmogaus ženklas. 3 – rausva, su raudonu kryželiu. 4 – pilka, su klaustuku.'
  - title: Ką daryti?
    kind: read
    text: |
      Perkate daiktą iš skelbimo ir pervedate pinigus pardavėjui. Bankas rodo, kad vardas nesutampa. Pardavėjas rašo: „Nekreipkite dėmesio, tai banko klaida.“
    compare:
      - text: Vis tiek siųsti pinigus
        good: false
        why: Nesutapimas – rimtas ženklas. Jei pinigai nueis sukčiams, atgauti juos bus labai sunku.
      - text: Sustabdyti pervedimą ir pasitikrinti
        good: true
        why: Tinka. Paklauskite, kieno tai sąskaita, arba sumokėkite atsiimdami daiktą.
  - title: Gavėjas tikrinamas tik jūsų banke
    kind: read
    text: |
      Patikrinimas vyksta tik jūsų banko programėlėje ar svetainėje, kai patys pervedate pinigus.
    warning: Gavote SMS ar laišką, kad reikia „patvirtinti gavėją“? Tai sukčiai – nuorodos nespauskite.
---
Pinigus jau išsiuntėte ir įtariate apgaulę? Nedelsdami paskambinkite į savo banką.

Kaip atpažinti sukčius, kurie skambina „iš banko“, rodo pamoka [Liepia perkelti pinigus į „saugią sąskaitą“? Padėkite ragelį](lesson:283-safe-account-scam).
