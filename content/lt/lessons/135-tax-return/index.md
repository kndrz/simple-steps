---
# Paslaugų pamoka: patikrinti ir pateikti metinę pajamų deklaraciją, kurią mokesčių inspekcija paruošė pati. Ne mokinio tekstas.
# Kodėl ši pamoka: kasmet pavasarį daug žmonių bijo deklaracijos, moka už pagalbą arba nepasiima permokos, nors
# VMI didžiąją dalį užpildo pati. Prisijungimas telefonu – 29 pamoka; sukčių laiškai – 12 pamoka.
# Faktai (skaityta 2026-12-26):
# - Daugeliui gyventojų VMI paruošia preliminarią GPM311 deklaraciją; dažnai užtenka prisijungti ir pateikti;
#   deklaruoti ir sumokėti – iki gegužės pradžios; laiku deklaravusiems permoka grąžinama iki liepos 31 d.
#   (VMI, https://www.vmi.lt/evmi/deklaracia-pro-dohodi).
# - Deklaruojama EDS, https://deklaravimas.vmi.lt; meniu „Deklaravimas“ › „Pildyti formą“; vedlys tikrina klaidas;
#   „Peržiūrėti prieš pateikiant“ (VMI GPM311 DUK), „Pateikti deklaraciją“, po to „Atsisiųsti PDF“; pateiktos – „Deklaravimas“ ›
#   „Pateikti dokumentai ir formos“; nebaigta forma lieka juodraštis („Tęsti pildymą“)
#   (EDS pagalba „Deklaracijos pildymas, tikslinimas, teikimas“, deklaravimas.vmi.lt).
# Prisijungus ekranų niekas nematė, deklaracijos niekas nepateikė, todėl piešiniai bendri.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/tax/; prisijungimas –
# media/shared/services/login-choose.svg iš 32 pamokos).
id: 135-tax-return
status: published
order: 375
group: services
reviewed: 2026-12-26
unverified: "„Deklaravimas“ › „Pildyti formą“, „Peržiūrėti prieš pateikiant“ ir „Pateikti dokumentai ir formos“ – iš EDS pagalbos ir VMI DUK; pateikimo mygtuko pavadinimas nepatikrintas, prisijungus ekranų niekas nematė"
title: Patikrinkite ir pateikite pajamų deklaraciją
summary: Mokesčių inspekcija deklaraciją dažnai užpildo pati. Jums lieka patikrinti skaičius ir paspausti vieną mygtuką.
minutes: 6
recipe: how-to
level: confident
teaches: [tax-return]
uses: [confirm-on-phone]
platforms: [windows, mac, chromebook]
# Vienos šalies faktai: kitos šalies svetainė šias vietas perrašo (docs/LESSONS.md#country-facts).
country:
  short 1: šalies deklaravimo svetainės adresas ir prisijungimas
  step 1 open: šalies deklaravimo svetainė
  short 2: kaip svetainėje vadinasi formos pildymas
  short 4: kaip vadinasi pateikimo mygtukas
  step 1 tip: šalies deklaravimo svetainė ir prisijungimo būdai
  step 2 tip: kaip svetainėje vadinasi meniu ir forma
  step 3 tip: kur šalyje paklausti apie deklaraciją
  step 4 tip: kaip vadinasi peržiūros mygtukas, iki kada primokėti ir kada grąžinama permoka
  step 5 tip: kaip vadinasi pateikimo mygtukas ir kur rasti pateiktas deklaracijas
short:
  - Paspauskite **Atidaryti deklaravimas.vmi.lt** ir prisijunkite taip pat, kaip prie banko.
  - Meniu „Deklaravimas“ paspauskite „Pildyti formą“.
  - Palyginkite įrašytas pajamas su savo dokumentais.
  - Viskas teisinga? Spauskite „Pateikti deklaraciją“.
open: {url: https://deklaravimas.vmi.lt, label: deklaravimas.vmi.lt}
steps:
  - title: Prisijunkite
    kind: do
    open: {url: https://deklaravimas.vmi.lt, label: deklaravimas.vmi.lt, name: deklaravimas.vmi.lt}
    sensitive: true
    text: Paspauskite **Atidaryti deklaravimas.vmi.lt**, tada „Prisijungti“. Pasirinkite prisijungimą telefonu (1). Sutikrinkite kodą (2) ir patvirtinkite.
    image:
      src: media/shared/services/login-choose.svg
      alt: 'Du puslapiai. Kairiajame – trys prisijungimo būdai; vidurinis, su telefonu, apibrėžtas ir pažymėtas 1. Dešiniajame apibrėžtas kodas 4827, pažymėtas 2.'
      unmarked: {Atidaryti deklaravimas.vmi.lt: earlier}
    tip: Prisijungiama per portalą „Elektroniniai valdžios vartai“, per banką ar mobiliuoju parašu (29 pamoka). Pirmą kartą svetainėje gali būti prašoma sutikti su taisyklėmis – sutikite.
  - title: Atidarykite deklaraciją
    kind: do
    away: true
    sensitive: true
    text: Viršuje atidarykite deklaravimo meniu (1). Paspauskite pirmąją eilutę – formos pildymą (2). Tada pasirinkite metinę pajamų deklaraciją.
    image:
      src: media/shared/tax/tax-menu.svg
      alt: 'Svetainė naršyklėje. 1 – viršuje apibrėžtas antrasis meniu punktas su rodykle žemyn. 2 – po juo atsidariusiame sąraše apibrėžta pirmoji eilutė.'
    tip: VMI svetainėje meniu vadinasi „Deklaravimas“, eilutė – „Pildyti formą“. Pajamų deklaracijos kodas – GPM311.
  - title: Patikrinkite skaičius
    kind: do
    away: true
    sensitive: true
    text: Laukeliuose jau įrašytos jūsų pajamos (1). Palyginkite jas su savo dokumentais. Ko trūksta, įrašykite arba paklauskite mokesčių inspekcijos. Patikrinkite ir banko sąskaitos numerį – į tą sąskaitą grąžinama permoka.
    image:
      src: media/shared/tax/tax-check.svg
      alt: 'Forma naršyklėje su trimis laukeliais, juose skaičiai. 1 – apibrėžtas pirmasis laukelis su 8 400,00. Šalia – popieriaus lapas su tuo pačiu skaičiumi.'
    tip: Skaičių nesuprantate? Prieš pateikdami paklauskite VMI – telefono numeris ir klausimų forma yra VMI svetainėje.
  - title: Pažiūrėkite, kiek mokėti ar gauti
    kind: do
    away: true
    sensitive: true
    text: Paspauskite peržiūros mygtuką. Svetainė parodo sumą (1). Prie jos parašyta, ar ją grąžins, ar reikia primokėti.
    image:
      src: media/shared/tax/tax-result.svg
      alt: 'Santrauka naršyklėje. 1 – apibrėžta didelė suma 145,00. Dešinėje – rodyklė žemyn, apačioje – tamsus ir šviesus mygtukai.'
    tip: VMI vedlyje mygtukas vadinasi „Peržiūrėti prieš pateikiant“. Primokėti reikia iki gegužės pradžios (tiksli data – VMI svetainėje). Laiku deklaravusiems permoka grąžinama iki liepos 31 dienos.
  - title: Pateikite
    kind: do
    away: true
    sensitive: true
    text: Kai viskas teisinga, paspauskite pateikimo mygtuką (1). Svetainė parodo pranešimą, kad deklaracija pateikta (2).
    image:
      src: media/shared/tax/tax-submit.svg
      alt: 'Du puslapiai. Kairiajame apačioje apibrėžtas tamsus mygtukas, pažymėtas 1. Dešiniajame – žalia varnelė, pažymėta 2, po ja mygtukas su rodykle žemyn.'
    tip: Dar abejojate? Nespauskite – neužbaigta deklaracija niekur nedings. VMI svetainėje mygtukas vadinasi „Pateikti deklaraciją“. Pateiktas deklaracijas rasite meniu „Deklaravimas“ › „Pateikti dokumentai ir formos“.
---
Mokesčių inspekcija nesiunčia nuorodų „atsiimti permoką“ ir neprašo prisijungimo kodų. Tokį laišką ar SMS ištrinkite.
