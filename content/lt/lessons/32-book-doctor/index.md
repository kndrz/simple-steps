---
# Faktai patikrinti 2026-12-24 (ne mokinio tekstas):
# - ipr.esveikata.lt telefone, gyvai, neprisijungus (2026-12-24): puslapio viršuje – logotipas „esveikata.lt“,
#   skirtuko pavadinimas „Paciento portalas“ (name: – logotipo žodis: su ilgesniu pavadinimu eilutė apie skirtuką
#   mažiausiame telefone užima keturias eilutes, o telpa trys), antraštė „Laisvų laikų išankstinei registracijai
#   paieška“; laukeliai „Visos savivaldybės*“, „Visos įstaigos“,
#   „Visi apmokėjimo būdai“ („Ligonių kasos“, „Pacientas“), „Įveskite specialybės pavadinimo fragmentą“ (parašius
#   „šeimos“ lieka „Šeimos gydytojas“, parašius „kardio“ – „Gydytojas kardiologas“ ir „Gydytojas vaikų
#   kardiologas“), „Siuntimo poreikis“ („Su siuntimu“, „Be siuntimo“); mygtukai „Ieškoti“, „Išvalyti“,
#   „Registracijos vedlys“. Savivaldybės laukelyje irgi galima rašyti. Lango apie slapukus nėra. Ieškoti galima
#   neprisijungus; paieška trunka iki minutės, tuo metu mygtuke „Ieškoti“ sukasi ratukas.
# - Sąrašas atsiranda po forma, viena eilutė – viena įstaiga. Stulpeliai: „Įstaiga / Gydytojas“, „Paslauga“,
#   „Vizito būdas“, „Apmokėjimas“, „Siuntimo poreikis“, „Anksčiausias laikas“ (data ir laikas), „Laisvi laikai už
#   laikotarpį“ (skaičius, kurį galima paspausti). Dviejose paieškose (dvi savivaldybės, dvi specialybės) eilutės
#   buvo surikiuotos nuo anksčiausio laiko. Telefone lentelė platesnė už ekraną: matyti tik pirmas stulpelis,
#   kiti – braukiant į šoną. Paspaudus įstaigos pavadinimą, po juo atsiveria jos gydytojų eilutės.
# - Skaičius atveria laikus: kalendorių (pažymėta pirmoji diena, kai yra laisvų laikų; kitos tokios dienos –
#   juodais skaičiais, likusios pilkos; virš jo – rodyklės į kitą mėnesį) ir tos dienos laikų lentelę. Jos pirmas
#   stulpelis – „Vizito laikas“, eilutės gale – mygtukas „Registruotis“. Mygtukas nespaustas: registruotis
#   galima tik prisijungus.
# - Prisijungimo langas, matytas neprisijungus: „Prisijungti per iPasas.lt“ arba „Prisijungti per valdžios
#   vartus“; abu siūlo el. bankininkystę, mobilųjį el. parašą ir asmens tapatybės kortelę.
# - Po registracijos vizitas matomas skiltyje „Planuojami vizitai“, ten pat jis atšaukiamas („Atšaukti“). Laisvų
#   laikų nėra – įstaiga jų neįkėlė, reikia kreiptis į ją:
#   https://www.esveikata.lt/duk/duk-isankstine-pacientu-registracija (skaityta 2026-12-24).
# - Registracijos eiga (laikas, „Registruotis“, forma su telefono numeriu, patvirtinimas): instrukcija pacientams,
#   https://www.esveikata.lt/gyventojams/tekstines-instrukcijos (2024-08-23 leidimas). Paskutinio mygtuko žodis
#   dviejose instrukcijose skiriasi, o gyvai jis nematytas, todėl pamokoje jo nėra.
# - Ar vizitui reikia siuntimo, rodo pats sąrašas („Siuntimo poreikis“). Kas siuntimą išrašo, pamoka nesako.
# Paveikslėliai – bendri piešiniai be žodžių (media/shared/services/doctor-*.svg): tie patys failai visoms
# kalboms, o tikro sąrašo su gydytojų pavardėmis į paveikslėlį dėti negalima.
id: 32-book-doctor
status: published
order: 245
group: services
reviewed: 2026-12-24
title: Užsiregistruokite pas gydytoją internetu
summary: Laisvą laiką pas gydytoją rasite per kelias minutes, neskambindami į registratūrą.
minutes: 5
recipe: how-to
level: confident
teaches: [book-doctor]
uses: [confirm-on-phone]
platforms: [android, iphone]
# Vienos šalies faktai: kitos šalies svetainė šias vietas perrašo (docs/LESSONS.md#country-facts).
country:
  short 1: šalies gydytojų registracijos svetainės adresas
  short 5: kur šalies svetainėje matyti užregistruotas vizitas
  step 2 open: šalies gydytojų registracijos svetainė
  step 3 tip: 'pas kurį šeimos gydytoją einama ir kuris sąrašo stulpelis rodo, ar reikia siuntimo'
  step 4 tip: kaip prisijungiama prie šalies svetainės ir kur joje matyti užregistruotas vizitas
short:
  - 'Paspauskite **Atidaryti esveikata.lt**. Prisijungti dar nereikia.'
  - Pasirinkite savivaldybę, parašykite gydytojo specialybę ir spauskite **Ieškoti**.
  - 'Sąrašas platesnis už ekraną: braukite jį į kairę. Paspauskite skaičių eilutės gale.'
  - Pasirinkite dieną ir laiką, tada spauskite **Registruotis** ir prisijunkite.
  - Užregistruotą vizitą rasite skiltyje „Planuojami vizitai“.
open: https://ipr.esveikata.lt
explain:
  diagram: flow
  parts:
    - {show: you, look: blue}
    - {show: calendar, look: amber}
    - {show: building, mark: tick}
  alt: 'Iš kairės į dešinę: jūs, geltonas kalendorius ir pastatas su žalia varnele.'
  lines:
    - Tai ta pati registratūra, tik internete ir be eilės.
    - Pasakote, kur gyvenate ir kokio gydytojo reikia. Jums parodo laisvus laikus.
    - Laiką išsirenkate patys, kad ir vėlai vakare.
steps:
  - title: Pažiūrėkite, ką rodo paieška
    kind: read
    text: Paieška parodys tokias eilutes. Jums reikia šeimos gydytojo, siuntimo neturite. Kuri tinka?
    compare:
      - text: Šeimos gydytojas. Be siuntimo. Anksčiausias laikas – rytoj, 07:00.
        why: Gydytojas tas, siuntimo nereikia, o laikas jau rytoj.
        good: true
      - text: Šeimos gydytojas. Be siuntimo. Anksčiausias laikas – po trijų savaičių.
        why: Gydytojas tinka, bet laukti ilgai. Pirmiausia pažiūrėkite kitas eilutes.
        good: false
      - text: Gydytojas kardiologas. Su siuntimu. Anksčiausias laikas – rytoj, 09:00.
        why: Tai kitas gydytojas. Be to, šiam vizitui reikia siuntimo, o jo neturite.
        good: false
  - title: Raskite laisvus laikus
    kind: do
    open: {url: https://ipr.esveikata.lt, label: esveikata.lt, name: esveikata.lt}
    text: Svetainėje esveikata.lt ieškokite laiko pas šeimos gydytoją. Prisijungti dar nereikia.
    there: Ten pasirinkite savivaldybę (1), parašykite „šeimos“ ir pasirinkite (2), tada **Ieškoti** (3).
    image:
      src: media/shared/services/doctor-search.svg
      alt: 'Registracijos svetainė telefone, dešinėje padidinta paieškos forma. 1 – pirmasis laukelis. 2 – ketvirtasis laukelis su raidėmis ir pasiūlyta eilutė po juo. 3 – mygtukas su didinamuoju stiklu.'
      marked: [Ieškoti]
    tip: Savivaldybių sąrašas ilgas, todėl parašykite savo miesto ar rajono pavadinimo pradžią. Reikia kito gydytojo? Parašykite jo specialybės dalį, pavyzdžiui, „kardio“.
  - title: Peržiūrėkite sąrašą
    kind: do
    text: Palaukite, kol atsiras sąrašas, ir braukite jį į kairę (1). Matysite anksčiausią laiką (2). Savo poliklinikos eilutės gale paspauskite mėlyną skaičių (3).
    image:
      src: media/shared/services/doctor-list.svg
      alt: 'Svetainė telefone: 1 – pirštas braukia įstaigų sąrašą į kairę. Dešinėje padidintas pastumtas sąrašas: 2 – pirmos eilutės data ir laikas, 12-17 07:00, 3 – mėlynas skaičius 12 tos eilutės gale.'
    tip: Šeimos gydytoją rinkitės poliklinikoje, prie kurios esate prisirašę. Stulpelis „Siuntimo poreikis“ rodo, ar reikia siuntimo. Sąrašas tuščias? Skambinkite į registratūrą.
  - title: Reikia vizito? Užsiregistruokite
    kind: do
    text: Kalendoriuje pažymėta pirmoji laisva diena (1). Laikų sąrašą braukite į kairę (2) ir savo laiko eilutėje spauskite **Registruotis** (3).
    image:
      src: media/shared/services/doctor-time.svg
      alt: 'Svetainė telefone: 1 – kalendoriuje pažymėta diena, 2 – pirštas braukia laikų sąrašą į kairę. Dešinėje padidintas pastumtas sąrašas: 3 – tamsus mygtukas antros eilutės gale.'
      marked: [Registruotis]
    tip: Vizito dar nereikia? Nesiregistruokite ir grįžkite čia. Registruojantis reikės prisijungti, pavyzdžiui, per banką, ir įrašyti telefono numerį. Vizitą rasite ir atšauksite skiltyje „Planuojami vizitai“.
---
Pamokoje ieškosite laiko pas šeimos gydytoją. Pas kitus gydytojus ieškoma lygiai taip pat.

Paveikslėliuose – bendri piešiniai be užrašų. Tikra svetainė atrodys kiek kitaip, o eiga bus ta pati.
