---
# DI pamoka: nufotografuoti ranka rašytą receptą ar sąrašą, ir DI jį perrašo tekstu. Ne mokinio tekstas.
# Kodėl ši pamoka: senas receptas ant kortelės, susirinkimo užrašai ar sąrašas popieriuje – jį norisi nusiųsti,
# atsispausdinti ar išsaugoti; perrašinėti ilgai, o DI perskaito ir ranka rašytą tekstą.
# Faktai (skaityta 2026-12-27): nuotraukos pridedamos pliusu šalia laukelio (OpenAI pagalba 8555545, 8400551);
# DI gali klysti (OpenAI naudojimo sąlygos). Telefono žodžiai „+“, „Nuotraukos“, „Nuotraukų biblioteka“ – kaip
# 8 pamokoje (perskaityti gyvai). Šio prašymo su tikra nuotrauka „ChatGPT“ niekas nesiuntė, todėl pavyzdžio atsakymas
# sugalvotas. Receptas sugalvotas.
# Šalia: 08 (nuotrauka DI), 202 (numeris nuo popieriaus kamera).
# Paveikslėliai – 8 pamokos „ChatGPT“ piešiniai (media/shared/chatgpt/).
# Dar kartą patikrinta 2026-12-28 („OpenAI“ pagalbos puslapiai): „ChatGPT Image Inputs FAQ“ (straipsnis 8400551) –
# „On mobile web, you can also attach photos before signing in“, „Tap the + icon in the prompt area and select Add
# photos & files“ (prisijungus meniu eilutė gali vadintis kitaip – patarimas); „File Uploads FAQ“ (straipsnis
# 8555545) – „Free users are limited to 3 file uploads per day“ (patarimas apie ribą, dabar ir „Android“ žingsnyje).
# 2026-12-28, pradedančiojo perėjimas: trumpoji versija minėjo mygtuką „Atidaryti chatgpt.com“, bet pamoka neturėjo
# eilutės open: – mygtuko po trumpąja versija nebuvo. Eilutė pridėta. Trumpoji versija dabar pati pasako prašymą.
id: 334-ai-handwriting
status: published
order: 603
group: ai
reviewed: 2026-12-27
unverified: "šio prašymo su nuotrauka „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, kaip DI perrašys tekstą"
title: Ranka rašytas receptas ar sąrašas? DI jį perrašys tvarkingai
summary: Senas receptas, susirinkimo užrašai ar sąrašas popieriuje? Nufotografuokite – DI perrašys juos tekstu, kurį galėsite nusiųsti ar atsispausdinti.
minutes: 3
recipe: how-to
level: advanced
ai-stage: ask
teaches: [ai-transcribe]
uses: [take-photo, ai-photo]
skills: {ai-transcribe: Perrašyti ranka rašytą tekstą padedant DI}
platforms: [android, iphone]
short:
  - Nufotografuokite lapą iš arti, prie šviesos, kad tilptų visas tekstas.
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Ten paspauskite **+** ir pasirinkite nuotrauką.
  - 'Parašykite: „Perrašyk šį ranka rašytą tekstą, nieko nekeisk.“ DI perrašys tekstą.'
  - Patikrinkite skaičius, kiekius ir vardus – DI gali suklysti.
  - Asmens dokumentų ir banko popierių nesiųskite.
open: https://chatgpt.com
steps:
  - title: 'Pažiūrėkite: receptas ant kortelės'
    kind: read
    text: Nuotrauka ir vienas prašymas – ir turite tekstą, kurį galima nusiųsti ar atsispausdinti. Šį pavyzdį sugalvojome mes.
    example:
      app: ChatGPT
      got:
        from: Nuotraukoje
        text: Ranka rašyta kortelė **Obuolių pyragas** su produktų sąrašu ir keliais sakiniais apie kepimą.
      turns:
        - me: Perrašyk šį ranka rašytą tekstą tvarkingai. Nieko nekeisk ir nepridėk. Jei žodžio neįskaitai, pažymėk jį klaustuku.
        - ai: |
            **Obuolių pyragas**

            - 3 kiaušiniai
            - 1 stiklinė cukraus
            - 1 stiklinė miltų
            - 4 obuoliai

            Kiaušinius išplakti su cukrumi, įmaišyti miltus. Sudėti obuolius ir kepti 40 min. orkaitėje, įkaitintoje iki ? laipsnių.
  - title: Perrašykite savo lapą
    kind: do
    only: [android]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: Nufotografuokite lapą iš arti, prie šviesos. Asmens dokumentų nesiųskite.
    prompt: Perrašyk šį ranka rašytą tekstą tvarkingai. Nieko nekeisk ir nepridėk. Jei žodžio neįskaitai, pažymėk jį klaustuku.
    there: Ten paspauskite **+** (1), **Nuotraukos** (2), pasirinkite nuotrauką, įklijuokite prašymą ir išsiųskite.
    image:
      src: media/shared/chatgpt/phone-plus-android.svg
      alt: '„ChatGPT“ „Android“ telefone, viršuje – chatgpt.com. Dešinėje padidinta: 1 – pliusas teksto laukelio kairėje, 2 – virš jo atsidariusio meniu antroji eilutė su paveikslėliu.'
      marked: [+, Nuotraukos]
    tip: „ChatGPT“ praneša, kad pasiekėte ribą? Tęskite rytoj arba prisijunkite. Meniu atrodo kitaip? Paspauskite eilutę, kurioje minimos nuotraukos.
  - title: Perrašykite savo lapą
    kind: do
    only: [iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: Nufotografuokite lapą iš arti, prie šviesos. Asmens dokumentų nesiųskite.
    prompt: Perrašyk šį ranka rašytą tekstą tvarkingai. Nieko nekeisk ir nepridėk. Jei žodžio neįskaitai, pažymėk jį klaustuku.
    there: Ten paspauskite **+** (1), **Nuotraukų biblioteka** (2), pasirinkite nuotrauką, įklijuokite prašymą ir išsiųskite.
    image:
      src: media/shared/chatgpt/phone-plus-iphone.svg
      alt: '„ChatGPT“ „iPhone“ telefone, apačioje – chatgpt.com. Dešinėje padidinta: 1 – pliusas teksto laukelio kairėje, 2 – virš jo atsidariusio meniu pirmoji eilutė su paveikslėliu.'
      marked: [+, Nuotraukų biblioteka]
    tip: „ChatGPT“ praneša, kad pasiekėte ribą? Tęskite rytoj arba prisijunkite. Meniu atrodo kitaip? Paspauskite eilutę, kurioje minimos nuotraukos.
---
DI ranka rašytą tekstą dažniausiai perskaito, bet gali supainioti skaičius ar retesnius žodžius. Kiekius, datas ir vardus palyginkite su lapu.

Gautą tekstą nukopijuosite paspaudę ženklą su dviem lapeliais po atsakymu. Tada įklijuokite jį į žinutę ar el. laišką. Kaip nukopijuoti vieną numerį nuo popieriaus be DI, rodo pamoka [„Nukopijuokite numerį nuo popieriaus telefono kamera“](lesson:202-copy-from-photo).
