---
# Temos „Paslaugos ir dokumentai“ pirma pamoka: prisijungimas prie banko ar valstybės paslaugos, patvirtinamas
# programėle telefone. Ne mokinio tekstas.
# Faktai patikrinti 2026-12-23, visi perskaityti smart-id.com puslapiuose:
# - PIN1 – bent 4 skaitmenys, prisijungti prie e. paslaugų; PIN2 – bent 5 skaitmenys, pasirašyti dokumentus ar
#   patvirtinti operacijas, pvz., banko pavedimus: https://www.smart-id.com/about-smart-id/ ir
#   https://www.smart-id.com/lt/sauga/pin-kodai/ („PIN1 leidžia prisijungti …“, „PIN2 reikalingas norint patvirtinti
#   operacijas – banko pavedimus, … pasirašyti dokumentus“).
# - Prieš vedant PIN: „Make sure that the e-service name and verification code match in the notification and
#   e-service“ (about-smart-id); „Visada patikrinkite paslaugos pavadinimą ir veiksmų aprašymą, rodomą Smart-ID
#   programėlėje“ (https://www.smart-id.com/lt/pagalba/duk/smart-id-naujos-funkcijos/ar-kas-nors-gali-sukciauti-naudodamas-qr-koda/).
#   Kodą svetainė vadina ir patvirtinimo, ir kontroliniu kodu („3 kontroliniai kodai“); kai kurios paslaugos prašo
#   pasirinkti vieną iš trijų: https://www.smart-id.com/lt/pagalba/duk/smart-id-programeles-naudojimas/kodel-kartais-matau-viena-patvirtinimo-koda-o-kartais-tris/
# - Prašymas, kurio nepradėjote: „jo neveskite, o spustelėkite „Atšaukti“ (apačioje kairėje)“, užklausos pačios
#   pasibaigia po kelių minučių: https://www.smart-id.com/lt/pagalba/duk/pin-kodai/smart-id-praso-ivesti-pin-koda-neinicijavus-patvirtinimo-proceso/
# - Tris kartus neteisingai įvestas PIN užblokuojamas, iš pradžių laikinai: https://www.smart-id.com/lt/sauga/pin-kodai/
# - QR kodas („Smart-ID+“): kompiuterio ekrane rodomas QR kodas, jis nuskaitomas pačia „Smart-ID“ programėle
#   (mygtukas jos pradžios ekrane), tada PIN1; tame pačiame telefone programėlė atsidaro pati; veikia tik ten, kur
#   paslaugos teikėjas tai įjungė: https://www.smart-id.com/lt/ (skiltis „QR kodas“) ir
#   https://www.smart-id.com/lt/pagalba/duk/smart-id-naujos-funkcijos/ (puslapiai apie QR kodą).
# - Kodėl ši pamoka: 2025 m. vasaros Lietuvos banko apklausoje 32 proc. gyventojų patarimo ėjo į banko skyrių,
#   dažniausiai – dėl prisijungimo prie interneto ar mobiliosios bankininkystės:
#   https://www.lb.lt/lt/naujienos/mokejimo-iprociu-apklausa-lietuvos-gyventojai-labiausiai-vertina-paslaugu-prieinamuma-isbando-skaitmenines-naujoves
# Ekranas nupieštas pagal smart-id.com paveikslėlį (qr-step-3): paslaugos pavadinimas viršuje, eilutė „ką
# tvirtinate“, kodo apskritimai, apvalūs klavišai, „Atšaukti“ apačioje kairėje. Banko mygtukų žodžių pamoka
# nemini: kiekvienas bankas juos rašo savaip. Visi paveikslėliai – piešiniai be žodžių (media/shared/services/).
id: 29-confirm-on-phone
status: published
order: 29
group: services
reviewed: 2026-12-23
title: 'Prisijunkite prie banko: patvirtinkite telefonu'
summary: Bankas ar valstybės paslauga prašo patvirtinti telefone. Kuris „Smart-ID“ kodas kam skirtas ir ką perskaityti prieš jį įvedant.
minutes: 8
recipe: how-to
level: everyday
teaches: [confirm-on-phone]
short:
  - Programėlė telefone turi du kodus. „Smart-ID“ programėlėje tai PIN1 ir PIN2.
  - Banko puslapyje ar programėlėje pasirinkite prisijungimą su programėle telefone. Pradėkite visada patys.
  - Telefone perskaitykite, kas prašo ir ko. Kontrolinis kodas turi būti toks pat kaip banko puslapyje.
  - Prisijungiate – veskite PIN1. Mokate ar pasirašote dokumentą – PIN2.
  - Prašymas atėjo, nors patys nieko nepradėjote? Kodo neveskite, spauskite **Atšaukti**.
explain:
  diagram: what-goes-where
  rows:
    - {thing: {show: key, look: amber}, place: door-open}
    - {thing: {show: pen-line, look: blue}, place: file-text}
  alt: 'Dvi eilutės. Viršuje: geltonas raktas ir rodyklė į atviras duris. Apačioje: mėlynas rašiklis ir rodyklė į dokumentą.'
  lines:
    - Pirmasis kodas – kaip durų raktas. Juo įeinate.
    - Antrasis kodas – kaip jūsų parašas. Juo patvirtinate mokėjimą ar dokumentą.
    - Ir raktą, ir parašą naudojate tik tada, kai patys ko nors norite.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  summary: the app Smart-ID
  short 1: Smart-ID and the names of its two codes, PIN1 and PIN2
  short 4: PIN1 and PIN2
  step 1 tip: 'Smart-ID: the names of the codes and how long each is'
  step 3 tip: 'Smart-ID: what the bank may ask for, and where the app scans a QR code'
  step 4 tip: 'Smart-ID: three codes to choose from, and a request after a QR code'
  step 5 tip: 'Smart-ID: a code typed wrong three times, a request that ends by itself'
steps:
  - title: Du kodai – du darbai
    kind: read
    text: |
      Programėlė telefone turi du kodus. Juos susigalvojote patys, kai ją įsidiegėte.

      1. Pirmasis kodas – prisijungti.
      2. Antrasis kodas – patvirtinti mokėjimą ar pasirašyti dokumentą.
    image:
      src: media/shared/services/two-codes.svg
      alt: Du telefonai. Kairiajame – įėjimo ženklas su rodykle ir keturi apskritimai kodui, pažymėti 1. Dešiniajame – pasirašytas lapas, mokėjimo kortelė ir penki apskritimai, pažymėti 2.
    tip: „Smart-ID“ programėlėje jie vadinasi PIN1 ir PIN2. PIN1 turi bent 4 skaitmenis, PIN2 – bent 5.
  - title: 'Pasipraktikuokite: prašymas telefone'
    kind: do
    text: |
      Išbandykite iš karto, prašymo kopijoje. Tikro kodo čia nereikia.

      Toliau – tikras prisijungimas prie jūsų banko.
  - title: Prisijungti pradėkite patys
    kind: do
    away: true
    text: |
      Dabar tikrai. Atsidarykite savo banko programėlę ar puslapį, kaip visada. Pasirinkite prisijungimą su programėle telefone (1). Puslapis parodo kontrolinį kodą (2).

      Vietoj jo – kvadratinis QR kodas? Programėle telefone nuskaitykite jį.
    image:
      src: media/shared/services/login-choose.svg
      alt: Du banko puslapiai. Kairiajame – trys prisijungimo būdai; vidurinis, su telefonu, apibrėžtas ir pažymėtas 1. Dešiniajame apibrėžtas kodas 4827, pažymėtas 2, šalia jo – kvadratinis QR kodas.
    tip: Lietuvoje šis būdas vadinasi „Smart-ID“. Bankas gali paprašyti naudotojo vardo ar asmens kodo. QR kodą nuskaitykite pačia „Smart-ID“ programėle – mygtukas yra jos pradžios ekrane.
  - title: Perskaitykite, ką rodo telefonas
    kind: do
    away: true
    text: |
      Telefone atsidaro programėlė su prašymu. Kodo dar neveskite. Pirmiausia perskaitykite:

      1. Kas prašo. Tai jūsų bankas.
      2. Kontrolinis kodas. Jis toks pat kaip banko puslapyje.
    image:
      src: media/shared/services/request-read.svg
      alt: Kairėje – banko puslapis su kodu 4827. Dešinėje – telefonas. Jo viršuje apibrėžtas banko ženklas ir pavadinimas, pažymėti 1. Žemiau apibrėžtas toks pat kodas 4827, pažymėtas 2.
    tip: „Smart-ID“ kartais parodo tris kodus – paspauskite tą, kurį matote banko puslapyje. Nuskaičius QR kodą, pakanka perskaityti paslaugos pavadinimą ir ko ji prašo.
  - title: Įveskite pirmąjį kodą
    kind: do
    away: true
    text: |
      Viskas sutampa? Įveskite pirmąjį kodą (1). Banko puslapis atsidaro pats. Jūs prisijungėte.
    image:
      src: media/shared/services/code-first.svg
      alt: Telefonas su kodo ekranu, jo apatinė dalis padidinta. Viršuje apibrėžti keturi apskritimai kodui, pažymėti 1. Apačioje kairėje apibrėžtas atšaukimo mygtukas, pažymėtas 2.
      marked: [Atšaukti]
    tip: „Smart-ID“ kodą, tris kartus įvestą neteisingai, laikinai užblokuoja. Prašymas, kurio nei patvirtinote, nei atšaukėte, po kelių minučių dingsta pats.
    warning: Prašymas atėjo, nors patys nieko nepradėjote? Kodo neveskite. Spauskite **Atšaukti** (2).
  - title: Mokate? Tada – antrasis kodas
    kind: read
    text: |
      Kai pervedate pinigus ar pasirašote dokumentą, telefonas paprašo antrojo kodo.

      Pirmiausia perskaitykite, ką tvirtinate (1). Tai jūsų mokėjimas? Įveskite antrąjį kodą (2).
    image:
      src: media/shared/services/code-second.svg
      alt: Telefonas su mokėjimo prašymu, jo viršutinė dalis padidinta. Apibrėžtos eilutės apie gavėją ir mokėjimą, pažymėtos 1. Žemiau apibrėžti penki apskritimai kodui, pažymėti 2.
---
Šiai pamokai reikia programėlės, kuria telefone tvirtinate prisijungimą. Dar jos neturite? Įsidiegti padės jūsų bankas.
