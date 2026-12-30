---
# Paslaugų pamoka: pasižiūrėti savo elektroninius receptus sveikatos programėlėje. Ne mokinio tekstas.
# Kodėl ši pamoka: popierinių receptų nebėra, todėl žmonės nežino, kiek receptų dar galioja ir iki kada, o vaistinėje
# nerimauja, kad lapelio neturi. 32 pamoka (vizitas pas gydytoją) – kaimynė; prisijungimas telefonu – 29 pamoka.
# Faktai (skaityta 2026-12-26):
# - Programėlė „esveikata“ („Google Play“, „App Store“); prisijungiama per „iPasas.lt“ arba „Elektroninius
#   valdžios vartus“, vėliau – keturių skaitmenų PIN („esveikata“ mobiliosios programėlės naudotojo vadovas v1.1,
#   https://esveikata.lt/bylos/failai/Mobilioji%20program%C4%97l%C4%97/Esveikatos%20naudojo%20vadovas-v1.1.pdf, 1 sk.).
# - Receptai – pradžios ekrano parinktis „Elektroniniai receptai“ (vadovo 5 sk. „Elektroninių receptų“): sąraše trys
#   naujausi galiojantys (skiltis išsiskleidžia vietoje), „Daugiau įrašų“ rodo visus; tik ten filtrai „galiojantys“,
#   „įsigyti“, „kiti“; kortelėje – veiklioji medžiaga, forma, galiojimo laikas, „Visa informacija“. Pirmą kartą –
#   „Sutinku“ ir keturių skaitmenų PIN kodas (1 sk.).
# - Vaistinėje receptą randa vaistininkas pagal asmens dokumentą: „tereikia turėti asmens tapatybę liudijantį dokumentą“
#   (vaistininkė, paninfo.lt, 2017-09-07).
# - Išskleistoje skiltyje rodomi tik galiojantys receptai: vaisto ten nėra – galiojančio recepto jam nėra.
# Prisijungus ekranų niekas nematė (reikia tikro asmens), todėl žingsniai remiasi vadovu, o piešiniai – bendri.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/health/, prisijungimas –
# media/shared/services/login-choose.svg iš 32 pamokos).
id: 133-e-prescriptions
status: published
order: 373
group: services
reviewed: 2026-12-26
unverified: "Žodžiai – iš „esveikata“ programėlės naudotojo vadovo; prisijungus ekranų niekas nematė"
title: Pasižiūrėkite savo elektroninius receptus
summary: Kiek receptų dar galioja ir iki kada? Tai rodo sveikatos programėlė – užtenka prisijungti.
minutes: 4
recipe: how-to
level: confident
teaches: [e-prescriptions]
uses: [confirm-on-phone]
platforms: [android, iphone]
# Vienos šalies faktai: kitos šalies svetainė šias vietas perrašo (docs/LESSONS.md#country-facts).
country:
  short 1: šalies sveikatos programėlės pavadinimas
  short 2: kaip prisijungiama prie šalies sveikatos programėlės
  short 3: kaip programėlėje vadinasi receptų skiltis
  step 1 tip: ką vaistinėje parodyti, kad receptą rastų
  step 2 tip: šalies sveikatos programėlė ir prisijungimo būdai
  step 3 tip: kaip programėlėje vadinasi receptų skiltis
  step 4 tip: kaip programėlėje vadinasi visų receptų mygtukas ir filtrai
short:
  - Įdiekite programėlę „esveikata“.
  - Prisijunkite per portalą „Elektroniniai valdžios vartai“ – taip pat, kaip prie banko.
  - Pradžios ekrane paspauskite „Elektroniniai receptai“.
  - Skiltyje matysite vaisto veikliąją medžiagą ir iki kada receptas galioja.
steps:
  - title: Receptas – ne lapelyje, o sistemoje
    kind: read
    text: |
      Gydytojas receptą įrašo į sistemą. Vaistinė jį ten randa pati, o jūs savo receptus matote programėlėje.
    compare:
      - text: Vaistinėje rodyti popierinį lapelį
        why: Nebūtina. Receptas jau sistemoje.
        good: false
      - text: Programėlėje pažiūrėti, kas dar galioja
        why: Tinka. Prieš eidami žinosite, ar receptas dar galioja.
        good: true
    tip: Vaistinėje užtenka parodyti asmens tapatybės kortelę ar pasą – vaistininkas receptą ras pats.
  - title: Prisijunkite
    kind: do
    away: true
    sensitive: true
    text: Atidarykite sveikatos programėlę ir pasirinkite prisijungimą telefonu (1). Sutikrinkite kodą (2) ir patvirtinkite.
    image:
      src: media/shared/services/login-choose.svg
      alt: 'Du puslapiai. Kairiajame – trys prisijungimo būdai; vidurinis, su telefonu, apibrėžtas ir pažymėtas 1. Dešiniajame apibrėžtas kodas 4827, pažymėtas 2.'
    tip: Programėlę „esveikata“ rasite parduotuvėje „Google Play“ ar „App Store“ (34 pamoka). Prisijungiama per portalą „Elektroniniai valdžios vartai“ (29 pamoka). Pirmą kartą paspauskite „Sutinku“ ir sugalvokite keturių skaitmenų PIN kodą.
  - title: Raskite receptus
    kind: do
    away: true
    sensitive: true
    text: Pradžios ekrane paspauskite receptų skiltį (1) – ji išsiskleis.
    image:
      src: media/shared/health/rx-home.svg
      alt: 'Telefone sveikatos programėlės pradžios ekranas – skilčių sąrašas. 1 – apibrėžta receptų eilutė.'
    tip: Programėlėje „esveikata“ ji vadinasi „Elektroniniai receptai“.
  - title: Pažiūrėkite, kas galioja
    kind: do
    away: true
    sensitive: true
    text: Skiltyje matysite naujausius galiojančius receptus. Kiekviename parašyta vaisto veiklioji medžiaga ir iki kada receptas galioja (1). Visus receptus pamatysite paspaudę mygtuką apačioje (2).
    image:
      src: media/shared/health/rx-list.svg
      alt: 'Telefone išskleista receptų skiltis su trimis receptais; pirmasis receptas šalia parodytas padidintas. 1 – jame apibrėžta eilutė su kalendoriaus ženklu. 2 – telefone apačioje apibrėžtas mygtukas.'
    tip: Programėlėje „esveikata“ šis mygtukas vadinasi „Daugiau įrašų“. Ten galite rinktis, kuriuos receptus rodyti – galiojančius, įsigytus ar kitus. Veiklioji medžiaga parašyta ir ant vaisto dėžutės.
---
Receptas baigia galioti, o vaisto dar reikia? Kreipkitės į savo gydytoją. Prisijungimo kodų niekam nesakykite, net jei skambina „iš sveikatos sistemos“.
