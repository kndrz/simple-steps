---
# Saugos pamoka: gavote laišką „naujas prisijungimas“? Patikrinkite. Ne mokinio tekstas.
# Kodėl ši pamoka: „Google“ ir bankai praneša apie prisijungimą naujame įrenginyje; naujokas arba išsigąsta, arba nekreipia
# dėmesio, o sukčiai siunčia tokių laiškų kopijas. Pamokos 4 (sukčiai) ir 80 (apsaugoti el. paštą) šalia.
# Šaltiniai (skaityta 2026-12-26): „Did you just sign in?“ pranešimas; „No, it's not me“ atjungia kitus įrenginius, tada
# „Change password“; jei pranešimo nėra – myaccount.google.com › „Security & sign-in“; „Yes“, jei tai buvote jūs
# (https://support.google.com/accounts/answer/7305876). Mygtukas atidaro saugos įvykius tiesiai
# (myaccount.google.com/notifications), todėl laiško nuorodos spausti nereikia.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/alerts/alert-check.svg, alert-check-computer.svg).
id: 158-sign-in-alert
status: published
order: 398
group: safe
reviewed: 2026-12-26
unverified: "Eiga paimta iš „Google“ pagalbos anglų kalba; lietuviškų užrašų tikrame ekrane niekas nematė"
title: Laiškas apie naują prisijungimą? Patikrinkite
summary: „Prisijungta naujame įrenginyje“ – tai jūs ar kas nors kitas? Patikrinkite paskyroje, ne per laiško nuorodą.
minutes: 3
recipe: how-to
level: everyday
sensitive: true
teaches: [sign-in-alert]
skills: {sign-in-alert: Patikrinti įspėjimą apie prisijungimą}
uses: [strong-password]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Laiško nuorodos nespauskite – laiškas gali būti netikras.
  - Patys atidarykite „Google“ paskyros saugos įvykius ir paspauskite naujausią.
  - Tai buvote jūs? Patvirtinkite. Ne jūs? Apsaugokite paskyrą ir pakeiskite slaptažodį.
  - Prisijungėte naujame telefone ar kompiuteryje? Tada tokį laišką gauti normalu.
steps:
  - title: Laiškas gali būti netikras
    kind: read
    text: |
      Sukčiai siunčia laiškus, kurie atrodo kaip „Google“ ar banko įspėjimai. Todėl tikrinkite ne per laišką, o patys atsidarę paskyrą.
    compare:
      - text: Paspausti laiško mygtuką „Patikrinti“
        why: Rizikinga. Mygtukas gali vesti į netikrą puslapį, kuris pavogs slaptažodį.
        good: false
      - text: Patiems atsidaryti paskyrą ir pažiūrėti
        why: Tinka. Tikras įspėjimas bus ir paskyroje.
        good: true
  - title: Patikrinkite paskyroje
    kind: do
    only: [android, iphone]
    open: {url: https://myaccount.google.com/notifications, name: Google}
    text: |
      Mygtukas žemiau atidaro jūsų paskyros saugos įvykius. Paspauskite naujausią su įspėjimo ženklu (1).
    there: Tai jūs? Paspauskite pilką mygtuką. Ne jūs? Paspauskite mėlyną (2), tada iškart pakeiskite slaptažodį.
    image:
      src: media/shared/alerts/alert-check.svg
      alt: 'Du telefonai su paskyros puslapiu. 1 – sąraše apibrėžta eilutė su įspėjimo trikampiu. 2 – įvykio puslapyje apibrėžti du mygtukai, pilkas ir mėlynas.'
    tip: '„Android“ telefonas gali paklausti pats: „Ar ką tik prisijungėte?“ Atsakykite ten pat. Prisijungimo, apie kurį rašoma laiške, paskyroje nėra? Vadinasi, laiškas netikras – ištrinkite jį.'
  - title: Patikrinkite paskyroje
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://myaccount.google.com/notifications, name: Google}
    text: |
      Mygtukas žemiau atidaro jūsų paskyros saugos įvykius. Paspauskite naujausią su įspėjimo ženklu (1).
    there: Tai jūs? Paspauskite pilką mygtuką. Ne jūs? Paspauskite mėlyną (2), tada iškart pakeiskite slaptažodį.
    image:
      src: media/shared/alerts/alert-check-computer.svg
      alt: 'Du naršyklės langai su paskyros puslapiu. 1 – sąraše apibrėžta eilutė su įspėjimo trikampiu. 2 – įvykio puslapyje apibrėžti du mygtukai, pilkas ir mėlynas.'
    tip: 'Prisijungimo, apie kurį rašoma laiške, paskyroje nėra? Vadinasi, laiškas netikras – ištrinkite jį. Jei turite „Android“ telefoną, jis gali paklausti pats: „Ar ką tik prisijungėte?“ Atsakykite ten pat.'
---
Naują slaptažodį sukurkite taip, kaip rodo pamoka „Saugūs slaptažodžiai“. Įjunkite ir patvirtinimą dviem veiksmais, kaip rodo pamoka „Apsaugokite el. paštą telefonu“.
