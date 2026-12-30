---
# Saugumo pamoka: užsisakius automobilį programėlėje, prieš sėdant patikrinti numerį ir vairuotoją. Ne mokinio tekstas.
# Kodėl ši pamoka: prie stoties ar oro uosto laukia keli automobiliai, kartais vairuotojas pats siūlosi; programėlė
# rodo, kuris automobilis atvažiavo pas jus, tad sėsti reikia tik į jį.
# Faktai (skaityta 2026-12-27): „Uber“ patarimai keleiviams (uber.com/info/rider-safety-tips): palaukti viduje,
# kol programėlė parodys, kad vairuotojas atvyko; palyginti numerį, automobilio markę ir modelį bei vairuotojo
# nuotrauką su tuo, ką rodo programėlė; paklausti „Who are you here to pick up?“; sėsti gale; pasidalinti kelione.
# „Bolt“ saugumo puslapis pataria tą patį. Programėlės ekranas sugalvotas, be žodžių; konkrečios programėlės
# mygtukų pamoka nevardija.
# Šalia: 65 (bilietas į autobusą ar traukinį), 72 (parodyti artimajam, kur esate).
# Paveikslėliai – piešiniai be žodžių (media/shared/ridecheck/): programėlė su numeriu ir vairuotoju; automobilio
# numeris ir telefonas.
id: 333-ride-check
status: published
order: 602
group: life
reviewed: 2026-12-27
title: Užsisakėte automobilį programėlėje? Pirma patikrinkite numerį
summary: Prie stoties laukia keli automobiliai, o vienas vairuotojas siūlosi pats? Programėlė rodo, kuris jūsų, – sėskite tik į tą.
minutes: 2
recipe: stay-safe
level: everyday
teaches: [ride-check]
skills: {ride-check: Patikrinti užsakytą automobilį prieš sėdant}
platforms: [android, iphone]
short:
  - Programėlėje pažiūrėkite automobilio numerį, markę ir vairuotojo vardą.
  - Palyginkite numerį ant automobilio su numeriu programėlėje – tik tada sėskite.
  - 'Paklauskite: „Kokiu vardu užsakyta?“ Vairuotojas turi pasakyti jūsų vardą.'
  - Numeris nesutampa? Nesėskite – tai ne jūsų automobilis.
steps:
  - title: Kuris automobilis jūsų?
    kind: read
    text: 'Prie stoties laukia keli automobiliai, o vienas vairuotojas moja ir klausia: „Taksi?“ Jūsų automobilis – tas, kurį rodo programėlė.'
    compare:
      - text: Važiuoti su vairuotoju, kuris pasisiūlė pats
        why: Tai ne jūsų užsakymas. Programėlė nematys nei kelionės, nei kainos.
        good: false
      - text: Palyginti numerį su numeriu programėlėje
        why: Tinka. Sėdate būtent į tą automobilį, kurį užsakėte.
        good: true
  - title: Pažiūrėkite programėlėje
    kind: do
    away: true
    text: Atidarykite užsakymą programėlėje. Ten matysite automobilio numerį (1), markę ir vairuotojo vardą su nuotrauka (2).
    image:
      src: media/shared/ridecheck/app.svg
      alt: 'Telefonas su žemėlapiu ir automobilio ženklu. Apačioje – kortelė. 1 – apibrėžtas didelis numeris. 2 – apibrėžta vairuotojo nuotrauka ir vardas.'
  - title: Palyginkite ir paklauskite
    kind: do
    away: true
    text: 'Palyginkite numerį ant automobilio (1) su numeriu programėlėje (2). Paklauskite: „Kokiu vardu užsakyta?“ – vairuotojas turi pasakyti jūsų vardą.'
    image:
      src: media/shared/ridecheck/plate.svg
      alt: 'Kairėje – automobilio galas, 1 – apibrėžtas numeris. Dešinėje – telefonas, 2 – apibrėžtas toks pat numeris.'
    tip: Geriau sėskite ant galinės sėdynės.
---
Numeris nesutampa? Nesėskite – tai ne jūsų automobilis. Lauke šalta ar lyja? Palaukite viduje, kol programėlė parodys, kad automobilis atvyko.

Daugelyje programėlių kelionę galima bendrinti su artimuoju – jis matys, kur važiuojate. Kaip parodyti artimajam, kur esate, rodo pamoka [„Parodykite artimajam, kur esate“](lesson:72-share-location).
