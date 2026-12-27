---
# Saugumo pamoka: skambina „banko darbuotojas“ ar „policininkas“ ir liepia perkelti pinigus į „saugią sąskaitą“.
# Ne mokinio tekstas. Kodėl ši pamoka: tai viena brangiausių telefoninių apgaulių – žmonės perveda santaupas,
# nes jiems sako, kad pinigai pavojuje, o antras skambutis iš „policijos“ viską „patvirtina“.
# Faktai (skaityta 2026-12-27):
# - Lietuvos bankas, LRT, policija ir Lietuvos bankų asociacija, kampanija „Padėk ragelį“ (2025-12-15,
#   https://www.lb.lt/lt/naujienos/pradedama-kampanija-padek-rageli-raginama-nesuteikti-sukciams-progos): sukčiai
#   apsimeta policijos ar kitų institucijų, bankų darbuotojais, ragina perduoti pinigus „saugoti“, atskleisti
#   informaciją ar įsidiegti programas; „padėję ragelį patys paskambinkite į banką oficialiu numeriu“.
# - EBI leidinys lietuviškai „Internetinės finansinės apgaulės ir sukčiavimas dirbtinio intelekto pasaulyje“ (2025,
#   eba.europa.eu): „Gali būti naudojamas suklastotas numeris, atitinkantis jūsų banko telefono numerį“; pinigų
#   prašoma į „saugią“ sąskaitą.
# - Policija (Lietuvos kriminalinės policijos biuras, atmintinė „Vishing“): „Neperveskite pinigų į kitą sąskaitą
#   skambinančiojo prašymu“; skambinančiojo tapatybės netikrinkite jo nurodytu numeriu.
# Šalia: 4 pamoka (vienas klausimas apie tai), 75 („giminaičio“ balsas), 197 (programa), 278 (pinigų „atgavimas“).
# Paveikslėlis – bendras 197 pamokos piešinys (media/shared/safety/call-back.svg).
id: 283-safe-account-scam
status: published
order: 552
group: safe
reviewed: 2026-12-27
title: Liepia perkelti pinigus į „saugią sąskaitą“? Padėkite ragelį
summary: Skambina „bankas“ ar „policija“ ir sako, kad jūsų pinigai pavojuje? Tikri darbuotojai niekada neprašo pinigų perkelti.
minutes: 3
sensitive: true
recipe: stay-safe
level: everyday
teaches: [safe-account-scam]
skills: {safe-account-scam: Atpažinti skambutį dėl „saugios sąskaitos“ ir padėti ragelį}
uses: [spot-scam]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Skambinantysis sako, kad jūsų pinigai pavojuje, ir liepia juos perkelti į „saugią sąskaitą“? Padėkite ragelį.
  - Nei bankas, nei policija niekada neprašo pervesti pinigų, atiduoti grynųjų ar ką nors patvirtinti telefone.
  - Ekrane rodomas banko numeris dar nieko neįrodo – sukčiai moka jį suklastoti.
  - Paskambinkite bankui patys numeriu, kuris parašytas kortelės kitoje pusėje.
steps:
  - title: Skambina „bankas“
    kind: read
    text: |
      Balsas ramus ir mandagus, ekrane – banko numeris. Paskui gali paskambinti ir „policininkas“, kuris viską „patvirtins“.
    example:
      call:
        - them: Laba diena, banko saugumo skyrius. Kažkas bando išimti pinigus iš jūsų sąskaitos. Kad jų neprarastumėte, perkelkite pinigus į saugią sąskaitą – numerį tuoj padiktuosiu.
        - me: Ačiū. Padėsiu ragelį ir paskambinsiu bankui ant kortelės parašytu numeriu.
  - title: Ką darote?
    kind: read
    text: |
      Po kelių minučių skambina „policija“: banke esą dirba vagys, todėl pinigus reikia perkelti skubiai.
    compare:
      - text: Pervesti pinigus – juk patvirtino policija
        why: Abu skambučiai – tų pačių sukčių. „Saugi sąskaita“ priklauso jiems.
        good: false
      - text: Pervesti tik dalį, kol viskas paaiškės
        why: Ir ta dalis atitektų sukčiams.
        good: false
      - text: Padėti ragelį ir paskambinti bankui patiems
        why: Tinka. Tikras bankas pasakys, ar jūsų sąskaitai kas nors gresia.
        good: true
  - title: Paskambinkite bankui patys
    kind: do
    away: true
    text: Paskambinkite bankui numeriu, kuris parašytas kortelės kitoje pusėje arba banko programėlėje. Papasakokite, kas skambino.
    image:
      src: media/shared/safety/call-back.svg
      alt: Mokėjimo kortelės kita pusė, joje apibrėžtas banko telefono numeris. Rodyklė rodo į telefoną, kuriuo šis numeris renkamas.
    warning: Jau pervedėte pinigus? Tuoj pat skambinkite bankui – kartais pavedimą dar spėjama sustabdyti. Paskui skambinkite policijai numeriu 112.
    tip: Numerį surinkite patys – ne tą, kurį padiktavo skambinantysis. Lietuvoje policijai galite pranešti ir svetainėje epolicija.lt.
country:
  step 3 warning: the police number, 112
  step 3 tip: 'where to report a scam in Lithuania: epolicija.lt'
---
Sukčiai gali žinoti jūsų vardą, banką ir net paskutinius mokėjimus – tai dar neįrodo, kad skambina bankas. Jie apsimeta ir mokesčių inspekcijos darbuotojais ar prokurorais, o kartais siunčia kurjerį „paimti grynųjų saugoti“. Prašymas visada tas pats: pinigus perkelti, atiduoti ar ką nors patvirtinti.

Kitos apgaulės aprašytos pamokoje [„Sukčiai: kaip juos atpažinti“](lesson:04-scams).
