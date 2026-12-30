---
# Saugumo pamoka: nemokamas draudimas suteikti vartojimo kreditą jūsų vardu („STOP vartojimo kreditams“). Ne mokinio
#   tekstas.
# Kodėl ši pamoka: pavogę asmens duomenis ar dokumento nuotrauką, sukčiai bando paimti greitąjį kreditą kito žmogaus
#   vardu. Lietuvoje kiekvienas gali nemokamai įsirašyti į Lietuvos banko sąrašą, kurį kreditoriai privalo patikrinti.
#   Pamoka parodo, kaip įsirašyti internetu ir kaip išsibraukti, prireikus paskolos.
# Faktai (skaityta 2026-12-28):
# - Lietuvos bankas, „STOP vartojimo kreditams“ (https://www.lb.lt/lt/stop-vartojimo-kreditams, atnaujinta
#   2024-09-17): į sąrašą įrašytam asmeniui negali būti suteiktas vartojimo kreditas (taip pat lizingas ir kredito
#   kortelė); būsto kreditui sąrašo tikrinti nereikia; jau sudarytoms sutartims įtakos nėra; sąrašas galioja tik
#   Lietuvoje; įsirašyti ir išsibraukti nemokama; išsibraukti galima bet kada tuo pačiu būdu; nenurodžius laikotarpio,
#   įrašoma 2 metams; kredito istorijai įtakos neturi. Būdai: internetu per elektroninius valdžios vartus
#   (https://bvartai.lb.lt/banklink/avk), atvykus į Totorių g. 4, Vilniuje, registruotu laišku arba el. paštu.
# - Lietuvos bankas, 2024-06-10 naujiena apie sukčius, imančius kreditus kitų vardu: „Paprasčiausias būdas įsirašyti
#   į šį sąrašą – elektroniniu būdu prisijungus per elektroninius valdžios vartus.“
# - Visa tai – šalies faktai (country:). Ekranų po prisijungimo niekas nematė, todėl piešiniai bendri.
# Paveikslėliai: nauji piešiniai be žodžių media/shared/creditstop/; prisijungimo piešinys bendras su 135 ir 32
#   pamokomis (media/shared/services/login-choose.svg), su 135 pamokos alt.
# Šalia: 29 (prisijungimas telefonu), 283 („saugi sąskaita“), 318 (svetimi pinigai per jūsų sąskaitą).
id: 404-loan-ban
status: published
unverified: "ekranų po prisijungimo prie elektroninių valdžios vartų niekas nematė: žingsniai aprašyti pagal Lietuvos banko puslapį"
order: 673
group: safe
reviewed: 2026-12-28
title: Neketinate skolintis? Neleiskite niekam paimti paskolos jūsų vardu
summary: Įsirašę į specialų sąrašą, apsisaugosite nuo sukčių, kurie bandytų paimti paskolą jūsų vardu. Prireikus paskolos, iš sąrašo išsibrauksite.
minutes: 4
recipe: stay-safe
level: confident
teaches: [loan-ban]
uses: [confirm-on-phone]
skills: {loan-ban: Uždrausti paskolas savo vardu}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Įsirašę į specialų sąrašą, apsisaugosite nuo paskolų, kurias sukčiai bandytų paimti jūsų vardu.
  - Lietuvoje toks sąrašas vadinamas „STOP vartojimo kreditams“, įsirašyti į jį galima nemokamai.
  - Įsirašykite internetu – prisijunkite taip, kaip prie banko.
  - Prireikus paskolos, išsibraukite tuo pačiu būdu.
country:
  short 2: 'what the register is called in Lithuania ("STOP vartojimo kreditams") and that signing up is free'
  step 1 tip: 'who keeps the register in Lithuania (the Bank of Lithuania), which loans it covers and which it does not (housing loans)'
  step 3 open: 'the Bank of Lithuania page about the register'
  step 3 tip: 'how to sign in from that page in Lithuania (the e-government gateway link) and the other ways to sign up (in person in Vilnius, by post)'
  step 4 tip: 'how long you stay on the register in Lithuania when you give no period (2 years)'
  step 5 tip: 'that leaving the register in Lithuania is free and possible at any time, and that it does not affect your credit history'
steps:
  - title: Kaip tai veikia?
    kind: read
    text: Turėdami jūsų asmens duomenis, sukčiai gali bandyti paimti paskolą jūsų vardu. Įsirašę į specialų sąrašą (1), užkirsite tam kelią – kreditorius, patikrinęs sąrašą, paskolos neduos (2).
    image:
      src: media/shared/creditstop/what.svg
      alt: 'Kairėje – žmonių sąrašas. 1 – apibrėžta eilutė su nuotrauka ir spyna. Rodyklė į dešinę. Dešinėje – telefonas su suma 1000. 2 – apibrėžtas rausvas pranešimas su raudonu kryželiu.'
    tip: Lietuvoje sąrašą tvarko Lietuvos bankas. Sąrašas galioja vartojimo kreditams, lizingui ir kredito kortelėms, bet ne būsto paskoloms.
  - title: Ką daryti?
    kind: read
    text: |
      Pametėte piniginę su asmens dokumentu. Paskolų imti neketinate.
    compare:
      - text: Nieko nedaryti – gal dokumentu niekas nepasinaudos
        good: false
        why: Turėdami jūsų duomenis, sukčiai gali bandyti paimti paskolą. Sužinotumėte tik tada, kai reikėtų ją grąžinti.
      - text: Pranešti, kad dokumentas pamestas, ir įsirašyti į sąrašą
        good: true
        why: Tinka. Paskolos jūsų vardu niekas negaus.
  - title: Prisijunkite
    kind: do
    sensitive: true
    open: {url: https://www.lb.lt/lt/stop-vartojimo-kreditams, label: lb.lt, name: lb.lt}
    text: Atsidarys puslapis apie sąrašą. Jame pasirinkite įsirašymą internetu.
    there: Ten prisijunkite telefonu (1), sutikrinkite kodą (2) ir patvirtinkite.
    image:
      src: media/shared/services/login-choose.svg
      alt: 'Du puslapiai. Kairiajame – trys prisijungimo būdai; vidurinis, su telefonu, apibrėžtas ir pažymėtas 1. Dešiniajame apibrėžtas kodas 4827, pažymėtas 2.'
    tip: Lietuvos banko puslapyje paspauskite nuorodą „elektroninius valdžios vartus“. Įsirašyti galima ir atvykus į Lietuvos banką Vilniuje arba nusiuntus prašymą paštu.
  - title: Pateikite prašymą
    kind: do
    away: true
    sensitive: true
    text: Užpildykite prašymą (1) ir pateikite jį (2).
    image:
      src: media/shared/creditstop/form.svg
      alt: 'Svetainė naršyklėje. 1 – apibrėžta forma: du laukeliai, išskleidžiamas laukelis su skaičiumi 2 ir pažymėtas langelis. 2 – apibrėžtas mėlynas mygtukas. Dešinėje – didelis spynos ženklas.'
    tip: Galite nurodyti, kiek laiko būsite sąraše. Nenurodę būsite sąraše 2 metus.
  - title: Prireikus paskolos
    kind: read
    text: |
      Kol esate sąraše, vartojimo paskolos negausite ir jūs patys. Prireikus jos, išsibraukite iš sąrašo tuo pačiu būdu.
    tip: Išsibraukti galima bet kada ir nemokamai. Sąrašas kredito istorijai įtakos neturi.
---
Įtariate, kad paskola jūsų vardu jau paimta? Nedelsdami praneškite kreditoriui ir policijai.

Kaip prisijungti naudojant „Smart-ID“, rodo [prisijungimo prie banko pamoka](lesson:29-confirm-on-phone).
