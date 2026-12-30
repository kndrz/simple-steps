---
# Faktai patikrinti 2026-12-24 (ne mokinio tekstas):
# - „On mobile web, you can also attach photos before signing in“; DI prasčiau skaito ne lotyniškų raidžių tekstą
#   („non-Latin alphabets, such as Japanese or Korean“) ir gali klaidingai perskaityti pasuktą ar apverstą tekstą
#   (https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq, perskaityta 2026-12-24): 3 žingsnio tip.
# - 3 žingsnio Do blokas – 6 pamokos (nuotrauka padaroma pirma, tada **+** ir **Nuotraukos**), 4 žingsnis – jos
#   „Paklauskite dar“; pliuso meniu ir „iPhone“ žodžiai – kaip 6 ir 12 pamokose.
# - 1 žingsnio pokalbis – pavyzdys, parašytas iš anksto (chatgpt.com iš šios aplinkos nepasiekiamas), todėl
#   žingsnis taip ir sako: „Pavyzdys: taip DI gali atsakyti“. 2 žingsnis – 12 pamokos įklijavimo Do blokas su ta etikete. Etiketės tekstas išgalvotas, be prekės ženklo.
# - 2026-12-28, perėjus pamoką naujoko akimis: 3 žingsnio tip pasako, ką daryti pasiekus dienos ribą (kaip 6 pamokoje:
#   be paskyros per dieną priimamos tik kelios nuotraukos). help.openai.com iš šios aplinkos neatsidaro, todėl
#   „ChatGPT“ mygtukų vardai lieka tokie, kokie perskaityti 2026-12-24.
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
  - Ko nesupratote, paklauskite tame pačiame pokalbyje.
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
      Etiketės tekstą nusiųskite „ChatGPT“ ir palyginkite atsakymą su pavyzdžiu 1 žingsnyje.
    there: Ten palaikykite pirštą ant laukelio, spauskite **Įklijuoti**, tada rodyklę.
    prompt: |
      Išversk į lietuvių kalbą ir paaiškink paprastais žodžiais, ką tai reiškia.
      „Nach dem Öffnen im Kühlschrank aufbewahren und innerhalb von 3 Tagen verbrauchen. Mindestens haltbar bis 30.04.2027.“
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pirštas laikomas ant teksto laukelio. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
    tip: Meniu neatsirado? Paspauskite laukelį vieną kartą, tada vėl palaikykite pirštą.
  - title: Pridėkite nuotrauką
    kind: do
    only: [android]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Nufotografuokite užrašą svetima kalba ir nusiųskite „ChatGPT“. Yra asmens kodas? Pirma jį uždenkite.
    there: Ten įklijuokite klausimą, spauskite **+** (1), **Nuotraukos** (2), nuotrauką ir rodyklę.
    prompt: Išversk į lietuvių kalbą ir paaiškink paprastais žodžiais, ką tai reiškia.
    image:
      src: media/shared/chatgpt/phone-plus-android.svg
      alt: '„ChatGPT“ „Android“ telefone, viršuje – chatgpt.com. Dešinėje padidinta: 1 – pliusas teksto laukelio kairėje, 2 – virš jo atsidariusio meniu antroji eilutė su paveikslėliu.'
      marked: [+, Nuotraukos]
    tip: Pasuktą ar kreivai nufotografuotą tekstą DI gali perskaityti klaidingai. „ChatGPT“ praneša, kad pasiekėte ribą? Tęskite rytoj arba prisijunkite.
  - title: Pridėkite nuotrauką
    kind: do
    only: [iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Nufotografuokite užrašą svetima kalba ir nusiųskite „ChatGPT“. Yra asmens kodas? Pirma jį uždenkite.
    there: Ten įklijuokite klausimą, spauskite **+** (1), **Nuotraukų biblioteka** (2), nuotrauką ir rodyklę.
    prompt: Išversk į lietuvių kalbą ir paaiškink paprastais žodžiais, ką tai reiškia.
    image:
      src: media/shared/chatgpt/phone-plus-iphone.svg
      alt: '„ChatGPT“ „iPhone“ telefone, apačioje – chatgpt.com. Dešinėje padidinta: 1 – pliusas teksto laukelio kairėje, 2 – virš jo atsidariusio meniu pirmoji eilutė su paveikslėliu.'
      marked: [+, Nuotraukų biblioteka]
    tip: Pasuktą ar kreivai nufotografuotą tekstą DI gali perskaityti klaidingai. „ChatGPT“ praneša, kad pasiekėte ribą? Tęskite rytoj arba prisijunkite.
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
Tinka bet kokia kalba ir bet koks tekstas: laiškas iš užsienio, prietaiso instrukcija, meniu kelionėje.

DI išverčia ir paaiškina. Ką daryti – sprendžiate jūs.
