---
# Faktai patikrinti 2026-12-23 (ne mokinio tekstas):
# - forumcinemas.lt telefone, gyvai, neprisijungus (2026-12-23): pirmas langas apie slapukus „Vertiname jūsų
#   privatumą“, mygtukai „Priimti viską“, „Pasirinkti“, „Atmesti“ (meta.cookieWindows); viršuje miestas
#   („Vilnius (Vingis)“), dienų juosta, „Pagal filmą“ / „Pagal laiką“, filmai su seansų laikais.
# - Eiga (diena, filmas, laikas, salės planas, pirkimo mygtukas) – gyvos forumcinemas.lt ir apollokinas.lt
#   svetainės telefone; iki vietų pasirinkimo, bilietas nepirktas.
# - Laiškas su bilietu ir šlamšto aplankas (Gmail – „Šlamštas“, kaip 02 pamokoje): https://forumcinemas.lt/lt/puslapio-taisykles/.
# - Apmokėjimo puslapis gyvai nematytas (jam reikia tikro pirkimo), todėl jo mygtukai nepavadinti.
# - „ChatGPT“: paveikslėliai priimami ir nemokamame plane, telefono naršyklėje ir be paskyros
#   (https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq); pliuso meniu – kaip 12 pamokoje.
# - 1 žingsnio pokalbis – pavyzdys, parašytas iš anksto: taip atsakytų DI (docs/DECISIONS.md 005).
# - 2026-12-24, pradedančiojo pasivaikščiojimas (1 ratas): kompiuteris matė tik telefonus, o nukopijavus klausimą
#   dingdavo ekrano kopija (ji iškarpinėje, 31 pamoka). 4 žingsnis dabar turi „Android“, „iPhone“ ir kompiuterio
#   versiją; kompiuteryje klausimas rašomas, ne kopijuojamas. Kompiuteryje gali paprašyti prisijungti (28 pamoka).
# Kino svetainės skiriasi, todėl paveikslėliai – bendri piešiniai (media/shared/tickets/).
id: 26-buy-cinema-ticket
status: published
order: 26
group: life
reviewed: 2026-12-23
title: Nusipirkite kino bilietą internetu
summary: Padarote ekrano kopiją, paklausiate DI ir paspaudžiate tai, ką jis pasako. Taip žingsnis po žingsnio nueinate iki bilieto.
minutes: 10
recipe: how-to
level: confident
ai-stage: ask
teaches: [buy-ticket]
uses: [screenshot, ask-ai]
platforms: [android, iphone, windows, mac, chromebook]
country:
  step 3 open: didžiausio šalies kino tinklo svetainė
short:
  - Atsidarykite kino svetainę ir padarykite jos ekrano kopiją.
  - 'Paspauskite **Atidaryti chatgpt.com**, pridėkite kopiją ir paklauskite: „Ką spausti toliau? Sakyk po vieną žingsnį.“'
  - Paspauskite tai, ką pasakė DI. Vėl neaišku? Padarykite naują kopiją ir paklauskite to paties.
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
    text: Įstrigote kino svetainėje? Ekrano kopiją su klausimu nusiųskite DI – jis pasakys, ką spausti.
    example:
      app: ChatGPT
      turns:
        - me: Noriu nusipirkti bilietą į kiną. Ką spausti toliau? Sakyk po vieną žingsnį.
          image:
            src: media/shared/tickets/screenshot-films.svg
            alt: 'Kino svetainės ekrano kopija telefone: dienų juosta, po ja trys filmai su plakatais ir geltonais seansų laikais. Pirmojo filmo laikai – 15:00, 18:30 ir 21:00.'
        - ai: |
            Matau filmų sąrašą. Prie norimo filmo paspauskite seanso laiką, pavyzdžiui, **18:30**.

            Kai atsidarys naujas puslapis, atsiųskite naują ekrano kopiją.
  - title: Pasipraktikuokite išgalvotame kine
    kind: do
    text: |
      Padarykite ekrano kopiją, paklauskite DI ir paspauskite tai, ką jis pasakys. Čia nieko nemokate. Pavyzdys rodomas telefone, kompiuteryje eiga ta pati.
  - title: Atsidarykite kino svetainę
    kind: do
    open: {url: https://forumcinemas.lt/lt/, name: Forum Cinemas}
    text: |
      „Forum Cinemas“ svetainėje pasirinkite miestą. Matysite dienas (1), filmus (2) ir seansų laikus (3).

      Padarykite šio puslapio ekrano kopiją ir grįžkite čia.
    image:
      src: media/shared/tickets/film-time.svg
      alt: 'Kino svetainė (piešinyje – telefone, kompiuteryje ji platesnė), dešinėje padidinta. 1 – diena dienų juostoje, 2 – filmo plakatas, 3 – seanso laikas 18:30.'
    detour: {lesson: 31-take-screenshot, label: 'Nemokate padaryti ekrano kopijos?'}
    tip: Einate į kitą kino teatrą? Tinka ir jo svetainė, eiga ta pati.
  - title: Paklauskite DI, ką spausti
    kind: do
    only: [android]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Nukopijuokite šį klausimą ir atidarykite „ChatGPT“.
    prompt: Noriu nusipirkti bilietą į kiną. Siunčiu savo ekrano kopiją. Ką spausti toliau? Sakyk po vieną žingsnį, paprastais žodžiais.
    there: Ten spauskite **+** (1), **Nuotraukos** (2) ir pasirinkite kopiją. Palaikę pirštą ant laukelio, įklijuokite klausimą ir spauskite rodyklę.
    image:
      src: media/shared/chatgpt/phone-plus-android.svg
      alt: '„ChatGPT“ „Android“ telefone, viršuje – chatgpt.com. Dešinėje padidinta: 1 – pliusas teksto laukelio kairėje, 2 – virš jo atsidariusio meniu antroji eilutė su paveikslėliu.'
      marked: [+, Nuotraukos]
    tip: Telefono naršyklėje paveikslėlį galima pridėti ir be paskyros.
  - title: Paklauskite DI, ką spausti
    kind: do
    only: [iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Nukopijuokite šį klausimą ir atidarykite „ChatGPT“.
    prompt: Noriu nusipirkti bilietą į kiną. Siunčiu savo ekrano kopiją. Ką spausti toliau? Sakyk po vieną žingsnį, paprastais žodžiais.
    there: Ten spauskite **+** (1), **Nuotraukų biblioteka** (2) ir kopiją. Palaikę pirštą ant laukelio, įklijuokite klausimą ir spauskite rodyklę.
    image:
      src: media/shared/chatgpt/phone-plus-iphone.svg
      alt: '„ChatGPT“ „iPhone“ telefone, apačioje – chatgpt.com. Dešinėje padidinta: 1 – pliusas teksto laukelio kairėje, 2 – virš jo atsidariusio meniu pirmoji eilutė su paveikslėliu.'
      marked: [+, Nuotraukų biblioteka]
    tip: Telefono naršyklėje paveikslėlį galima pridėti ir be paskyros.
  - title: Paklauskite DI, ką spausti
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Ekrano kopiją kompiuteris jau įsiminė. Įklijuokite ją ir parašykite: **Ką spausti toliau? Sakyk po vieną žingsnį.**
    there: Ten spustelėkite laukelį ir, laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V. Parašykite klausimą (1) ir paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/photo-question.svg
      alt: '„ChatGPT“ kompiuterio naršyklėje, viršuje – chatgpt.com. Teksto laukelyje – įklijuotas paveikslėlis, po juo klausimas (1), o dešiniajame krašte – apvalus siuntimo mygtukas su rodykle (2).'
    tip: Prašoma prisijungti? Tinka nemokama paskyra.
  - title: Darykite, ką sako DI
    kind: do
    sensitive: true
    tabOf: 3
    text: |
      Grįžkite į kino svetainę ir paspauskite tai, ką pasakė DI: seanso laiką, vėliau laisvą vietą (1) ir pirkimo mygtuką (2).

      Vėl neaišku? Padarykite naują kopiją ir paklauskite to paties tame pačiame pokalbyje.
    image:
      src: media/shared/tickets/seats.svg
      alt: 'Salės planas (piešinyje – telefone, kompiuteryje jis platesnis), dešinėje padidintas. Viršuje ekranas, po juo vietų eilės, užimtos pilkos. 1 – dvi laisvos vietos greta, 2 – tamsus pirkimo mygtukas.'
    warning: Puslapio su kortelės numeriu ar banko kodais DI nesiųskite. Ten klauskite žodžiais.
    tip: Pirkti šiandien nebūtina. Nusipirkote? Bilietas ateina el. paštu, kine parodykite jį telefone. Laiško nėra? Pažiūrėkite aplanke „Šlamštas“.
---
Lygiai taip pat perkami koncerto, teatro ir autobuso bilietai.

Paveikslėliuose – bendri piešiniai be užrašų. Tikra svetainė atrodys kiek kitaip, o eiga bus panaši.

DI pataria, ką spausti. Ką pirkti ir ar mokėti, sprendžiate jūs.
