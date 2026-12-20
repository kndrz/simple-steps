---
# Facts checked 2026-12-14 (not learner text):
# - The AI app and how to open it: see lesson 05-first-ai-question (ChatGPT without an account,
#   https://help.openai.com/en/articles/9125172-how-can-i-use-chatgpt-without-an-account).
# - "Kopijuoti" and "Įklijuoti" are the words Android and iOS show in Lithuanian when you hold a finger on text.
# - Step 3: once pressed, ChatGPT's copy key shows a tick for a moment (clarity review clear-r1; confirm on the real screenshots).
# - chatgpt.com in a phone's browser, signed out, from the EU, read live 2026-12-19 (clarity round 2): a cookie
#   window first, „Naudojame slapukus“, keys "Atmesti nebūtinus" / "Priimti visus" (step 1, rule first-visit).
#   A written answer comes in a "Rašymas" card with its own copy sign at its top right; under the card a row of
#   small signs, the first from the left is copy (two sheets), then 👍, 👎, share (step 3).
# - Steps 1 to 3 are drawings of ChatGPT in a phone's browser (public/media/shared/chatgpt/phone-*.svg),
#   steps 4 and 5 of a messaging app (public/media/shared/phone/); real screenshots are an option:
#   capture/manual/07-family-message.md.
id: 07-family-message
status: published
order: 7
group: talk
reviewed: 2026-12-19
title: Žinutė artimiesiems ar draugams – padės DI
summary: Sveikinimas, padėka ar nelengva žinutė. DI parašo pirmą variantą, o ką siųsti – sprendžiate jūs.
minutes: 10
recipe: how-to
level: advanced
ai-stage: create
teaches: [ai-draft, copy-paste]
uses: [ask-ai]
short:
  - Savais žodžiais pasakykite DI, kam skirta žinutė ir ką norite pasakyti.
  - 'Paprašykite: „Parašyk trumpą, šiltą žinutę.“'
  - Ne jūsų stilius? Parašykite „trumpiau“, „ne taip oficialiai“ arba „linksmiau“.
  - Prieš siųsdami pataisykite savais žodžiais. Pabaigoje parašykite savo vardą.
explain:
  diagram: flow
  parts:
    - helper
    - {show: file-text, look: amber}
    - {show: file-pen-line, look: blue}
    - send
  alt: 'Iš kairės į dešinę: pagalbininkas, jo parašytas geltonas lapas, tas pats lapas mėlynas su jūsų rašikliu ir popierinis lėktuvėlis – išsiųsta.'
  lines:
    - DI – tarsi draugas, kuris moka gražiai rašyti.
    - Pasakote, kam ir ką norite pasakyti. Draugas parašo pirmą variantą.
    - Per daug oficialu? Pasakykite – iškart gausite kitą variantą.
    - Jūs išbraukiate, pridedate savo eilutę, pasirašote. Žinutė išeina jūsų vardu.
steps:
  - title: Pasakykite, kam žinutė ir apie ką
    kind: do
    shares: nothing-private
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Paspauskite **Atidaryti chatgpt.com**. Langas apie slapukus? Paspauskite **Atmesti nebūtinus**.

      Parašykite savais žodžiais, kam žinutė ir ką norite pasakyti. Pavyzdžiui:

      **Parašyk trumpą, šiltą sveikinimą sesei Rasai 50-mečio proga.**

      Paspauskite rodyklę.
    image:
      src: media/shared/chatgpt/phone-send.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com, teksto laukelyje – parašytas prašymas. Dešinėje padidinta: apibrėžtas apvalus siuntimo mygtukas su rodykle.'
    tip: |
      Kuo daugiau pasakysite – kam, kokia proga, ką tas žmogus mėgsta („Ji mėgsta sodą.“) – tuo asmeniškesnė bus žinutė. Paslaptys – tai ligos, skolos, šeimos bėdos: apie kitus žmones užtenka bendrų žodžių.

      Galite atidaryti ir savo DI programėlę, kaip [pirmojo klausimo pamokoje](lesson:05-first-ai-question).
    warning: Nerašykite DI kitų žmonių paslapčių.
  - title: Paprašykite pataisyti
    kind: do
    text: |
      Perskaitykite, ką DI parašė. Ne jūsų stilius? Parašykite, ką keisti (1), pavyzdžiui:

      - **Trumpiau.**
      - **Ne taip oficialiai.**
      - **Linksmiau.**

      DI parašys naują žinutę (2). Prašyti galite tiek kartų, kiek norite.
    image:
      src: media/shared/chatgpt/phone-shorter.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje padidinta: po pirmąja žinute skaičius 1 žymi trumpą prašymą, 2 – naują, trumpesnę žinutę.'
  - title: Nukopijuokite žinutę
    kind: do
    text: |
      Po DI atsakymu yra eilė mažų mygtukų. Paspauskite pirmąjį iš kairės – du lapelius. Jis nukopijuoja visą tekstą.

      Ženklas trumpam virs varnele – tekstas nukopijuotas.
    image:
      src: media/shared/chatgpt/phone-copy.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje padidinta: po atsakymu – eilė mažų ženklų. Apibrėžtas pirmasis, du lapeliai.'
  - title: Įklijuokite ir pataisykite savais žodžiais
    kind: do
    away: true
    text: |
      Atidarykite pokalbį su tuo žmogumi. Palaikykite pirštą laukelyje ir pasirinkite **Įklijuoti**.

      Kompiuteryje? Pokalbį atverkite jame, ne telefone. Spustelėkite laukelį, tada „Ctrl“ ir „V“ kartu („Mac“ – „Cmd“ ir „V“).

      Bent vieną sakinį pakeiskite savais žodžiais. Pabaigoje parašykite savo vardą.
    image:
      src: media/shared/phone/paste.svg
      alt: 'Žinučių programėlė telefone. Pirštas laikomas tuščiame teksto laukelyje apačioje. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
    tip: Kompiuteryje žinučių nerašote? Įklijuokite į el. laišką arba šią pamoką darykite telefone.
  - title: Perskaitykite ir išsiųskite
    kind: do
    away: true
    text: |
      Prieš siųsdami perskaitykite žinutę dar kartą. Ištrinkite DI žodžius prieš ją ir po jos („Štai…“). Ar taip pasakytumėte patys?

      Jei taip – siųskite.
    image:
      src: media/shared/phone/send.svg
      alt: 'Žinučių programėlė telefone, apačioje laukelyje – jūsų tekstas. Dešinėje padidinta: apibrėžtas apvalus siuntimo mygtukas šalia laukelio.'
---
Sveikinimas, padėka, užuojauta ar atsiprašymas. DI parašo pirmą variantą, o jūs jį pataisote.

Paveikslėliuose – „ChatGPT“ telefono naršyklėje, nupieštas be užrašų. Kitų DI programėlių mygtukai tie patys ir beveik tose pačiose vietose.

Žinutę siunčiate jūs, ne DI. Todėl paskutinis žodis visada jūsų.
