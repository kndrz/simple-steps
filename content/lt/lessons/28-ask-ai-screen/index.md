---
# DI pamoka: įstrigus bet kurioje svetainėje ar programėlėje – ekrano kopija ir klausimas DI. Ne mokinio tekstas.
# Faktai patikrinti 2026-12-23:
# - Kaip padaryti ekrano kopiją, moko 31 pamoka (2 žingsnio detour:); jos faktai – ten.
# - „ChatGPT“: paveikslėliai priimami ir nemokamame plane; „On mobile web, you can also attach photos before
#   signing in“; paveikslėlį galima įklijuoti iš iškarpinės
#   (https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq). Pliuso meniu žodžiai ir slapukų
#   langas – kaip 6 ir 12 pamokose (skaityta gyvai 2026-12-19, neprisijungus).
# - Kompiuteryje kopija laikoma iškarpinėje: nukopijavus klausimą, ji dingtų. Todėl kompiuterio 3 ir 4 žingsniai
#   neturi „Kopijuoti“: įklijuojama kopija, o trumpas klausimas parašomas.
# - 1 žingsnio pavyzdys: parduotuvė išgalvota; DI atsakymas parašytas pagal tai, kaip „ChatGPT“ atsako į tokius
#   klausimus (chatgpt.com iš šios aplinkos nepasiekiamas 2026-12-24), sutrumpintas.
# - 3 ir 4 žingsnių paveikslėliai – „ChatGPT“ piešiniai be žodžių: „Android“ phone-plus-android.svg, „iPhone“ phone-plus-iphone.svg, kompiuteriuose
#   photo-question.svg (media/shared/chatgpt/).
id: 28-ask-ai-screen
status: published
order: 28
group: ai
reviewed: 2026-12-24
title: Įstrigote ekrane? Parodykite jį DI
summary: Nežinote, ką spausti svetainėje ar programėlėje? Padarykite ekrano kopiją ir paklauskite DI. Jis pasakys, kurį mygtuką spausti.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [ask-ai-screen]
uses: [screenshot, ask-ai]
platforms: [android, iphone, windows, mac]
short:
  - Įstrigote svetainėje ar programėlėje? Padarykite to ekrano kopiją.
  - Žemiau paspauskite **Atidaryti chatgpt.com** ir pridėkite kopiją.
  - 'Parašykite, ką norite padaryti, ir: „Ką spausti? Sakyk po vieną žingsnį.“'
  - DI nurodė mygtuką, kurio nėra? Parašykite jam tai ir nusiųskite naują kopiją.
  - Ekrano su slaptažodžiu ar kortelės numeriu nesiųskite.
open: https://chatgpt.com
explain:
  diagram: flow
  parts: [you, {show: smartphone, look: amber}, helper]
  alt: 'Iš kairės į dešinę: jūs, geltonas telefonas ir pagalbininkas.'
  lines:
    - Tai tarsi parodyti telefono ekraną žmogui, kuris nusimano.
    - Jis pažiūri ir pasako, ką spausti.
    - Jis mato tik tai, ką parodote. Kartais jis suklysta.
steps:
  - title: Štai kaip tai veikia
    kind: read
    text: Štai ką DI atsakė, pamatęs ekrano kopiją.
    example:
      app: ChatGPT
      got:
        from: Parduotuvės puslapis
        text: 'Vandens filtras, 14,90 €. Prisijungti · Registruotis · Pirkti be registracijos'
      turns:
        - me: Noriu tik nusipirkti šį filtrą. Ką spausti? Sakyk po vieną žingsnį.
        - ai: |
            Spauskite **Pirkti be registracijos**.

            Paskyros nereikės. Atsivers langas pristatymo adresui. Kai jį pamatysite, atsiųskite naują ekrano kopiją – pasakysiu kitą žingsnį.
  - title: Padarykite šio ekrano kopiją
    kind: do
    away: none
    text: Padarykite ekrano kopiją, kol matote šią kortelę su parduotuvės mygtukais.
    example:
      got:
        from: Parduotuvės puslapis
        text: 'Vandens filtras, 14,90 €. Prisijungti · Registruotis · Pirkti be registracijos'
    detour: {lesson: 31-take-screenshot, label: 'Nemokate padaryti ekrano kopijos?'}
    tip: Telefone kopija atsiranda nuotraukose. Kompiuteris ją įsimena, kol nukopijuosite ką nors kita.
  - title: Parodykite ją DI
    kind: do
    only: [android]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Kopija – naujausia nuotrauka. Ją pridėję, palaikykite pirštą laukelyje, įklijuokite klausimą ir paspauskite rodyklę.

      Ekrano su slaptažodžiu ar kortelės numeriu nesiųskite.
    prompt: Noriu tik nusipirkti šį filtrą. Ką spausti? Sakyk po vieną žingsnį.
    there: Ten spauskite **+** (1), **Nuotraukos** (2) ir pasirinkite ekrano kopiją.
    image:
      src: media/shared/chatgpt/phone-plus-android.svg
      alt: '„ChatGPT“ „Android“ telefone, viršuje – chatgpt.com. Dešinėje padidinta: 1 – pliusas teksto laukelio kairėje, 2 – virš jo atsivėrusio meniu antroji eilutė su paveikslėliu.'
      marked: [+, Nuotraukos]
  - title: Parodykite ją DI
    kind: do
    only: [iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Kopija – naujausia nuotrauka. Ją pridėję, palaikykite pirštą laukelyje, įklijuokite klausimą ir paspauskite rodyklę.

      Ekrano su slaptažodžiu ar kortelės numeriu nesiųskite.
    prompt: Noriu tik nusipirkti šį filtrą. Ką spausti? Sakyk po vieną žingsnį.
    there: Ten spauskite **+** (1), **Nuotraukų biblioteka** (2) ir pasirinkite ekrano kopiją.
    image:
      src: media/shared/chatgpt/phone-plus-iphone.svg
      alt: '„ChatGPT“ „iPhone“ telefone, apačioje – chatgpt.com. Dešinėje padidinta: 1 – pliusas teksto laukelio kairėje, 2 – virš jo atsivėrusio meniu pirmoji eilutė su paveikslėliu.'
      marked: [+, Nuotraukų biblioteka]
  - title: Parodykite ją DI
    kind: do
    only: [windows, mac]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: 'Spustelėkite laukelį, įklijuokite ekrano kopiją ir parašykite: „Noriu tik nusipirkti šį filtrą. Ką spausti? Sakyk po vieną žingsnį.“ Ekrano su slaptažodžiu ar kortelės numeriu nesiųskite.'
    there: Paspauskite Ctrl ir V („Mac“ – Cmd ir V), parašykite klausimą (1), spauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/photo-question.svg
      alt: '„ChatGPT“ kompiuterio naršyklėje, viršuje – chatgpt.com. Teksto laukelyje – įklijuotas paveikslėlis, po juo klausimas (1), o dešiniajame krašte – apvalus siuntimo mygtukas su rodykle (2).'
    tip: 'Prašo prisijungti? Tinka nemokama paskyra. Kaip ją susikurti, rodo pamoka „Pradėkite su „ChatGPT““.'
  - title: Dabar – jūsų ekranas
    kind: do
    only: [android]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Raskite ekraną, kur įstrigote, ir padarykite jo kopiją. Pridėkite ją taip pat, kaip filtro kopiją.

      Pridėję kopiją, laukelyje pirmiausia parašykite, ką norite padaryti, pavyzdžiui: „Noriu nusipirkti traukinio bilietą.“ Tada įklijuokite klausimą ir paspauskite rodyklę.
    prompt: Ekrano kopijoje – mano ekranas. Ką spausti toliau? Sakyk po vieną žingsnį.
    there: Ten spauskite **+** (1), **Nuotraukos** (2) ir pasirinkite ekrano kopiją.
    image:
      src: media/shared/chatgpt/phone-plus-android.svg
      alt: '„ChatGPT“ „Android“ telefone, viršuje – chatgpt.com. Dešinėje padidinta: 1 – pliusas teksto laukelio kairėje, 2 – virš jo atsivėrusio meniu antroji eilutė su paveikslėliu.'
      marked: [+, Nuotraukos]
    tip: 'Mygtuko, kurį nurodė DI, nėra? Parašykite: **Tokio mygtuko nematau.**'
  - title: Dabar – jūsų ekranas
    kind: do
    only: [iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Raskite ekraną, kur įstrigote, ir padarykite jo kopiją. Pridėkite ją taip pat, kaip filtro kopiją.

      Pridėję kopiją, laukelyje pirmiausia parašykite, ką norite padaryti, pavyzdžiui: „Noriu nusipirkti traukinio bilietą.“ Tada įklijuokite klausimą ir paspauskite rodyklę.
    prompt: Ekrano kopijoje – mano ekranas. Ką spausti toliau? Sakyk po vieną žingsnį.
    there: Ten spauskite **+** (1), **Nuotraukų biblioteka** (2) ir pasirinkite ekrano kopiją.
    image:
      src: media/shared/chatgpt/phone-plus-iphone.svg
      alt: '„ChatGPT“ „iPhone“ telefone, apačioje – chatgpt.com. Dešinėje padidinta: 1 – pliusas teksto laukelio kairėje, 2 – virš jo atsivėrusio meniu pirmoji eilutė su paveikslėliu.'
      marked: [+, Nuotraukų biblioteka]
    tip: 'Mygtuko, kurį nurodė DI, nėra? Parašykite: **Tokio mygtuko nematau.**'
  - title: Dabar – jūsų ekranas
    kind: do
    only: [windows, mac]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: 'Raskite ekraną, kur įstrigote, ir padarykite jo kopiją. Grįžkite į „ChatGPT“ skirtuką, įklijuokite kopiją, parašykite, ką norite padaryti, ir: „Ką spausti toliau? Sakyk po vieną žingsnį.“'
    there: Paspauskite Ctrl ir V („Mac“ – Cmd ir V), parašykite klausimą (1), spauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/photo-question.svg
      alt: '„ChatGPT“ kompiuterio naršyklėje, viršuje – chatgpt.com. Teksto laukelyje – įklijuotas paveikslėlis, po juo klausimas (1), o dešiniajame krašte – apvalus siuntimo mygtukas su rodykle (2).'
    tip: 'Pradžioje parašykite, ką norite padaryti. Mygtuko, kurį nurodė DI, nėra? Parašykite: **Tokio mygtuko nematau.** Klausimą kopijuoti ir įklijuoti galima tik įklijavus ekrano kopiją: kitaip ji dings.'
---
Tinka bet kuri svetainė ar programėlė: bilietai, registracija, telefono nustatymai.

DI parodo kelią. Ką spausti – sprendžiate jūs.
