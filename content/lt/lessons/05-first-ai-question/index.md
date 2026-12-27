---
# Facts checked (not learner text):
# - ChatGPT works without an account "in supported countries, including Europe and the UK"; chats are
#   not saved while logged out: https://help.openai.com/en/articles/9125172-how-can-i-use-chatgpt-without-an-account
# - Asked live 2026-12-23 on chatgpt.com, signed out, in Lithuanian, on a phone-sized screen (360x640,
#   Chromium set up as a phone, not a real phone): „Kaip pašalinti kalkes iš virdulio?“, then „Trumpiau.“,
#   then „Ką pagaminti vakarienei iš bulvių ir kiaušinių?“. All three in one chat, no sign-in wall.
#   Step 1 shows the first two answers, shortened: the first went on with a second way (vinegar) and
#   advice; emojis dropped. ChatGPT answers with „tu“: kept, that is how it talks.
# - Read off the same page that day: a cookie window first, „Naudojame slapukus“, keys „Atmesti nebūtinus“ /
#   „Priimti visus“ (the Open key names it); the box says „Klauskite „ChatGPT““; a microphone
#   („Diktavimo pradžia“) shows while signed out (step 4 tip; dictation itself not tried); the send key
#   is round, with an arrow; „Prisijungti“ at the top right; under the box „„ChatGPT“ yra DI ir gali klysti.“
# - 2026-12-23, rewritten (See, Do, Your own, Test). A do step cannot carry an example (rule kind wants a
#   picture, rule example refuses both), so the „Trumpiau“ turn of step 3 is shown in step 1.
# Every picture is a drawing of ChatGPT in a phone's browser, without its words (public/media/shared/chatgpt/).
# Translating: translate ChatGPT's answers in step 1 as they are, or ask the question once in your
#   language, signed out, and use that answer, shortened.
id: 05-first-ai-question
status: published
order: 5
group: ai
reviewed: 2026-12-23
title: Pirmasis klausimas dirbtiniam intelektui
summary: Užduokite pirmąjį klausimą „ChatGPT“ paprastais žodžiais. Paskyros nereikia.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [ask-ai]
uses: [type-text]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Dirbtinis intelektas (DI) – tai programa, su kuria kalbatės paprastais žodžiais.
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros nereikia.
  - Parašykite klausimą taip, kaip klaustumėte žmogaus, ir paspauskite rodyklę.
  - Atsakymas per ilgas? Parašykite **Trumpiau**.
  - DI kartais klysta, nors kalba užtikrintai. Svarbius dalykus pasitikrinkite.
open: https://chatgpt.com
explain:
  image: media/shared/explain/ai-helper.svg
  alt: Žmogus prie stalo užduoda klausimą. Pagalbininkas, už kurio – pilnos knygų lentynos, paduoda tris atsakymus. Du pažymėti žalia varnele, vienas – raudonu kryžiuku.
  lines:
    - DI – tarsi pagalbininkas, perskaitęs visą biblioteką.
    - Klausiate savais žodžiais. Jis iškart atsako, irgi paprastais žodžiais.
    - Atsakymą sudeda iš to, ką prisimena. Kartais suklysta, bet kalba vis tiek užtikrintai.
    - Todėl tai, kas svarbu, pasitikrinkite ir kitur.
steps:
  - title: 'Pažiūrėkite: klausimas ir atsakymas'
    kind: read
    text: Klauskite paprastais žodžiais, kaip žmogaus. Atsakymas per ilgas? Parašykite „Trumpiau“.
    example:
      app: ChatGPT
      turns:
        - me: Kaip pašalinti kalkes iš virdulio?
        - ai: |
            Kalkes iš virdulio lengvai pašalinsi naudodamas actą arba citrinos rūgštį. Štai du veiksmingi būdai:

            **1. Su citrinos rūgštimi**

            - Įpilk į virdulį apie 0,5–1 l vandens.
            - Įberk 1–2 valgomuosius šaukštus citrinos rūgšties.
            - Užvirink vandenį.
            - Palik 15–20 minučių.
            - Išpilk vandenį ir gerai išskalauk virdulį.
            - Dar kartą užvirink švarų vandenį ir jį išpilk.

            **2. Su actu** …
        - me: Trumpiau.
        - ai: |
            Į virdulį įpilk 1 litrą vandens, įberk 1–2 šaukštus citrinos rūgšties.

            1. Užvirink.
            2. Palik 15–20 min.
            3. Išpilk ir išskalauk.
            4. Užvirink švarų vandenį ir išpilk.
  - title: Paklauskite to paties
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ galima naudotis ir be paskyros. Atsakymas atsiras per kelias sekundes.
    there: Ten palaikykite pirštą ant laukelio, paspauskite **Įklijuoti**, tada paspauskite rodyklę.
    prompt: Kaip pašalinti kalkes iš virdulio?
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pirštas laikomas teksto laukelyje. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
    tip: Meniu neatsirado? Paspauskite laukelį vieną kartą, tada vėl palaikykite pirštą.
  - title: Paklauskite to paties
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ galima naudotis ir be paskyros. Atsakymas atsiras per kelias sekundes.
    there: Ten spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada paspauskite Enter.
    prompt: Kaip pašalinti kalkes iš virdulio?
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios užrašų eilutės, laukelis apibrėžtas. Mikrofono ženklas – apačioje dešinėje, šalia apvalaus siuntimo mygtuko.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir, laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V.
  - title: 'Parašykite: Trumpiau'
    kind: do
    only: [android, iphone]
    text: |
      Tame pačiame pokalbyje parašykite **Trumpiau** (1) ir paspauskite rodyklę (2). Atsiras trumpesnis atsakymas.
    image:
      src: media/shared/chatgpt/phone-shorter.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje padidinta: po pirmuoju atsakymu 1 žymi laukelyje įrašytą, dar neišsiųstą trumpą prašymą, 2 – apvalų mygtuką su rodykle.'
      marked: [Trumpiau, rodyklę]
    tip: Per sudėtinga? Parašykite „Paaiškink paprasčiau“. Klausimo kartoti nereikia – DI prisimena pokalbį.
  - title: 'Parašykite: Trumpiau'
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Tame pačiame pokalbyje parašykite „Trumpiau“ ir paspauskite Enter. Atsiras trumpesnis atsakymas.
    image:
      src: media/shared/chatgpt/send.svg
      alt: „ChatGPT“ puslapis, teksto laukelyje parašytas trumpas prašymas. Laukelio dešinėje apibrėžtas apvalus mygtukas su rodykle – jį spausti galima vietoj Enter.
    tip: Per sudėtinga? Parašykite „Paaiškink paprasčiau“. Klausimo kartoti nereikia – DI prisimena pokalbį.
  - title: Dabar – jūsų klausimas
    kind: do
    only: [android, iphone]
    text: |
      Paklauskite to, kas jums šiandien rūpi. Pavyzdžiui: **Ką pagaminti vakarienei iš bulvių ir kiaušinių?**

      Tame pačiame pokalbyje parašykite klausimą ir paspauskite rodyklę.
    image:
      src: media/shared/chatgpt/phone-send.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com, teksto laukelyje – parašytas klausimas. Dešinėje padidinta: apibrėžtas apvalus siuntimo mygtukas su rodykle.'
    tip: Nepatogu rašyti? Laukelyje paspauskite mikrofoną ir pasakykite klausimą.
  - title: Dabar – jūsų klausimas
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Paklauskite to, kas jums šiandien rūpi. Pavyzdžiui: **Ką pagaminti vakarienei iš bulvių ir kiaušinių?**

      Tame pačiame pokalbyje parašykite klausimą ir paspauskite Enter.
    image:
      src: media/shared/chatgpt/send.svg
      alt: „ChatGPT“ puslapis, teksto laukelyje parašytas klausimas. Laukelio dešinėje apibrėžtas apvalus mygtukas su rodykle.
    tip: Nepatogu rašyti? Laukelyje paspauskite mikrofoną ir pasakykite klausimą.
---
Dirbtinis intelektas (DI) – tai programa, su kuria kalbatės paprastais žodžiais. Ji atsako per kelias sekundes. Specialių komandų nėra.
