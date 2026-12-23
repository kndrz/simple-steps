---
# Faktai patikrinti 2026-12-23 (ne mokinio tekstas):
# - Eiga (diena, filmas, seanso laikas, salės planas, pirkimo mygtukas) – gyvos forumcinemas.lt ir apollokinas.lt
#   svetainės telefone; iki vietų pasirinkimo, bilietas nepirktas.
# - Laiškas su bilietu ir brukalo aplankas: https://forumcinemas.lt/lt/puslapio-taisykles/. Pinigai nuskaityti,
#   o bilieto nėra; bilietai nekeičiami ir negrąžinami: https://www.apollokinas.lt/info/duk.
# - Nuolaidą patvirtinančio dokumento gali paprašyti prieš įleidžiant: https://forumcinemas.lt/lt/kino-teatro-taisykles/.
# - Apmokėjimo puslapis gyvai nematytas (jam reikia tikro pirkimo), todėl jo mygtukai aprašyti, o ne pavadinti.
# - chatgpt.com ir google.com slapukų langai: kaip 6 ir 22 pamokose.
# Kino svetainės skiriasi, todėl 5–8 žingsnių paveikslėliai – bendri piešiniai (media/shared/tickets/).
id: 26-buy-cinema-ticket
status: published
order: 26
group: life
reviewed: 2026-12-23
title: Nusipirkite kino bilietą internetu
summary: Filmas, laikas, vieta, apmokėjimas. Kur neaišku, DI pasako, ką spausti.
minutes: 15
recipe: how-to
practiceFirst: true
level: confident
ai-stage: ask
teaches: [buy-ticket]
uses: [web-search, email-address, ask-ai]
country:
  step 4 tip: didžiausių šalies kino tinklų svetainės
short:
  - 'Žemiau paspauskite **Atidaryti chatgpt.com**. Langas apie slapukus? Paspauskite **Atmesti nebūtinus**. Parašykite: „Padėk man internetu nusipirkti kino bilietą.“'
  - Kitame skirtuke susiraskite savo kino teatro svetainę. Pasirinkite dieną, filmą, laiką ir vietas.
  - Neaišku, ką spausti? Parašykite DI, ką matote ekrane.
  - Įrašykite savo el. paštą ir sumokėkite. Kortelės numerio ir banko kodų DI nerašykite.
  - Bilietas ateina el. paštu. Kine parodykite jį telefone.
open: https://chatgpt.com
explain:
  diagram: flow
  parts:
    - {show: you, look: blue}
    - helper
    - {show: ticket, look: amber}
    - {show: door-open, mark: tick}
  alt: 'Iš kairės į dešinę: jūs, šalia – pagalbininkas, geltonas bilietas ir atviros durys su žalia varnele.'
  lines:
    - Tai tarsi eiti prie kino kasos su draugu, kuris čia jau buvęs.
    - Jūs sakote, ką matote. Jis sako, ką daryti toliau.
    - Filmą renkatės ir mokate jūs.
steps:
  - title: Pasipraktikuokite išgalvotame kine
    kind: do
    text: |
      Nusipirkite bilietą išgalvotame kine. Neaišku, ką spausti? Klauskite DI. Čia nieko nemokate.

      Toliau tą patį darysite tikroje svetainėje.
  - title: Visur klausia to paties
    kind: read
    text: |
      Kino svetainės atrodo skirtingai, bet eiga beveik visada ta pati:

      1. Filmas.
      2. Laikas.
      3. Vieta salėje.
      4. Jūsų el. paštas.
      5. Apmokėjimas.
    image:
      src: media/shared/tickets/order.svg
      alt: 'Penkios kortelės su ženklais: 1 – kino juosta, 2 – laikrodis, 3 – kėdė, 4 – vokas, 5 – banko kortelė.'
  - title: Pasikvieskite DI į pagalbą
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Paspauskite **Atidaryti chatgpt.com**. Langas apie slapukus? Paspauskite **Atmesti nebūtinus**.

      Teksto laukelyje parašykite ir išsiųskite:

      **Padėk man internetu nusipirkti kino bilietą. Sakyk po vieną žingsnį.**
    image:
      src: media/shared/chatgpt/phone-type.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje padidintas ir apibrėžtas teksto laukelis su parašytu tekstu ir apvaliu siuntimo mygtuku su rodykle.'
    tip: Šio skirtuko neuždarykite. Prie jo grįšite, kai bus neaišku, ką spausti.
  - title: Susiraskite savo kino teatrą
    kind: do
    open: {url: https://www.google.com, name: Google}
    text: |
      Paspauskite **Atidaryti google.com**. Langas apie slapukus? Paspauskite **Atmesti viską**.

      Ieškokite žodžių „kino bilietai“ ir savo miesto. Reklamą (1) praleiskite. Atidarykite savo kino teatro svetainę (2).
    image:
      src: media/shared/search/results-phone.svg
      alt: Telefonas su paieškos rezultatų sąrašu, šalia padidinta jo viršutinė dalis. 1 – tamsi reklamos žyma, prie jos raudonas kryžiukas. 2 – antrasis rezultatas, apibrėžtas, su žalia varnele.
    tip: 'Didžiausi kino tinklai Lietuvoje: [forumcinemas.lt](https://forumcinemas.lt/lt/), [apollokinas.lt](https://www.apollokinas.lt/) ir [vuekinas.lt](https://vuekinas.lt/).'
  - title: Pasirinkite filmą ir laiką
    kind: do
    text: |
      Paspauskite dieną (1). Susiraskite filmą (2) ir paspauskite seanso laiką (3).

      Neaišku, ką spausti? „ChatGPT“ skirtuke parašykite, ką matote: „Matau filmus ir laikus. Ką spausti?“
    image:
      src: media/shared/tickets/film-time.svg
      alt: 'Kino svetainė telefone, dešinėje padidinta. 1 – diena dienų juostoje, 2 – filmo plakatas, 3 – seanso laikas 18:30.'
    detour: {lesson: 28-ask-ai-screen, label: 'Kaip parodyti DI savo ekraną?'}
  - title: Išsirinkite vietas
    kind: do
    text: |
      Salės plane paspauskite laisvą vietą (1), po vieną kiekvienam žmogui. Užimtos būna kitos spalvos. Tada paspauskite pirkimo mygtuką (2).

      Neaišku, kur sėsti? Paklauskite DI: „Salėje 8 eilės. Kurioje geriausia sėdėti?“
    image:
      src: media/shared/tickets/seats.svg
      alt: 'Salės planas telefone, dešinėje padidintas. Viršuje – ekranas, po juo – vietų eilės, užimtos pilkos. 1 – dvi laisvos vietos greta, 2 – tamsus pirkimo mygtukas.'
    tip: Klausia bilieto rūšies? Rinkitės suaugusiojo arba vaiko. Perkate su nuolaida? Į kiną pasiimkite pažymėjimą.
  - title: Patikrinkite ir sumokėkite
    kind: do
    text: |
      Patikrinkite filmą, dieną ir laiką (1). Įrašykite savo el. paštą (2). Pasirinkite banką arba kortelę (3) ir sumokėkite.

      Šiandien nepirksite? Paspauskite **Padariau, toliau**.
    image:
      src: media/shared/tickets/pay.svg
      alt: 'Užsakymas telefone, dešinėje padidintas. 1 – filmas, diena ir laikas, 2 – laukelis su voku el. paštui, 3 – apmokėjimo būdai: du bankai ir kortelė.'
    tip: Pirkto bilieto dažnai nebegalima grąžinti, todėl filmą ir laiką patikrinkite prieš mokėdami.
    warning: Kortelės numerio, PIN ir banko kodų DI nerašykite.
  - title: Susiraskite bilietą
    kind: do
    away: true
    text: |
      Atidarykite savo el. paštą. Bilietas – laiške iš kino teatro. Kine parodykite jį telefone.

      Laiško nėra? Pažiūrėkite brukalo aplanke. Bilieto nepirkote? Paspauskite **Padariau, baigti**.
    image:
      src: media/shared/tickets/ticket.svg
      alt: El. laiškas su bilietu telefone, dešinėje padidintas. Apibrėžtas kvadratinis bilieto kodas.
    tip: Pinigai nuskaityti, o bilieto nėra? Parašykite kino teatrui ir pridėkite banko patvirtinimą.
---
Taip pat perkami koncerto, teatro ir autobuso bilietai.

Paveikslėliuose – bendri piešiniai be užrašų. Jūsų kino teatro svetainė atrodys kiek kitaip, o eiga bus panaši.

DI pataria, ką spausti. Ką pirkti ir ar mokėti, sprendžiate jūs.
