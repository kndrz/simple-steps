---
# Faktai patikrinti 2026-12-23 (ne mokinio tekstas):
# - forumcinemas.lt telefone, gyvai, neprisijungus (2026-12-23): pirmas langas apie slapukus „Vertiname jūsų
#   privatumą“, mygtukai „Priimti viską“, „Pasirinkti“, „Atmesti“ (meta.cookieWindows); viršuje miestas
#   („Vilnius (Vingis)“), dienų juosta, „Pagal filmą“ / „Pagal laiką“, filmai su seansų laikais.
# - Eiga (diena, filmas, laikas, salės planas, pirkimo mygtukas) – gyvos forumcinemas.lt ir apollokinas.lt
#   svetainės telefone; iki vietų pasirinkimo, bilietas nepirktas.
# - Laiškas su bilietu ir šlamšto aplankas (Gmail – „Šlamštas“, kaip 02 pamokoje): https://forumcinemas.lt/lt/puslapio-taisykles/.
# - Užsakymo santrauka ir apmokėjimo puslapis gyvai nematyti (jiems reikia tikro pirkimo), todėl jų mygtukai
#   nepavadinti: 7 žingsnis sako tik, ką patikrinti (filmą, datą, laiką, kainą), ir „mokėjimo mygtukas“.
# - „ChatGPT“: paveikslėliai priimami ir nemokamame plane, telefono naršyklėje ir be paskyros
#   (https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq); pliuso meniu – kaip 12 pamokoje.
# - 2026-12-28 svetainės peržiūra (11 pastaba): pamoka moko paties pirkimo, o DI – tik pagalba įstrigus
#   (4–6 žingsniai: „Viskas aišku? Eikite toliau.“). Žingsnių skaičius ir rūšys tie patys, todėl
#   saugomos pažangos perkelti nereikia (src/lib/progress/moves.ts). 1 žingsnis – pirkimo eiga (order.svg).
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
summary: Pasirenkate filmą, laiką ir vietą, patikrinate užsakymą ir sumokate. Bilietas ateina el. paštu.
minutes: 10
recipe: how-to
level: confident
ai-stage: ask
teaches: [buy-ticket]
uses: [screenshot, ask-ai]
platforms: [android, iphone, windows, mac, chromebook]
country:
  short 1: didžiausio šalies kino tinklo svetainė
  step 3 open: didžiausio šalies kino tinklo svetainė
short:
  - Paspauskite **Atidaryti forumcinemas.lt**. Pasirinkite miestą, dieną, filmą ir seanso laiką.
  - Salės plane paspauskite laisvą vietą, tada pirkimo mygtuką.
  - Patikrinkite filmą, datą, laiką ir kainą. Jei viskas tinka, sumokėkite.
  - Bilietas ateina el. paštu. Kine parodykite jį telefone.
  - Įstrigote? Ekrano kopiją nusiųskite DI ir paklauskite, ką spausti. Mokėjimo puslapio kopijos nesiųskite.
open: {url: https://forumcinemas.lt/lt/, name: Forum Cinemas}
explain:
  diagram: flow
  parts:
    - {show: you, look: blue}
    - credit-card
    - {show: ticket, look: amber}
    - {show: door-open, mark: tick}
  alt: 'Iš kairės į dešinę: jūs, banko kortelė, geltonas bilietas ir atviros durys su žalia varnele.'
  lines:
    - Tai tas pats, kas pirkti bilietą kino kasoje.
    - Pasirenkate filmą, laiką ir vietą, tada sumokate.
    - Tik bilietą gaunate el. paštu ir kine parodote telefone.
steps:
  - title: Pažiūrėkite, kaip perkamas bilietas
    kind: read
    text: Bilietas perkamas penkiais žingsniais. Pasirenkate filmą (1), laiką (2) ir vietą (3), įrašote el. pašto adresą (4) ir sumokate (5). Po to bilietas ateina el. paštu.
    image:
      src: media/shared/tickets/order.svg
      alt: 'Penkios kortelės su ženklais: 1 – filmo juosta, 2 – laikrodis, 3 – kėdė, 4 – vokas, 5 – banko kortelė.'
  - title: Išbandykite pirkimą
    kind: do
    text: |
      Čia tik pratimas, iš tikrųjų nieko nemokėsite. Išgalvotame kine pasirinkite seansą ir vietą, patikrinkite užsakymą ir paspauskite mokėjimo mygtuką. Kompiuteryje eiga ta pati.
  - title: Atsidarykite kino svetainę
    kind: do
    open: {url: https://forumcinemas.lt/lt/, name: Forum Cinemas}
    text: |
      „Forum Cinemas“ svetainėje pasirinkite miestą, dieną (1), filmą (2) ir seanso laiką (3). Neaišku? Padarykite ekrano kopiją.
    image:
      src: media/shared/tickets/film-time.svg
      alt: 'Kino svetainė (piešinyje – telefone, kompiuteryje ji platesnė), dešinėje padidinta. 1 – diena dienų juostoje, 2 – filmo plakatas, 3 – seanso laikas 18:30.'
    detour: {lesson: 31-take-screenshot, label: 'Nemokate padaryti ekrano kopijos?'}
    tip: Einate į kitą kino teatrą? Tinka ir jo svetainė, eiga ta pati.
  - title: Neaišku? Paklauskite DI
    kind: do
    only: [android]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Viskas aišku? Eikite toliau. Jei ne, nukopijuokite klausimą ir atidarykite „ChatGPT“.
    prompt: Noriu nusipirkti bilietą į kiną. Siunčiu savo ekrano kopiją. Ką spausti toliau? Sakyk po vieną žingsnį, paprastais žodžiais.
    there: Ten spauskite **+** (1), **Nuotraukos** (2) ir pasirinkite kopiją. Palaikę pirštą ant laukelio, įklijuokite klausimą ir spauskite rodyklę.
    image:
      src: media/shared/chatgpt/phone-plus-android.svg
      alt: '„ChatGPT“ „Android“ telefone, viršuje – chatgpt.com. Dešinėje padidinta: 1 – pliusas teksto laukelio kairėje, 2 – virš jo atsidariusio meniu antroji eilutė su paveikslėliu.'
      marked: [+, Nuotraukos]
    tip: Telefono naršyklėje paveikslėlį galima pridėti ir be paskyros.
  - title: Neaišku? Paklauskite DI
    kind: do
    only: [iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Viskas aišku? Eikite toliau. Jei ne, nukopijuokite klausimą ir atidarykite „ChatGPT“.
    prompt: Noriu nusipirkti bilietą į kiną. Siunčiu savo ekrano kopiją. Ką spausti toliau? Sakyk po vieną žingsnį, paprastais žodžiais.
    there: Ten spauskite **+** (1), **Nuotraukų biblioteka** (2) ir kopiją. Palaikę pirštą ant laukelio, įklijuokite klausimą ir spauskite rodyklę.
    image:
      src: media/shared/chatgpt/phone-plus-iphone.svg
      alt: '„ChatGPT“ „iPhone“ telefone, apačioje – chatgpt.com. Dešinėje padidinta: 1 – pliusas teksto laukelio kairėje, 2 – virš jo atsidariusio meniu pirmoji eilutė su paveikslėliu.'
      marked: [+, Nuotraukų biblioteka]
    tip: Telefono naršyklėje paveikslėlį galima pridėti ir be paskyros.
  - title: Neaišku? Paklauskite DI
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Viskas aišku? Eikite toliau. Jei ne, įklijuokite ekrano kopiją ir parašykite: **Ką spausti toliau? Sakyk po vieną žingsnį.**
    there: Ten spustelėkite laukelį ir, laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V. Parašykite klausimą (1) ir paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/photo-question.svg
      alt: '„ChatGPT“ kompiuterio naršyklėje, viršuje – chatgpt.com. Teksto laukelyje – įklijuotas paveikslėlis, po juo klausimas (1), o dešiniajame krašte – apvalus siuntimo mygtukas su rodykle (2).'
    tip: Prašoma prisijungti? Tinka nemokama paskyra.
  - title: Pasirinkite vietą ir peržiūrėkite užsakymą
    kind: do
    sensitive: true
    tabOf: 3
    text: |
      Salės plane paspauskite laisvą vietą (1) ir pirkimo mygtuką (2).

      Patikrinkite filmą, datą, laiką ir kainą. Jei viskas tinka, paspauskite mokėjimo mygtuką. Bilieto ieškokite el. pašte.
    image:
      src: media/shared/tickets/seats.svg
      alt: 'Salės planas (piešinyje – telefone, kompiuteryje jis platesnis), dešinėje padidintas. Viršuje ekranas, po juo vietų eilės, užimtos pilkos. 1 – dvi laisvos vietos greta, 2 – tamsus pirkimo mygtukas.'
    warning: Mokėjimo puslapio ekrano kopijos DI nesiųskite. Ten klauskite žodžiais.
    tip: Pirkti šiandien nebūtina. Laiško su bilietu nėra? Pažiūrėkite aplanke „Šlamštas“. Kine bilietą parodykite telefone.
---
Lygiai taip pat perkami koncerto, teatro ir autobuso bilietai.

Paveikslėliuose – bendri piešiniai be užrašų. Tikra svetainė atrodys kiek kitaip, o eiga bus panaši.

Jei įstrigsite, DI pasakys, ką spausti. Ką pirkti ir ar mokėti, sprendžiate jūs.
