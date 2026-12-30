---
# Pirmųjų žingsnių pamoka: įrašyti susitikimą į telefono kalendorių. Ne mokinio tekstas.
# Faktai patikrinti 2026-12-25:
# - „Android“ („Google“ kalendorius, https://support.google.com/calendar/answer/72143?hl=lt&co=GENIE.Platform%3DAndroid):
#   „Apačioje dešinėje palieskite „Sukurti““, tada „Įvykis“; „Pridėkite įvykio pavadinimą“, datą ir laiką;
#   „Viršuje dešinėje palieskite „Išsaugoti““. Pranešimai – https://support.google.com/calendar/answer/37242?hl=lt
#   (numatytojo priminimo laiko puslapis neįvardija, todėl pamoka jo nesako). „iPhone“ įvykis be įspėjimo nieko neprimena,
#   todėl įspėjimas – 5 žingsnio tekste.
#   „Samsung“ turi ir savo „Kalendorių“; kelias panašus, todėl jis paminėtas patarime.
# - „iPhone“ (lietuviškas vadovas „Įvykių kūrimas ir redagavimas programoje „Kalendorius““,
#   https://support.apple.com/lt-lt/guide/iphone/iph3d110f84/ios, skaityta 2026-12-25): programa „Kalendorius“,
#   mygtukas „Įtraukti“, pavadinimas, pradžios ir pabaigos laikas, „Atlikta“; „Įspėjimas“ priminimui.
# - Praktika saugi: įrašomas tikras arba bandomasis susitikimas; jį galima ištrinti.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/calendar/*.svg).
id: 62-calendar
status: published
order: 113
group: device
reviewed: 2026-12-25
title: Įrašykite vizitą į telefono kalendorių
summary: Laukia vizitas pas gydytoją ar turi atvykti meistras? Įrašykite tai į kalendorių, ir telefonas primins iš anksto.
minutes: 4
recipe: how-to
level: everyday
teaches: [calendar-event]
skills: {calendar-event: Įrašyti susitikimą į telefono kalendorių}
platforms: [android, iphone]
short:
  - Telefono kalendorius primena apie vizitus, kad nereikėtų jų laikyti galvoje.
  - „Android“ telefone „Google“ kalendoriuje paspauskite **Sukurti** › **Įvykis**, įrašykite pavadinimą, dieną ir laiką, tada paspauskite **Išsaugoti**.
  - „iPhone“ telefone programėlėje **Kalendorius** paspauskite pliuso ženklą, įrašykite pavadinimą, nustatykite laiką ir įspėjimą, tada paspauskite varnelę.
  - Telefonas primins prieš vizitą. Priminimo laiką galima pakeisti.
steps:
  - title: Kam to reikia
    kind: read
    text: Antradienį 10 valandą – vizitas pas gydytoją, ketvirtadienį po pietų ateis meistras. Įrašykite tai į telefono kalendorių, ir telefonas primins iš anksto. Išbandykite – įrašykite tikrą ar bandomąjį vizitą.
    image:
      src: media/shared/calendar/calendar-idea.svg
      alt: 'Kalendoriaus lapas su viena pažymėta diena. Šalia – varpelis.'
  - title: Sukurkite įvykį
    kind: do
    only: [android]
    away: true
    text: Atidarykite programėlę „Google“ kalendorius. Apačioje dešinėje paspauskite **Sukurti** – pliuso ženklą (1). Tada paspauskite **Įvykis** (2).
    image:
      src: media/shared/calendar/calendar-open-android.svg
      alt: 'Telefonas su mėnesio kalendoriumi, šalia padidintas apatinis dešinysis kampas. 1 – apibrėžtas mygtukas su pliuso ženklu. Tas pats kampas su meniu: 2 – apibrėžta eilutė su kalendoriaus ženklu.'
      marked: [Sukurti, Įvykis]
    tip: „Samsung“ telefone galite naudotis ir jo paties programėle „Kalendorius“. Pliuso ženklas ten irgi apačioje dešinėje.
  - title: Įrašykite ir išsaugokite
    kind: do
    only: [android]
    away: true
    text: Įrašykite pavadinimą, pavyzdžiui, „Gydytojas“ (1). Nustatykite dieną ir laiką (2). Viršuje dešinėje paspauskite **Išsaugoti** (3).
    image:
      src: media/shared/calendar/calendar-save-android.svg
      alt: 'Telefonas su įvykio forma, šalia padidinta jos viršutinė dalis. 1 – apibrėžtas pavadinimo laukelis. 2 – apibrėžtos dienos ir laiko eilutės. 3 – viršuje dešinėje apibrėžtas mėlynas mygtukas.'
      marked: [Išsaugoti]
    tip: Priminimo laikas – eilutėje su varpeliu. Paspauskite ją ir pasirinkite, pavyzdžiui, prieš 1 valandą. Įrašėte bandomąjį vizitą? Atidarykite jį ir ištrinkite.
  - title: Sukurkite įvykį
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę „Kalendorius“. Paspauskite pliuso ženklą (1) – jis viršuje dešinėje arba ekrano apačioje. Įrašykite pavadinimą, pavyzdžiui, „Gydytojas“ (2).
    image:
      src: media/shared/calendar/calendar-open-iphone.svg
      alt: '„iPhone“ su dienos kalendoriumi, šalia padidintas viršutinis dešinysis kampas. 1 – apibrėžtas raudonas pliuso ženklas. Rodyklė veda į naujo įvykio formą: 2 – apibrėžtas pavadinimo laukelis.'
      marked: [pliuso ženklą]
  - title: Nustatykite laiką ir išsaugokite
    kind: do
    only: [iphone]
    away: true
    text: Paspauskite pradžios ir pabaigos eilutes ir nustatykite dieną bei laiką (1). Paspauskite **Įspėjimas** ir pasirinkite, kada priminti, pavyzdžiui, prieš 1 valandą (2). Viršuje dešinėje paspauskite varnelę (3).
    image:
      src: media/shared/calendar/calendar-save-iphone.svg
      alt: '„iPhone“ su įvykio forma, šalia padidinta jos viršutinė dalis. 1 – apibrėžtos dienos ir laiko eilutės. 2 – apibrėžta eilutė su varpeliu. 3 – viršuje dešinėje apibrėžta mėlyna varnelė.'
      marked: [Įspėjimas, varnelę]
    tip: Vietoj varnelės matote žodį „Atlikta“ ar „Pridėti“? Paspauskite jį. Įrašėte bandomąjį vizitą? Atidarykite jį ir ištrinkite.
---
Vizitas atšauktas? Atidarykite jį kalendoriuje ir ištrinkite. Gavote SMS su vizito laiku? Dažnai užtenka paspausti datą žinutėje – telefonas pasiūlys įrašyti ją į kalendorių.
