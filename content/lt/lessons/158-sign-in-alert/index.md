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
summary: „Prisijungta naujame įrenginyje“ – tai jūs ar kažkas kitas? Patikrinkite paskyroje, ne per laiško nuorodą.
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
  - Prisijungėte naujame telefone ar kompiuteryje? Tada toks laiškas – normalu.
steps:
  - title: Laiškas gali būti netikras
    kind: read
    text: |
      Sukčiai siunčia laiškus, kurie atrodo kaip „Google“ ar banko įspėjimai. Todėl tikrinkite ne per laišką, o patys.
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
    there: Tai buvote jūs – pilkas mygtukas. Ne jūs – mėlynas, kuris apsaugo paskyrą (2).
    image:
      src: media/shared/alerts/alert-check.svg
      alt: 'Du telefonai su paskyros puslapiu. 1 – sąraše apibrėžta eilutė su įspėjimo trikampiu. 2 – įvykio puslapyje apibrėžti du mygtukai, pilkas ir mėlynas.'
    warning: Ne jūs? Iš karto pakeiskite slaptažodį.
    tip: „Android“ telefonas gali paklausti pats – „Ar ką tik prisijungėte?“. Atsakykite ten pat. Laiško apie prisijungimą paskyroje nėra? Vadinasi, laiškas netikras – ištrinkite jį.
  - title: Patikrinkite paskyroje
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://myaccount.google.com/notifications, name: Google}
    text: |
      Mygtukas žemiau atidaro jūsų paskyros saugos įvykius. Paspauskite naujausią su įspėjimo ženklu (1).
    there: Tai buvote jūs – pilkas mygtukas. Ne jūs – mėlynas, kuris apsaugo paskyrą (2).
    image:
      src: media/shared/alerts/alert-check-computer.svg
      alt: 'Du naršyklės langai su paskyros puslapiu. 1 – sąraše apibrėžta eilutė su įspėjimo trikampiu. 2 – įvykio puslapyje apibrėžti du mygtukai, pilkas ir mėlynas.'
    warning: Ne jūs? Iš karto pakeiskite slaptažodį.
    tip: Laiško apie prisijungimą paskyroje nėra? Vadinasi, laiškas netikras – ištrinkite jį. Jei turite „Android“ telefoną, jis gali paklausti pats – „Ar ką tik prisijungėte?“. Atsakykite ten pat.
---
Naują slaptažodį sukurkite, kaip pamokoje „Saugūs slaptažodžiai“. Įjunkite ir antrą žingsnį, kaip pamokoje „Apsaugokite el. paštą telefonu“.
