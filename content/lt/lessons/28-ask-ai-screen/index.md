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
# - 3 ir 4 žingsnių paveikslėliai – „ChatGPT“ piešiniai be žodžių: telefonuose phone-plus.svg, kompiuteriuose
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
  - DI įvardijo mygtuką, kurio nėra? Parašykite jam tai ir nusiųskite naują kopiją.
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
  - title: 'Pažiūrėkite: ekranas, klausimas, atsakymas'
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
    text: Padarykite ekrano kopiją, kol matote šį parduotuvės puslapį.
    example:
      got:
        from: Parduotuvės puslapis
        text: 'Vandens filtras, 14,90 €. Prisijungti · Registruotis · Pirkti be registracijos'
    detour: {lesson: 31-take-screenshot, label: 'Nemokate padaryti ekrano kopijos?'}
    tip: Telefone kopija atsiranda nuotraukose. Kompiuteris ją įsimena, kol nukopijuosite ką nors kita.
  - title: Parodykite ją DI
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: Pridėkite ekrano kopiją ir nusiųskite klausimą. Ekrano su slaptažodžiu ar kortelės numeriu nesiųskite.
    prompt: Noriu tik nusipirkti šį filtrą. Ką spausti? Sakyk po vieną žingsnį.
    there: Ten spauskite **+** (1), **Nuotraukos** (2) ar **Nuotraukų biblioteka** (3), įklijuokite klausimą.
    image:
      src: media/shared/chatgpt/phone-plus.svg
      alt: 'Du telefonai su „ChatGPT“. Kairėje „Android“: 1 – pliusas, 2 – antroji meniu eilutė su paveikslėliu. Dešinėje „iPhone“: 1 – jo pliusas, 3 – pirmoji jo meniu eilutė su paveikslėliu.'
      marked: [+, Nuotraukos, Nuotraukų biblioteka]
  - title: Parodykite ją DI
    kind: do
    only: [windows, mac]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: 'Įklijuokite ekrano kopiją ir parašykite: „Noriu nusipirkti šį filtrą. Ką spausti?“ Ekrano su slaptažodžiu ar kortelės numeriu nesiųskite.'
    there: Spustelėkite laukelį, Ctrl ir V („Mac“ – Cmd ir V), parašykite klausimą (1), rodyklę (2).
    image:
      src: media/shared/chatgpt/photo-question.svg
      alt: '„ChatGPT“ kompiuterio naršyklėje, viršuje – chatgpt.com. Teksto laukelyje – įklijuotas paveikslėlis, po juo klausimas (1), o dešiniajame krašte – apvalus siuntimo mygtukas su rodykle (2).'
    tip: 'Prašo prisijungti? Tinka nemokama paskyra. Kaip ją susikurti, rodo pamoka „Pradėkite su „ChatGPT““.'
  - title: Dabar – jūsų ekranas
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: Raskite ekraną, kur įstrigote, ir padarykite jo kopiją.
    prompt: Ekrano kopijoje – mano ekranas. Ką spausti toliau? Sakyk po vieną žingsnį, paprastais žodžiais.
    there: Ten spauskite **+** (1), **Nuotraukos** (2) ar **Nuotraukų biblioteka** (3), įklijuokite klausimą.
    image:
      src: media/shared/chatgpt/phone-plus.svg
      alt: 'Du telefonai su „ChatGPT“. Kairėje „Android“: 1 – pliusas, 2 – antroji meniu eilutė su paveikslėliu. Dešinėje „iPhone“: 1 – jo pliusas, 3 – pirmoji jo meniu eilutė su paveikslėliu.'
      marked: [+, Nuotraukos, Nuotraukų biblioteka]
    tip: 'Pradžioje parašykite, ką norite padaryti. Pavyzdžiui: „Noriu nusipirkti traukinio bilietą.“ Mygtuko, kurį nurodė DI, nėra? Parašykite: **Tokio mygtuko nematau.**'
  - title: Dabar – jūsų ekranas
    kind: do
    only: [windows, mac]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: 'Raskite ekraną, kur įstrigote, padarykite jo kopiją ir paklauskite: „Ką spausti toliau? Sakyk po vieną žingsnį.“'
    there: Spustelėkite laukelį, Ctrl ir V („Mac“ – Cmd ir V), parašykite klausimą (1), rodyklę (2).
    image:
      src: media/shared/chatgpt/photo-question.svg
      alt: '„ChatGPT“ kompiuterio naršyklėje, viršuje – chatgpt.com. Teksto laukelyje – įklijuotas paveikslėlis, po juo klausimas (1), o dešiniajame krašte – apvalus siuntimo mygtukas su rodykle (2).'
    tip: 'Pradžioje parašykite, ką norite padaryti. Mygtuko, kurį nurodė DI, nėra? Parašykite: **Tokio mygtuko nematau.** Klausimą kopijuoti ir įklijuoti galima tik įklijavus ekrano kopiją: kitaip ji dings.'
---
Tinka bet kuri svetainė ar programėlė: bilietai, registracija, telefono nustatymai.

DI parodo kelią. Ką spausti – sprendžiate jūs.
