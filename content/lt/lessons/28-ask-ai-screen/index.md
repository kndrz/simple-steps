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
# Dar kartą patikrinta 2026-12-28 („OpenAI“ pagalbos puslapiai):
# - „ChatGPT Image Inputs FAQ“ (straipsnis 8400551): paveikslėliai priimami ir nemokamame plane; „On mobile web,
#   you can also attach photos before signing in“; „Tap the + icon in the prompt area and select Add photos &
#   files“; paveikslėlį galima įklijuoti iš iškarpinės. Taigi mygtukas – pliusas (ne sąvaržėlė), o prisijungus
#   meniu eilutė gali vadintis kitaip nei neprisijungus (telefonų žingsnių patarimas). Apie kompiuterį be paskyros
#   puslapis nieko nesako, todėl kompiuterio žingsnio patarimas lieka: prašoma prisijungti – tinka nemokama paskyra.
# - „File Uploads FAQ“ (straipsnis 8555545): „Free users are limited to 3 file uploads per day“ – todėl savo
#   ekrano žingsnyje yra patarimas apie ribą (kaip 6 ir 334 pamokose).
# - „The ChatGPT home page“ (straipsnis 9125172): be paskyros „ChatGPT“ veikia Europoje, bet „some users may be
#   asked to log in or sign up before sending a message“.
# - Kompiuteryje klausimas rašomas ranka, todėl jis sutrumpintas iki dviejų trumpų sakinių.
# - 1 žingsnio atsakymas parašytas mūsų, todėl žingsnis sako „kaip DI atsako“, o ne „ką DI atsakė“.
id: 28-ask-ai-screen
status: published
order: 28
group: ai
reviewed: 2026-12-24
title: Įstrigote ekrane? Parodykite jį DI
summary: Nežinote, ką spausti svetainėje ar programėlėje? Padarykite ekrano kopiją ir paklauskite DI. Jis pasakys, kurį mygtuką spausti.
minutes: 5
recipe: how-to
level: start
ai-stage: ask
teaches: [ask-ai-screen]
uses: [screenshot, ask-ai]
platforms: [android, iphone, windows, mac]
short:
  - Įstrigote svetainėje ar programėlėje? Padarykite to ekrano kopiją.
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Telefone ten paspauskite **+** ir pasirinkite kopiją, kompiuteryje ją įklijuokite.
  - 'Parašykite, ką norite padaryti, ir paklauskite: „Ką spausti? Sakyk po vieną žingsnį.“'
  - DI nurodė mygtuką, kurio nėra? Parašykite jam tai ir nusiųskite naują kopiją.
  - Ekrano su slaptažodžiu ar kortelės numeriu nesiųskite.
open: https://chatgpt.com
explain:
  diagram: flow
  parts: [you, {show: smartphone, look: amber}, helper]
  alt: 'Iš kairės į dešinę: jūs, geltonas telefonas ir pagalbininkas.'
  lines:
    - Tai tarsi parodyti savo ekraną žmogui, kuris nusimano.
    - Jis pažiūri ir pasako, ką spausti.
    - Jis mato tik tai, ką parodote. Kartais jis suklysta.
steps:
  - title: Pažiūrėkite, kaip DI atsako
    kind: read
    text: Štai kaip DI atsako, pamatęs parduotuvės puslapio ekrano kopiją.
    example:
      app: ChatGPT
      turns:
        - me: Noriu tik nusipirkti šį filtrą. Ką spausti? Sakyk po vieną žingsnį.
        - ai: |
            Spauskite **Pirkti be registracijos**.

            Paskyros nereikės. Atsidarys langas pristatymo adresui įrašyti. Kai jį pamatysite, atsiųskite naują ekrano kopiją – pasakysiu kitą žingsnį.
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
    sensitive: false
    only: [android]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Ekrano su slaptažodžiu ar kortelės numeriu nesiųskite.
    prompt: Noriu tik nusipirkti šį filtrą. Ką spausti? Sakyk po vieną žingsnį.
    there: Ten spauskite **+** (1), **Nuotraukos** (2) ir pasirinkite kopiją. Palaikę pirštą ant laukelio, įklijuokite klausimą ir spauskite rodyklę.
    image:
      src: media/shared/chatgpt/phone-plus-android.svg
      alt: '„ChatGPT“ „Android“ telefone, viršuje – chatgpt.com. Dešinėje padidinta: 1 – pliusas teksto laukelio kairėje, 2 – virš jo atsidariusio meniu antroji eilutė su paveikslėliu.'
      marked: [+, Nuotraukos]
    tip: Meniu atrodo kitaip? Paspauskite eilutę, kurioje minimos nuotraukos. Prašoma prisijungti? Tinka nemokama paskyra.
  - title: Parodykite ją DI
    kind: do
    sensitive: false
    only: [iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Ekrano su slaptažodžiu ar kortelės numeriu nesiųskite.
    prompt: Noriu tik nusipirkti šį filtrą. Ką spausti? Sakyk po vieną žingsnį.
    there: Ten spauskite **+** (1), **Nuotraukų biblioteka** (2) ir kopiją. Palaikę pirštą ant laukelio, įklijuokite klausimą ir spauskite rodyklę.
    image:
      src: media/shared/chatgpt/phone-plus-iphone.svg
      alt: '„ChatGPT“ „iPhone“ telefone, apačioje – chatgpt.com. Dešinėje padidinta: 1 – pliusas teksto laukelio kairėje, 2 – virš jo atsidariusio meniu pirmoji eilutė su paveikslėliu.'
      marked: [+, Nuotraukų biblioteka]
    tip: Meniu atrodo kitaip? Paspauskite eilutę, kurioje minimos nuotraukos. Prašoma prisijungti? Tinka nemokama paskyra.
  - title: Parodykite ją DI
    kind: do
    sensitive: false
    only: [windows, mac]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: 'Įklijuokite ekrano kopiją ir parašykite: „Noriu tik nusipirkti filtrą. Ką spausti?“ Ekrano su slaptažodžiu ar kortelės numeriu nesiųskite.'
    there: Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V. Parašykite klausimą (1) ir paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/photo-question.svg
      alt: '„ChatGPT“ kompiuterio naršyklėje, viršuje – chatgpt.com. Teksto laukelyje – įklijuotas paveikslėlis, po juo klausimas (1), o dešiniajame krašte – apvalus siuntimo mygtukas su rodykle (2).'
    tip: 'Kopija neatsirado? Spustelėkite laukelį ir įklijuokite dar kartą. Prašoma prisijungti? Tinka nemokama paskyra. Kaip ją susikurti, rodo pamoka apie „ChatGPT“ paskyrą ir klausimą balsu.'
  - title: Dabar – jūsų ekranas
    kind: do
    only: [android]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Atidarykite ekraną, kuriame įstrigote, ir padarykite jo kopiją.
    prompt: Siunčiu savo ekrano kopiją. Ką spausti toliau? Sakyk po vieną žingsnį.
    there: Ten spauskite **+** (1), **Nuotraukos** (2) ir pasirinkite kopiją. Įklijuokite klausimą, prirašykite, ko norite, ir spauskite rodyklę.
    image:
      src: media/shared/chatgpt/phone-plus-android.svg
      alt: '„ChatGPT“ „Android“ telefone, viršuje – chatgpt.com. Dešinėje padidinta: 1 – pliusas teksto laukelio kairėje, 2 – virš jo atsidariusio meniu antroji eilutė su paveikslėliu.'
      marked: [+, Nuotraukos]
    tip: 'Mygtuko, kurį nurodė DI, nėra? Parašykite: „Tokio mygtuko nematau.“ „ChatGPT“ praneša, kad pasiekėte ribą? Tęskite rytoj arba prisijunkite.'
  - title: Dabar – jūsų ekranas
    kind: do
    only: [iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Atidarykite ekraną, kuriame įstrigote, ir padarykite jo kopiją.
    prompt: Siunčiu savo ekrano kopiją. Ką spausti toliau? Sakyk po vieną žingsnį.
    there: Ten spauskite **+** (1), **Nuotraukų biblioteka** (2) ir kopiją. Įklijuokite klausimą, prirašykite, ko norite, ir spauskite rodyklę.
    image:
      src: media/shared/chatgpt/phone-plus-iphone.svg
      alt: '„ChatGPT“ „iPhone“ telefone, apačioje – chatgpt.com. Dešinėje padidinta: 1 – pliusas teksto laukelio kairėje, 2 – virš jo atsidariusio meniu pirmoji eilutė su paveikslėliu.'
      marked: [+, Nuotraukų biblioteka]
    tip: 'Mygtuko, kurį nurodė DI, nėra? Parašykite: „Tokio mygtuko nematau.“ „ChatGPT“ praneša, kad pasiekėte ribą? Tęskite rytoj arba prisijunkite.'
  - title: Dabar – jūsų ekranas
    kind: do
    only: [windows, mac]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: 'Padarykite ekrano, kuriame įstrigote, kopiją. Įklijuokite ją, parašykite, ko norite, ir paklauskite: „Ką spausti?“'
    there: Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V. Parašykite klausimą (1) ir paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/photo-question.svg
      alt: '„ChatGPT“ kompiuterio naršyklėje, viršuje – chatgpt.com. Teksto laukelyje – įklijuotas paveikslėlis, po juo klausimas (1), o dešiniajame krašte – apvalus siuntimo mygtukas su rodykle (2).'
    tip: 'Mygtuko, kurį nurodė DI, nėra? Parašykite: „Tokio mygtuko nematau.“ Nieko nekopijuokite, kol neįklijavote ekrano kopijos, – kitaip ji dings. „ChatGPT“ praneša, kad pasiekėte ribą? Tęskite rytoj arba prisijunkite.'
---
Tinka bet kuri svetainė ar programėlė: bilietai, registracija, telefono nustatymai.

DI parodo kelią. Ką spausti – sprendžiate jūs.
