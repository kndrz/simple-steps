---
# Saugumo pamoka: reklama, kurioje žinomas žmogus žada lengvą pelną. Ne mokinio tekstas.
# Faktai patikrinti 2026-12-23:
# - Kaip tai veikia (reklama su žinomo žmogaus nuotrauka ir suklastotomis rekomendacijomis, „maža rizika“,
#   užpildžius formą su jumis susisiekiama ir raginama investuoti vis daugiau) ir tai, kad DI sukuria netikrus
#   vaizdo įrašus, nuotraukas ar garsą su žinomo žmogaus veidu ir balsu: Europos priežiūros institucijų (EBA,
#   ESMA, EIOPA) atmintinė „Internetinės finansinės apgaulės ir sukčiavimas dirbtinio intelekto pasaulyje“
#   (2026-01), paskelbta https://www.lb.lt/lt/kaip-galiu-apsisaugoti . Ten pat: įmonę susirasti patiems,
#   tikrinti priežiūros institucijos įspėjimus; nukentėjus – nutraukti ryšį, nedelsiant kreiptis į banką,
#   pranešti policijai.
# - „Nedelsdami kreipkitės į savo mokėjimo paslaugų teikėją (banką …)“, jis kartais dar gali sustabdyti mokėjimą;
#   tada policija; sukčiai žada grąžinti pinigus, jei pervesite dar:
#   https://www.lb.lt/lt/pakliuvau-sukciams-ka-daryti (atnaujinta 2026-07-30).
# - Lietuvos bankas blokuoja svetaines, siūlančias nelegalias finansines paslaugas; jų sąrašas
#   „Nelegalias finansines paslaugas siūlančios interneto svetainės“: https://www.lb.lt/illegalwww
# - Nuostoliai (ne pamokai; paieškos santrauka, pirminis šaltinis neperskaitytas): apie 1,5 mln. eurų per 2026 m.
#   III ketvirtį investicinio sukčiavimo atvejais, apie 2,35 mln. per devynis mėnesius (žiniasklaida, cituojanti
#   Pinigų plovimo prevencijos kompetencijų centrą). II ketvirčio ataskaita:
#   https://amlcenter.lt/wp-content/uploads/2026/07/2026-metu-II-ket-sukciavimo-atveju-statistikos-analize-4.pdf
# Netikras žinutes ir skambučius moko 4 pamoka: čia jų nekartojame, pabaigoje – nuoroda.
# Piešiniuose nėra nė vieno atpažįstamo žmogaus, vardo ar prekės ženklo (media/shared/safety/, search/).
id: 30-fake-ads
status: published
order: 30
group: safe
reviewed: 2026-12-23
title: Reklamoje – žinomas veidas ir lengvas pelnas
summary: Reklamoje žinomas žmogus žada lengvą pelną ir prašo palikti telefono numerį. Kaip tokią reklamą atpažinti ir ką daryti.
minutes: 6
recipe: stay-safe
level: everyday
teaches: [spot-fake-ad]
uses: [spot-scam]
short:
  - Reklamoje žinomas žmogus žada didelį ir tikrą pelną? Taip dirba sukčiai.
  - Vaizdo įrašas ar balsas nieko neįrodo. Juos gali sukurti DI.
  - Nepalikite nei telefono numerio, nei vardo. Reklamą uždarykite.
  - Norite patikrinti? Žmogaus ar įmonės svetainę susiraskite patys.
  - Jau sumokėjote? Tuoj pat skambinkite savo bankui.
explain:
  diagram: before-after
  before: [newspaper]
  after: [{show: file-text, look: amber}]
  alt: Pilkas laikraštis, rodyklė ir geltonas lapas.
  lines:
    - Tai kaip lankstinukas pašto dėžutėje su garsaus žmogaus nuotrauka iš laikraščio.
    - Nuotrauką iškirpti ir priklijuoti gali bet kas.
    - Pats žmogus apie tą lankstinuką nieko nežino.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 4 tip: 'the list of the national financial supervisor: the Bank of Lithuania, websites that offer illegal financial services'
steps:
  - title: Trys tokios reklamos ženklai
    kind: spot
    text: |
      Tokia reklama pasirodo socialiniame tinkle ar naujienų svetainėje. Ją išduoda trys dalykai:

      1. Žinomas veidas: laidų vedėjas, politikas, verslininkas.
      2. Didelis ir tikras pelnas, be rizikos.
      3. Laukelis telefono numeriui: „Palikite savo numerį“.
    image:
      src: media/shared/safety/fake-ad.svg
      alt: Telefone – reklama, jos dalys padidintos. 1 – žmogaus nuotrauka su žvaigžde. 2 – aukštyn kylanti linija ir monetos. 3 – laukelis telefono numeriui ir mygtukas po juo.
    tip: Žinomas žmogus šios reklamos nematė. Jo nuotrauką sukčiai paėmė be leidimo.
  - title: Vaizdo įrašas irgi gali būti netikras
    kind: read
    text: |
      Reklamoje žinomas žmogus pats, savo balsu, kviečia investuoti? Tai nieko neįrodo.

      DI iš tikrų įrašų sukuria naują. Veidas ir balsas tie patys, o žodžiai – sukčių. Atskirti iš akies dažnai neįmanoma.
    image:
      src: media/shared/safety/fake-video.svg
      alt: Kairėje – dvi to paties žmogaus nuotraukos. Rodyklės per keturkampę žvaigždę, DI ženklą, veda į vaizdo įrašą dešinėje. Jame tas pats žmogus kalba; jo veidas ir garso bangos apibrėžti.
  - title: 'Pasipraktikuokite: numerio nepalikite'
    kind: do
    text: |
      Išbandykite čia, išgalvotame puslapyje.

      Pamatę tokią reklamą iš tikrųjų, darykite tą patį: nieko nerašykite ir iš puslapio išeikite.
  - title: Norite patikrinti? Ieškokite patys
    kind: read
    text: |
      Reklamos nuorodų nespauskite. Žmogaus ar įmonės pavadinimą paieškoje parašykite patys.

      Reklamas (1) praleiskite ir atverkite jų pačių svetainę (2). Apie stebuklingą pelną ten nebus nė žodžio.
    image:
      src: media/shared/search/results.svg
      alt: Paieškos rezultatų sąrašas. Pirmasis rezultatas – reklama su tamsia žyma, pažymėta 1, šalia raudonas kryželis. Antrasis rezultatas apibrėžtas, šalia žalia varnelė ir skaičius 2.
    tip: 'Lietuvos bankas skelbia svetaines, kurios siūlo nelegalias finansines paslaugas: [lb.lt/illegalwww](https://www.lb.lt/illegalwww).'
  - title: Jau palikote numerį ar sumokėjote?
    kind: read
    text: |
      Palikote numerį? Skambins „konsultantas“. Padėkite ragelį.

      Sumokėjote ar pasakėte kortelės duomenis? Tuoj pat skambinkite savo bankui. Jo numeris yra ant kortelės.

      Apie netikrus skambučius ir žinutes – pamokoje [Sukčiai Lietuvoje](lesson:04-scams).
    image:
      src: media/shared/safety/call-back.svg
      alt: Mokėjimo kortelės kita pusė, joje apibrėžtas banko telefono numeris. Rodyklė rodo į telefoną, kuriame renkamas šis numeris. Šalia – žalia varnelė.
    tip: Bankas kartais dar gali sustabdyti mokėjimą, todėl neatidėliokite. Tada praneškite policijai.
---
Taip apgaunami ir atsargūs žmonės: reklama atrodo tikra, o veidas pažįstamas.
