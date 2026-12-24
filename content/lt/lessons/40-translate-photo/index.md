---
# Faktai patikrinti 2026-12-24 (ne mokinio tekstas):
# - „On mobile web, you can also attach photos before signing in“; DI prasčiau skaito ne lotyniškų raidžių tekstą
#   („non-Latin alphabets, such as Japanese or Korean“) ir gali klaidingai perskaityti pasuktą ar apverstą tekstą
#   (https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq, perskaityta 2026-12-24): 3 žingsnio tip.
# - 3 žingsnio Do blokas – 6 pamokos (nuotrauka padaroma pirma, tada **+** ir **Nuotraukos**), 4 žingsnis – jos
#   „Paklauskite dar“; pliuso meniu ir „iPhone“ žodžiai – kaip 6 ir 12 pamokose.
# - 1 žingsnio pokalbis – pavyzdys, parašytas iš anksto (chatgpt.com iš šios aplinkos nepasiekiamas), todėl
#   žingsnis taip ir sako: „Pavyzdys: taip DI gali atsakyti“. 2 žingsnis – 12 pamokos įklijavimo Do blokas su ta etikete. Etiketės tekstas išgalvotas, be prekės ženklo.
# Paveikslėliai – „ChatGPT“ telefono naršyklėje piešiniai (public/media/shared/chatgpt/), bendri visoms kalboms.
id: 40-translate-photo
status: published
order: 275
group: life
reviewed: 2026-12-24
title: Užrašas svetima kalba? Nufotografuokite ir paklauskite DI
summary: Laiškas, etiketė ar meniu svetima kalba? DI išverčia, kas parašyta nuotraukoje, ir paaiškina.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-translate]
uses: [take-photo, ask-ai]
platforms: [android, iphone]
short:
  - Nufotografuokite užrašą svetima kalba, kad tilptų visas.
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Ten paspauskite **+**, **Nuotraukos** („iPhone“ – **Nuotraukų biblioteka**) ir pasirinkite nuotrauką.
  - 'Paklauskite: „Išversk į lietuvių kalbą ir paaiškink paprastais žodžiais, ką tai reiškia.“'
  - Neaiškų dalyką paklauskite tame pačiame pokalbyje.
  - Datas, sumas ir kiekius palyginkite su originalu. DI gali suklysti.
open: https://chatgpt.com
steps:
  - title: 'Pažiūrėkite: etiketė ir vertimas'
    kind: read
    text: "Pavyzdys: vokiška etiketė ir kaip DI gali ją išversti."
    example:
      app: ChatGPT
      got:
        from: Etiketė
        text: Nach dem Öffnen im Kühlschrank aufbewahren und innerhalb von 3 Tagen verbrauchen. Mindestens haltbar bis 30.04.2027.
      turns:
        - me: Išversk į lietuvių kalbą ir paaiškink paprastais žodžiais, ką tai reiškia.
        - ai: |
            **Vertimas:** „Atidarius laikyti šaldytuve ir suvartoti per 3 dienas. Geriausia suvartoti iki 2027-04-30.“

            Paprastai tariant:

            - Kol neatidaryta, galima laikyti iki **2027 m. balandžio 30 d.**
            - Atidarę laikykite **šaldytuve** ir suvalgykite per **3 dienas**.
  - title: Pabandykite tą patį
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Nusiųskite tą pačią etiketę „ChatGPT“. Palyginkite atsakymą su pirmuoju žingsniu: ar sutampa data ir 3 dienos?
    there: Ten palaikykite pirštą laukelyje, spauskite **Įklijuoti**, tada rodyklę.
    prompt: |
      Išversk į lietuvių kalbą ir paaiškink paprastais žodžiais, ką tai reiškia.
      „Nach dem Öffnen im Kühlschrank aufbewahren und innerhalb von 3 Tagen verbrauchen. Mindestens haltbar bis 30.04.2027.“
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pirštas laikomas teksto laukelyje. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
    tip: Meniu neatsirado? Bakstelėkite laukelį vieną kartą, tada vėl palaikykite pirštą.
  - title: Parodykite užrašą „ChatGPT“
    kind: do
    only: [android]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Nufotografuokite visą užrašą, tiesiai, ne kreivai. Asmens kodą, jei yra, uždenkite pirštu.

      „ChatGPT“ nuotrauką prisegsite taip: **+** (1), tada **Nuotraukos** (2).
    prompt: Išversk į lietuvių kalbą ir paaiškink paprastais žodžiais, ką tai reiškia.
    there: Ten pasirinkite nuotrauką, įklijuokite klausimą ir paspauskite rodyklę.
    image:
      src: media/shared/chatgpt/phone-plus-android.svg
      alt: '„ChatGPT“ „Android“ telefone, viršuje – chatgpt.com. Dešinėje padidinta: 1 – pliusas teksto laukelio kairėje, 2 – virš jo atsivėrusio meniu antroji eilutė su paveikslėliu.'
      marked: [+, Nuotraukos]
    tip: Pasuktą ar kreivai nufotografuotą tekstą DI gali perskaityti klaidingai.
  - title: Parodykite užrašą „ChatGPT“
    kind: do
    only: [iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Nufotografuokite visą užrašą, tiesiai, ne kreivai. Asmens kodą, jei yra, uždenkite pirštu.

      „ChatGPT“ nuotrauką prisegsite taip: **+** (1), tada **Nuotraukų biblioteka** (2).
    prompt: Išversk į lietuvių kalbą ir paaiškink paprastais žodžiais, ką tai reiškia.
    there: Ten pasirinkite nuotrauką, įklijuokite klausimą ir paspauskite rodyklę.
    image:
      src: media/shared/chatgpt/phone-plus-iphone.svg
      alt: '„ChatGPT“ „iPhone“ telefone, apačioje – chatgpt.com. Dešinėje padidinta: 1 – pliusas teksto laukelio kairėje, 2 – virš jo atsivėrusio meniu pirmoji eilutė su paveikslėliu.'
      marked: [+, Nuotraukų biblioteka]
    tip: Pasuktą ar kreivai nufotografuotą tekstą DI gali perskaityti klaidingai.
  - title: Paklauskite dar
    kind: do
    text: |
      Tame pačiame pokalbyje paklauskite, ko nesuprantate. Pavyzdžiui: **Ką reiškia šis žodis?** arba **Ar man reikia ką nors daryti?**

      Datas ir sumas palyginkite su originalu.
    image:
      src: media/shared/chatgpt/phone-ask-more.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com: jūsų nuotrauka ir klausimas, atsakymas, o apačioje – tuščias teksto laukelis. Dešinėje laukelis padidintas ir apibrėžtas.'
    tip: Nuotraukos iš naujo siųsti nereikia – DI prisimena pokalbį. Reikia atsakyti ta kalba? Parašykite, ką norite pasakyti, ir paprašykite išversti.
---
Tinka bet kokia kalba: laiškas iš užsienio, prietaiso instrukcija, meniu kelionėje.

DI išverčia ir paaiškina. Ką daryti – sprendžiate jūs.
