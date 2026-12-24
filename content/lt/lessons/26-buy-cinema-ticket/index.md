---
# Faktai patikrinti 2026-12-23 (ne mokinio tekstas):
# - forumcinemas.lt telefone, gyvai, neprisijungus (2026-12-23): pirmas langas apie slapukus „Vertiname jūsų
#   privatumą“, mygtukai „Priimti viską“, „Pasirinkti“, „Atmesti“ (meta.cookieWindows); viršuje miestas
#   („Vilnius (Vingis)“), dienų juosta, „Pagal filmą“ / „Pagal laiką“, filmai su seansų laikais.
# - Eiga (diena, filmas, laikas, salės planas, pirkimo mygtukas) – gyvos forumcinemas.lt ir apollokinas.lt
#   svetainės telefone; iki vietų pasirinkimo, bilietas nepirktas.
# - Laiškas su bilietu ir brukalo aplankas: https://forumcinemas.lt/lt/puslapio-taisykles/.
# - Apmokėjimo puslapis gyvai nematytas (jam reikia tikro pirkimo), todėl jo mygtukai nepavadinti.
# - „ChatGPT“: paveikslėliai priimami ir nemokamame plane, telefono naršyklėje ir be paskyros
#   (https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq); pliuso meniu – kaip 12 pamokoje.
# - 1 žingsnio pokalbis – pavyzdys, parašytas iš anksto: taip atsakytų DI (docs/DECISIONS.md 005).
# Kino svetainės skiriasi, todėl paveikslėliai – bendri piešiniai (media/shared/tickets/).
id: 26-buy-cinema-ticket
status: published
order: 26
group: life
reviewed: 2026-12-23
title: Nusipirkite kino bilietą internetu
summary: Ekrano kopija, klausimas DI, paspaudžiate, ką jis sako. Taip žingsnis po žingsnio iki bilieto.
minutes: 10
recipe: how-to
level: confident
ai-stage: ask
teaches: [buy-ticket]
uses: [screenshot, ask-ai]
country:
  step 3 open: didžiausio šalies kino tinklo svetainė
short:
  - Atsidarykite kino svetainę. Neaišku, ką spausti? Padarykite ekrano kopiją.
  - 'Paspauskite **Atidaryti chatgpt.com**, pridėkite kopiją ir paklauskite: „Ką spausti toliau? Sakyk po vieną žingsnį.“'
  - Paspauskite tai, ką DI įvardijo. Vėl neaišku? Nauja kopija, tas pats klausimas.
  - Puslapio su kortelės numeriu ar banko kodais DI nesiųskite.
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
  - title: Pažiūrėkite, kaip DI padeda
    kind: read
    text: Įstrigote kino svetainėje? Ekrano kopija, klausimas, ir DI pasako, ką spausti.
    example:
      app: ChatGPT
      turns:
        - me: Noriu nusipirkti bilietą į kiną. Ką spausti toliau? Sakyk po vieną žingsnį.
          image:
            src: media/shared/tickets/screenshot-films.svg
            alt: 'Kino svetainės ekrano kopija telefone: dienų juosta, po ja trys filmai su plakatais ir geltonais seansų laikais, pirmame – 15:00, 18:30 ir 21:00.'
        - ai: |
            Matau filmų sąrašą. Prie norimo filmo paspauskite seanso laiką, pavyzdžiui, **18:30**.

            Kai atsivers naujas puslapis, atsiųskite naują ekrano kopiją.
  - title: Pasipraktikuokite išgalvotame kine
    kind: do
    text: |
      Ekrano kopija, klausimas DI, tada paspauskite, ką jis sako. Čia nieko nemokate.
  - title: Atsidarykite kino svetainę
    kind: do
    open: {url: https://forumcinemas.lt/lt/, name: Forum Cinemas}
    text: |
      „Forum Cinemas“ svetainėje pasirinkite miestą. Matysite dienas (1), filmus (2) ir seansų laikus (3).

      Neaišku, ką spausti? Padarykite ekrano kopiją.
    image:
      src: media/shared/tickets/film-time.svg
      alt: 'Kino svetainė telefone, dešinėje padidinta. 1 – diena dienų juostoje, 2 – filmo plakatas, 3 – seanso laikas 18:30.'
    detour: {lesson: 31-take-screenshot, label: 'Nemokate padaryti ekrano kopijos?'}
    tip: Kitas kino teatras? Tinka bet kurio svetainė, eiga ta pati.
  - title: Paklauskite DI, ką spausti
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Pridėkite ekrano kopiją ir nusiųskite šį klausimą.
    prompt: Noriu nusipirkti bilietą į kiną. Nuotraukoje – mano ekranas. Ką spausti toliau? Sakyk po vieną žingsnį, paprastais žodžiais.
    there:
      android: Ten spauskite **+** ir **Nuotraukos**, pasirinkite kopiją, įklijuokite klausimą, tada rodyklę.
      iphone: Ten spauskite **+**, tada **Nuotraukų biblioteka** ir kopiją. Įklijuokite klausimą, tada rodyklę.
      computer: Ten pirma įklijuokite kopiją (Ctrl ir V). Tada nukopijuokite klausimą, įklijuokite, Enter.
    image:
      src: media/shared/chatgpt/phone-plus-android.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Apačioje apibrėžtas pliusas, virš jo atsivėrusiame meniu – antroji eilutė su paveikslėliu.'
      marked: [+, Nuotraukos]
    tip: 'Kompiuteryje pirma įklijuokite kopiją: spustelėkite laukelį, Ctrl ir V („Mac“ – Cmd ir V). Tik tada kopijuokite klausimą.'
  - title: Darykite, ką sako DI
    kind: do
    tabOf: 3
    text: |
      Kino skirtuke paspauskite tai, ką įvardijo DI. Pavyzdžiui, laisvą vietą (1), tada pirkimo mygtuką (2).

      Naujas puslapis, vėl neaišku? Nauja kopija, tas pats klausimas. Pirkti šiandien nebūtina.
    image:
      src: media/shared/tickets/seats.svg
      alt: 'Salės planas telefone, dešinėje padidintas. Viršuje – ekranas, po juo – vietų eilės, užimtos pilkos. 1 – dvi laisvos vietos greta, 2 – tamsus pirkimo mygtukas.'
    warning: Puslapio su kortelės numeriu ar banko kodais DI nesiųskite. Ten klauskite žodžiais.
    tip: Nusipirkote? Bilietas ateina el. paštu, kine parodykite jį telefone. Laiško nėra? Pažiūrėkite brukalo aplanke.
---
Taip pat perkami koncerto, teatro ir autobuso bilietai.

Paveikslėliuose – bendri piešiniai be užrašų. Tikra svetainė atrodys kiek kitaip, o eiga bus panaši.

DI pataria, ką spausti. Ką pirkti ir ar mokėti, sprendžiate jūs.
