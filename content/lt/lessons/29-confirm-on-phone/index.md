---
# Temos „Paslaugos ir dokumentai“ pamoka: prisijungimas prie banko ir mokėjimas, patvirtinami „Smart-ID“.
# Ne mokinio tekstas.
# Faktai patikrinti 2026-12-24, perskaityti smart-id.com puslapiuose:
# - PIN1 – prisijungti prie e. paslaugų ir internetinės bankininkystės; PIN2 – patvirtinti operacijas (banko
#   pavedimus), pasirašyti dokumentus; jų „NIEKADA“ neprašo nei bankas, nei paslaugų teikėjai, nei valstybės
#   įstaigos; tris kartus neteisingai įvestas PIN užblokuojamas, iš pradžių laikinai:
#   https://www.smart-id.com/lt/sauga/pin-kodai/
# - PIN1 – bent 4 skaitmenys, PIN2 – bent 5; „Make sure that the e-service name and verification code match in the
#   notification and e-service and enter your PIN1 code“: https://www.smart-id.com/about-smart-id/
# - „Visada patikrinkite paslaugos pavadinimą ir veiksmų aprašymą, rodomą Smart-ID programėlėje“, „Jei kažkas
#   atrodo neįprasta arba nesuprantama, atšaukite užklausą“:
#   https://www.smart-id.com/lt/pagalba/duk/smart-id-naujos-funkcijos/ar-kas-nors-gali-sukciauti-naudodamas-qr-koda/
# - Prašymas, kurio nepradėjote: „Neveskite PIN kodo, jei nepateikėte užklausos!“, „spustelėkite „Atšaukti“
#   (apačioje kairėje)“; užklausos pačios pasibaigia po kelių minučių:
#   https://www.smart-id.com/lt/pagalba/duk/pin-kodai/smart-id-praso-ivesti-pin-koda-neinicijavus-patvirtinimo-proceso/
# - Trys kodai – tik kai kuriose e. paslaugose: „„Smart-ID“ programėlėje reikės pasirinkti iš trijų skirtingų
#   patvirtinimo kodų“, „pasirinkti tik vieną teisingą kodą paspaudus jį prieš įvedant reikiamą PIN kodą“. Todėl
#   3 žingsnis sako „palyginkite kodus“, o trys kodai – jo patarime:
#   https://www.smart-id.com/lt/pagalba/duk/smart-id-programeles-naudojimas/kodel-kartais-matau-viena-patvirtinimo-koda-o-kartais-tris/
# - Kodėl ši pamoka: 2025 m. vasaros Lietuvos banko apklausoje 32 proc. gyventojų patarimo ėjo į banko skyrių,
#   dažniausiai – dėl prisijungimo prie interneto ar mobiliosios bankininkystės:
#   https://www.lb.lt/lt/naujienos/mokejimo-iprociu-apklausa-lietuvos-gyventojai-labiausiai-vertina-paslaugu-prieinamuma-isbando-skaitmenines-naujoves
# - 2026-12-24 perrašyta („See, Do, Your own, Test“): 6 žingsniai (read, do su „Try it“, do, do, do, read) → 3:
#   read, read, do. Du prašymai – 1 žingsnio kortelės, PIN1 ir PIN2 – 2 žingsnis, tikras prisijungimas – vienas 3
#   žingsnis, perskaitomas iki galo prieš pradedant (prašymas laukia tik kelias minutes). 1 ir 2 žingsniai – read,
#   ne spot: spot žingsniui reikia paveikslėlio (taisyklė kind), o kortelės ar pavyzdys ir paveikslėlis viename
#   žingsnyje negali būti (taisyklė example). 3 žingsnio piešinys – code-first.svg (1 – PIN1 apskritimai,
#   2 – „Atšaukti“), ne two-codes.svg: jo 2 (PIN2) šiame žingsnyje nevedamas, o „Atšaukti“ jame nepažymėtas.
# - 2026-12-24, po peržiūros prieš sujungimą: 3 žingsnio įspėjimo nebėra, „Atšaukti“ – tekste, prieš PIN1 nebe po jo:
#   „Sutampa – PIN1. Nesutampa ar nieko nepradėjote – Atšaukti“ (smart-id.com: „atšaukite užklausą“, žr. aukščiau).
#   Tekstas sako įrašyti, ko prašo bankas; patarimas – kad naudotojo ID ar asmens kodą rašyti galima tik tikrame banko
#   puslapyje ar programėlėje (bankų prisijungimo forma jų prašo prieš kodą: peržiūros radinys, ne skaityta čia).
# - „Smart-ID“, PIN1 ir PIN2 – programėlės žodžiai, kuriuos žmonės žino. Jie yra ir žingsnių tekste, kortelėse bei
#   pavyzdyje, kurių country: išvardyti negali; angliška pamoka (šablonas) ten rašo bendrais žodžiais.
# - 2026-12-26, po viso projekto peržiūros: „banką atidarykite patys“. Kontrolinis kodas sutampa ir netikrame
#   puslapyje, kuris tarpininkauja tarp žmogaus ir tikro banko, todėl vien palyginti kodus neužtenka. Taisyklė –
#   santraukos 2 eilutėje, 1 žingsnyje (trys dalykai, trečia kortelė: puslapį atidarė nuoroda) ir 3 žingsnio pirmame
#   sakinyje; trečias „Pasitikrinkite“ klausimas – puslapis iš paieškos su tuo pačiu kodu.
# Ekranas nupieštas pagal smart-id.com paveikslėlį: paslaugos pavadinimas viršuje, eilutė „ką tvirtinate“, kodo
# apskritimai, apvalūs klavišai, „Atšaukti“ apačioje kairėje. Banko mygtukų žodžių pamoka nemini: kiekvienas
# bankas juos rašo savaip. Kodai 4827, 7391 ir 5512 išgalvoti. Piešinys be žodžių (media/shared/services/).
id: 29-confirm-on-phone
status: published
order: 29
group: services
reviewed: 2026-12-24
title: 'Prisijunkite prie banko naudodami „Smart-ID“'
summary: Prisijungimą ar mokėjimą banke patvirtinate programėle „Smart-ID“. Sužinosite, kada įrašyti PIN1, kada PIN2, o kada spausti „Atšaukti“.
minutes: 5
recipe: how-to
level: everyday
sensitive: true
teaches: [confirm-on-phone]
short:
  - '„Smart-ID“ turi du kodus: PIN1 – prisijungti, PIN2 – patvirtinti mokėjimą ar pasirašyti dokumentą.'
  - Banką visada atidarykite patys – per jo programėlę arba įrašę adresą, kurį žinote. Ne per nuorodą žinutėje ir ne per reklamą paieškoje.
  - Prieš rašydami PIN1 patikrinkite, ar kontrolinis kodas telefone toks pat kaip banko puslapyje.
  - Prieš rašydami PIN2 perskaitykite, ką tvirtinate ir kokia suma.
  - Prašymas atėjo, nors nieko nepradėjote? Spauskite **Atšaukti**.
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
  title: 'the app people log in to their bank with: Smart-ID'
  summary: Smart-ID and its two codes
  short 1: Smart-ID and the names of its two codes, PIN1 and PIN2
  short 4: PIN2, the code that confirms a payment
  step 3 tip: 'Smart-ID: three codes to choose from, a PIN locked after three wrong tries; a bank login asks for a user ID or personal code'
steps:
  - title: 'Pažiūrėkite: trys prašymai'
    kind: read
    text: |
      Prieš rašydami PIN, patikrinkite tris dalykus: banką atidarėte patys, prisijungti pradėjote patys, kontroliniai kodai sutampa.
    compare:
      - text: Patys atidarėte banko puslapį ir paspaudėte „Prisijungti“. Puslapyje ir telefone – tas pats kontrolinis kodas 4827.
        why: Banką atidarėte ir prisijungti pradėjote patys, kodai sutampa – galite įrašyti PIN1.
        good: true
      - text: Vakaras, žiūrite televizorių. Telefonas staiga parodo prašymą su kontroliniu kodu 7391.
        why: Nieko nepradėjote – spauskite **Atšaukti**.
        good: false
      - text: 'Gavote žinutę „Jūsų sąskaita užblokuota“ su nuoroda. Ją paspaudus atsidaro puslapis, panašus į banko. Jame ir telefone – tas pats kodas 5512.'
        why: Puslapį atidarė nuoroda, ne jūs. Netikras puslapis irgi rodo tą patį kodą. Spauskite **Atšaukti**.
        good: false
  - title: PIN1 ar PIN2?
    kind: read
    text: |
      PIN1 skirtas prisijungti. PIN2 – patvirtinti mokėjimą ar pasirašyti dokumentą. Prieš rašydami PIN2 perskaitykite sumą. Ne ta? Spauskite **Atšaukti**.
    example:
      got:
        from: Smart-ID
        text: Jūsų bankas · Mokėjimas · **Už vandenį, 25 €**
  - title: Prisijunkite prie savo banko
    kind: do
    away: true
    text: |
      Banką atidarykite patys, ne per nuorodą ar reklamą. Pasirinkite „Smart-ID“ ir įrašykite, ko prašo bankas. Kodai sutampa – įrašykite PIN1 (1). Nesutampa ar nieko nepradėjote – spauskite **Atšaukti** (2).

      Prisijungiate tame pačiame telefone? „Smart-ID“ atsidarys pati: patikrinkite, kas prašo.
    image:
      src: media/shared/services/code-first.svg
      alt: Telefonas su kodo ekranu, jo apatinė dalis padidinta. Viršuje apibrėžti keturi apskritimai kodui, pažymėti 1. Apačioje kairėje apibrėžtas atšaukimo mygtukas, pažymėtas 2.
      marked: [Atšaukti]
    tip: „Smart-ID“ kartais parodo tris kodus. Paspauskite tą, kurį matote banko puslapyje. Tris kartus neteisingai įrašius PIN, jis laikinai užblokuojamas. Bankas prašo naudotojo ID ar asmens kodo? Juos rašyti galima, bet tik tikrame banko puslapyje ar programėlėje.
---
Šiai pamokai reikia programėlės, kuria telefone patvirtinate prisijungimą. Dar jos neturite? Įsidiegti padės jūsų bankas.
