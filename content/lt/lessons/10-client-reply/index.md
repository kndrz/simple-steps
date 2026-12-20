---
id: 10-client-reply
status: published
order: 10
group: work
reviewed: 2026-12-19
title: Mandagus ir greitas atsakymas klientui
summary: Pikta, neaiški ar labai ilga kliento žinutė. DI paruošia atsakymą, jūs jį išsiunčiate.
minutes: 10
recipe: how-to
level: advanced
ai-stage: create
teaches: [ai-draft]
uses: [copy-paste, ask-ai]
# Facts checked 2026-12-14:
# - "Output may not always be accurate": https://openai.com/policies/eu-terms-of-use/
# - Chats may be used to improve the model unless the setting is switched off, so personal details stay out:
#   https://help.openai.com/en/articles/7730893-data-controls-faq
# - chatgpt.com in a phone's browser, signed out, from the EU, read live 2026-12-19 (clarity round 2): a cookie
#   window first, „Naudojame slapukus“, keys "Atmesti nebūtinus" / "Priimti visus" (step 2, rule first-visit).
#   On a computer Enter sends at once, Shift and Enter make a new line (step 3, in sight).
# Pictures of the AI app (steps 2-6) are drawings of ChatGPT in a phone's browser (public/media/shared/chatgpt/phone-*.svg),
# step 1 of a messaging app (public/media/shared/phone/).
# Real screenshots are an option: capture/manual/10-client-reply.md.
short:
  - Nukopijuokite kliento žinutę ir įklijuokite ją į DI.
  - 'Parašykite, ką norite atsakyti, kad ir visai paprastai: „Pasakyk, kad galiu atvažiuoti ketvirtadienį, ne anksčiau.“'
  - 'Paprašykite: „Parašyk mandagų, trumpą atsakymą.“ Per švelnu? Parašykite „griežčiau“.'
  - Prieš siųsdami perskaitykite. Atsakymas išeina jūsų vardu.
explain:
  image: media/shared/explain/interpreter.svg
  alt: Trys žmonės iš eilės. Pirmasis kalba dygliuotu kalbos burbulu. Pagalbininkas viduryje perduoda tą patį trečiajam lygiu burbulu su tvarkingomis eilutėmis.
  lines:
    - DI – tarsi vertėjas tarp jūsų ir kliento.
    - 'Pasakote taip, kaip sakytumėte dirbtuvėse: ketvirtadienį, ne anksčiau, kaina ta pati.'
    - Vertėjas tą patį pasako mandagiai. Ką sakyti, vis tiek sprendžiate jūs.
    - Vertėjas gali pridėti žodį, kurio nesakėte. Prieš siųsdami atsakymą perskaitykite.
steps:
  - title: Nukopijuokite kliento žinutę
    kind: do
    away: true
    text: |
      Visus žingsnius darykite tame įrenginyje, kuriame yra kliento žinutė. Palaikykite ant jos pirštą ir pasirinkite **Kopijuoti** arba du lapelius.

      Kompiuteryje: pažymėkite pele, „Ctrl“ ir „C“ („Mac“ – „Cmd“ ir „C“).
    image:
      src: media/shared/phone/copy-message.svg
      alt: 'Žinučių programėlė telefone. Pirštas laikomas ant kliento žinutės, po ja atsirado meniu. Dešinėje padidinta: apibrėžta eilutė su dviem lapeliais – kopijuoti.'
      marked: [Kopijuoti]
    tip: |
      El. laiške palaikykite pirštą ant teksto, patempkite žymeklius per visą tekstą ir pasirinkite **Kopijuoti**.

      Kaip pažymėti pele: paspauskite ties pirmuoju žodžiu, laikykite mygtuką ir veskite iki paskutinio žodžio.
  - title: Įklijuokite ją į DI programėlę
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Paspauskite **Atidaryti chatgpt.com**. Langas apie slapukus? Paspauskite **Atmesti nebūtinus**.

      Palaikykite pirštą teksto laukelyje ir pasirinkite **Įklijuoti** (kompiuteryje spustelėkite laukelį, tada „Ctrl“ ir „V“ kartu, „Mac“ – „Cmd“ ir „V“). Dar nesiųskite.

      Siųskite tik reikalingas eilutes – be vardų, adresų ir sąskaitų numerių.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pirštas laikomas teksto laukelyje. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
  - title: Parašykite, ką norite atsakyti
    kind: do
    text: |
      Tame pačiame laukelyje, po kliento žinute, parašykite savo atsakymą taip, kaip pasakytumėte kolegai.

      Pavyzdžiui: **Pasakyk, kad galiu atvažiuoti ketvirtadienį, ne anksčiau. Kaina nesikeičia.**

      Dar nesiųskite. Kompiuteryje naujai eilutei – „Shift“ ir „Enter“ kartu.
    image:
      src: media/shared/chatgpt/phone-type.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Teksto laukelyje – ilgas tekstas: kliento žinutė, o po ja jūsų žodžiai. Dešinėje visas laukelis padidintas ir apibrėžtas.'
    tip: Gražinti nereikia.
  - title: Paprašykite mandagaus atsakymo
    kind: do
    text: |
      Po savo žodžiais pridėkite: **Parašyk mandagų, trumpą atsakymą klientui.**

      Paspauskite siuntimo mygtuką – rodyklę šalia teksto laukelio.
    image:
      src: media/shared/chatgpt/phone-send.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com, teksto laukelyje – jūsų tekstas. Dešinėje padidinta: apibrėžtas apvalus siuntimo mygtukas su rodykle.'
  - title: Pakeiskite toną
    kind: do
    text: |
      Atsakymas ne toks, kokio norėjote? Pasakykite tai vienu žodžiu ar sakiniu (1):

      **Griežčiau.**

      **Trumpiau.**

      **Paprasčiau, taip, kaip kalbu aš.**

      Paspauskite rodyklę (2). DI parašys naują atsakymą.
    image:
      src: media/shared/chatgpt/phone-shorter.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje padidinta: po pirmuoju atsakymu 1 žymi laukelyje įrašytą, dar neišsiųstą trumpą prašymą, 2 – apvalų mygtuką su rodykle.'
  - title: Perskaitykite ir išsiųskite patys
    kind: do
    away: true
    text: |
      Atsakymas išeis jūsų vardu. Patikrinkite datas, kainas ir pažadus. DI galėjo pridėti to, ko nesakėte.

      Po atsakymu paspauskite du lapelius. Įklijuokite tekstą į žinutę klientui ir ištrinkite DI žodžius prieš jį ir po jo. Įrašykite tai, kas [laužtiniuose skliaustuose]. Tada siųskite.
    image:
      src: media/shared/chatgpt/phone-copy.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje padidinta: po atsakymu – eilė mažų ženklų. Apibrėžtas pirmasis, du lapeliai.'
    tip: Klientas labai piktas? Atsakymą paruoškite dabar, o išsiųskite po valandos.
---
Ką atsakyti, nusprendžiate jūs. DI tik padeda tai pasakyti mandagiai ir trumpai.

Paveikslėliuose – „ChatGPT“ telefono naršyklėje, nupieštas be užrašų. Kitų DI programėlių mygtukai tie patys ir beveik tose pačiose vietose.
