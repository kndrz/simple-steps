---
# Saugumo pamoka: viešbučio vardu užsakymų programėlėje prašoma per nuorodą dar kartą įrašyti kortelės duomenis. Ne mokinio tekstas.
# Kodėl ši pamoka: sukčiai perima tikras viešbučių paskyras užsakymų svetainėse ir rašo svečiams tame pačiame
# pokalbyje: kortelės „nepavyko patvirtinti“, užsakymą „atšauks“, jei per kelias valandas nepatvirtinsite per nuorodą.
# Nuoroda veda į netikrą mokėjimo puslapį (Which?, 2025-01-29 „A scammer messaged me through Booking.com's app“;
# Bitdefender, BleepingComputer apie perimtas viešbučių paskyras). „Booking.com“ sako, kad mokėjimo duomenų
# el. laiškais, pokalbių žinutėmis, SMS žinutėmis ar telefonu neprašo; patarimas – patikrinti užsakymą ir mokėjimo
# sąlygas patiems, susisiekti su viešbučiu patikimu numeriu. Žinutė, viešbutis ir adresas sugalvoti.
# Šalia: 165 (kur veda nuoroda), 148 (užrakinti kortelę), 311 (prašymas balsuoti – PR su 311–315).
# Paveikslėliai – piešiniai be žodžių (media/shared/bookingscam/): kelionių sąrašas programėlėje; užsakymas su
# telefono numeriu ir skambinimo ekranas.
id: 322-booking-scam
status: published
order: 591
group: safe
reviewed: 2026-12-27
title: Viešbutis žinute prašo kortelės duomenų? Pirma patikrinkite užsakymą
summary: Viešbutis užsakymų programėlėje rašo, kad kortelė nepatvirtinta, ir atsiunčia nuorodą? Taip rašo sukčiai. Atidarykite užsakymą patys.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [booking-scam]
uses: [spot-scam, check-link]
skills: {booking-scam: Atpažinti netikrą viešbučio žinutę apie kortelę}
platforms: [android, iphone]
short:
  - Viešbutis rašo, kad kortelės nepavyko patvirtinti, ir prašo tai padaryti per nuorodą? Tai apgaulė.
  - Sukčiai perima tikras viešbučių paskyras, todėl žinutė ateina į tą patį pokalbį.
  - Nuorodos nespauskite. Patys atidarykite programėlę ar svetainę, kurioje užsakėte, ir pažiūrėkite užsakymą.
  - Abejojate? Paskambinkite viešbučiui numeriu iš užsakymo.
steps:
  - title: Žinutė iš viešbučio
    kind: read
    text: |
      Sukčiai kartais perima tikrą viešbučio paskyrą užsakymų svetainėje. Tada jie rašo svečiams tame pačiame pokalbyje, kuriame rašytų viešbutis.
    example:
      got:
        from: Viešbutis „Pajūris“
        text: 'Laba diena! **Nepavyko patvirtinti jūsų kortelės.** Patvirtinkite ją **per 12 valandų**, kitaip užsakymas bus atšauktas: **patvirtinti-uzsakyma.example**'
  - title: Ką daryti?
    kind: read
    text: |
      Nuoroda atidaro puslapį, kuris atrodo kaip užsakymų svetainė. Jame prašoma kortelės duomenų.
    compare:
      - text: Įrašyti kortelės duomenis, kad užsakymo neatšauktų
        why: Puslapis netikras. Kortelės duomenys atitektų sukčiams.
        good: false
      - text: Nespausti nuorodos ir užsakymą patikrinti programėlėje
        why: Tinka. Jei kas nors tikrai negerai, tai bus matyti pačiame užsakyme.
        good: true
  - title: Patikrinkite užsakymą patys
    kind: do
    away: true
    text: Patys atidarykite programėlę ar svetainę, kurioje užsakėte, ir raskite užsakymą (1). Ten matysite, ar jis galioja ir kaip už jį mokėti.
    image:
      src: media/shared/bookingscam/trips.svg
      alt: 'Telefonas su kelionių sąrašu. 1 – apibrėžta pirma kortelė su namo paveikslėliu ir žalia varnele.'
  - title: Paskambinkite viešbučiui
    kind: do
    away: true
    sensitive: false
    text: Užsakyme raskite viešbučio telefono numerį (1) ir paskambinkite (2). Paklauskite, ar jie tikrai rašė dėl kortelės.
    image:
      src: media/shared/bookingscam/call-hotel.svg
      alt: 'Du telefonai. Kairėje – užsakymas, 1 – apibrėžta eilutė su ragelio ženklu. Dešinėje – skambinimo ekranas, 2 – apačioje apibrėžtas žalias mygtukas su rageliu.'
    tip: Į tą žinutę neatsakykite – jei paskyrą perėmė sukčiai, atsakys jie.
---
„Booking.com“ sako, kad mokėjimo duomenų el. laiškais, žinutėmis ar telefonu neprašo. Jei kortelė tikrai netiko, tai bus matyti pačiame užsakyme programėlėje.

Jau įrašėte kortelės duomenis? Iš karto užrakinkite kortelę ir paskambinkite į banką. Kaip užrakinti kortelę, rodo pamoka [„Pametėte kortelę? Užrakinkite ją programėlėje“](lesson:148-lock-card). Kur iš tikrųjų veda nuoroda, rodo pamoka [„Pažiūrėkite, kur veda nuoroda, prieš paspausdami“](lesson:165-check-link).
