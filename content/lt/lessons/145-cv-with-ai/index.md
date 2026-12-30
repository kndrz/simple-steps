---
id: 145-cv-with-ai
status: published
order: 385
group: work
reviewed: 2026-12-26
title: Gyvenimo aprašymas – padės DI
summary: Ieškote darbo? Savais žodžiais surašykite, ką dirbote ir mokate, o DI sudėlios tvarkingą gyvenimo aprašymą.
minutes: 5
recipe: how-to
level: advanced
ai-stage: create
teaches: [ai-cv]
skills: {ai-cv: Parašyti gyvenimo aprašymą padedant DI}
uses: [copy-paste, ask-ai, ai-draft]
platforms: [android, iphone, windows, mac, chromebook]
# Facts checked (not learner text), read 2026-12-26:
# - Why this lesson: changing jobs at any age means a first CV in years, and a list of jobs in plain words is enough
#   for AI to lay it out. The model is lesson 09 (a price quote from notes): See, Do in a new chat, Your own in the
#   same chat; then lesson 07's last step, copy it out and finish it there (walk round 24: "delete it" said where, and
#   the copy step is an action, so it is a step's text, not a tip).
# - "Output may not always be accurate": https://openai.com/policies/eu-terms-of-use/ (as lessons 09 and 10).
# - Chats may be used to improve the model unless the setting is switched off, so the name, phone, address, date of
#   birth and personal code (asmens kodas) stay out of the chat: old CVs and Europass-style forms carry them (short 3,
#   step 3 and its title, check question 2): https://help.openai.com/en/articles/7730893-data-controls-faq
# - The EU's youth portal, in Lithuanian („Išskirtinį gyvenimo aprašymą padėsiantis parengti kontrolinis sąrašas“,
#   https://youth.europa.eu/sites/default/files/making_your_cv_standout_lt_2.pdf): a CV fits „į ne daugiau kaip du
#   puslapius“; „Kiekvienam darbui, dėl kurio teikiate paraišką, susikurkite atskirą CV“ (step 4's tip, question 3).
# - chatgpt.com, signed out, from the EU (lessons 09 and 10, read live 2026-12-19): a cookie window first; no account
#   needed.
# - Step 1's answer is made up to show an added line, so it stands under „DI programėlė“, never under a product's
#   name (builder rule 6). Step 2's prompt has not been asked live yet: a walker asks it once on chatgpt.com and
#   notes what ChatGPT adds.
# - 2026-12-28, after a walk as a newcomer: the last step sends the text „į dokumentą ar laišką“, and no step makes a
#   document, so its tip names the way that needs none: a letter to yourself. The EU youth portal's two lines read
#   again (a copy of 2026-10-13), unchanged. Step 2's prompt is still not asked live.
# Pictures: lesson 09's drawings (public/media/shared/explain/clean-copy.svg, public/media/shared/chatgpt/) and lesson 07's
#   copy drawing (chatgpt/phone-copy.svg), shared by every language.
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros nereikia.
  - 'Savais žodžiais parašykite, kur ir kada dirbote, ką darėte ir ką mokate. Pridėkite: „Parašyk trumpą gyvenimo aprašymą. Nieko nepridėk.“'
  - Vardo, telefono, adreso, gimimo datos ir asmens kodo DI nerašykite.
  - Po atsakymu paspauskite du lapelius ir įklijuokite tekstą į dokumentą ar laišką.
  - Ten perskaitykite kiekvieną eilutę ir ištrinkite, ko nedarėte. Tada įrašykite vardą ir telefoną.
open: https://chatgpt.com
explain:
  image: media/shared/explain/clean-copy.svg
  alt: Dirbtuvėse žmogus padėjo ant stalo lapelį su pakeverzotais užrašais. Pagalbininkas grąžina švarų lapą. Trys jo eilutės pažymėtos žalia varnele, viena – raudonu kryželiu.
  lines:
    - 'Atnešate lapelį su savo darbais: kur dirbote, kiek metų, ką mokate.'
    - DI – tarsi pažįstamas, kuris iš to padaro tvarkingą lapą darbdaviui.
    - Jūsų darbų jis nežino. Pagražinta eilutė atrodo taip pat tvarkingai kaip tikra.
    - Todėl kiekvieną eilutę patikrinate patys, prieš siųsdami.
steps:
  - title: 'Pažiūrėkite: iš užrašų – gyvenimo aprašymas'
    kind: read
    text: 'Paryškintos eilutės užrašuose nebuvo: ją pridėjo DI, nors prašėte nepridėti. Tokią eilutę reikės ištrinti.'
    example:
      app: DI programėlė
      turns:
        - me: 2016–2025 autoservisas, mechanikas – stabdžiai, tepalai, gedimų paieška kompiuteriu. 2010–2016 sandėlis, krovėjas. Turiu krautuvo pažymėjimą, B ir C kategorijas. Parašyk trumpą gyvenimo aprašymą. Nieko nepridėk.
        - ai: |
            Gyvenimo aprašymas

            Darbo patirtis
            - 2016–2025 – automobilių mechanikas, autoservisas. Stabdžių ir tepalų keitimas, gedimų paieška kompiuterine diagnostika.
            - **Vadovavau keturių mechanikų komandai.**
            - 2010–2016 – sandėlio darbuotojas, krovėjas.

            Pažymėjimai
            - Vairuotojo pažymėjimas: B ir C kategorijos.
            - Krautuvo pažymėjimas.
  - title: Pabandykite tą patį
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Palyginkite „ChatGPT“ parašytą gyvenimo aprašymą su užrašais: ar ko nors nepridėjo?
    prompt: |
      2016–2025 autoservisas, mechanikas – stabdžiai, tepalai, gedimų paieška kompiuteriu. 2010–2016 sandėlis, krovėjas. Turiu krautuvo pažymėjimą, B ir C kategorijas.
      Parašyk trumpą gyvenimo aprašymą. Nieko nepridėk.
    there: Ten įklijuokite tekstą į laukelį ir paspauskite rodyklę.
    image:
      src: media/shared/chatgpt/paste-devices.svg
      alt: '„ChatGPT“ telefone ir kompiuteryje. Telefone pirštas laikomas ant laukelio, meniu apibrėžtas pirmasis pasirinkimas – įklijuoti. Kompiuteryje pelės žymeklis – laukelyje, apibrėžti klavišai Ctrl ir V.'
      marked: [Įklijuoti, Ctrl, V]
    tip: 'Telefone palaikykite pirštą ant laukelio: atsiras mažas meniu, jame paspauskite **Įklijuoti**. Kompiuteryje spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V.'
  - title: Jūsų gyvenimo aprašymas – be asmens kodo ir adreso
    kind: do
    only: [android, iphone]
    text: |
      Tame pačiame pokalbyje, laukelyje (1), parašykite, kur ir kada dirbote ir ką mokate. Vardo, telefono, adreso, gimimo datos ir asmens kodo nerašykite. Pridėkite: „Parašyk trumpą gyvenimo aprašymą. Nieko nepridėk.“ Paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/phone-shorter.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje padidinta: po pirmuoju atsakymu 1 žymi laukelyje įrašytą, dar neišsiųstą prašymą, 2 – apvalų mygtuką su rodykle.'
      marked: [rodyklę]
    tip: Užtenka kelių eilučių, kaip pavyzdyje – metai, darbovietė ir ką darėte.
  - title: Jūsų gyvenimo aprašymas – be asmens kodo ir adreso
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Tame pačiame pokalbyje, laukelyje (1), parašykite, kur ir kada dirbote ir ką mokate. Vardo, telefono, adreso, gimimo datos ir asmens kodo nerašykite. Pridėkite: „Parašyk trumpą gyvenimo aprašymą. Nieko nepridėk.“ Paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/shorter.svg
      alt: '„ChatGPT“ kompiuterio naršyklėje, viršuje – chatgpt.com. Po pirmuoju atsakymu 1 žymi laukelyje įrašytą, dar neišsiųstą prašymą, 2 – apvalų mygtuką su rodykle.'
      marked: [rodyklę]
    tip: Užtenka kelių eilučių, kaip pavyzdyje – metai, darbovietė ir ką darėte.
  - title: Nukopijuokite ir užbaikite
    kind: do
    only: [android, iphone]
    away: true
    text: |
      Po atsakymu paspauskite du lapelius ir įklijuokite tekstą į dokumentą ar laišką. Ten perskaitykite kiekvieną eilutę: ko nedarėte, ištrinkite. Tada įrašykite vardą ir telefoną.
    image:
      src: media/shared/chatgpt/phone-copy.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje padidinta: po atsakymu – eilė mažų ženklų. Apibrėžtas pirmasis, du lapeliai.'
    tip: Dokumento neturite? Įklijuokite tekstą į laišką sau – taip jis neprapuls. Patogiau taisyti pokalbyje? Parašykite DI, ką ištrinti, pavyzdžiui, „Ištrink eilutę apie komandą“. Tada nukopijuokite naują atsakymą. Siunčiate kitam darbdaviui? Įklijuokite skelbimą ir paprašykite pritaikyti, bet nieko nepridėti.
  - title: Nukopijuokite ir užbaikite
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: |
      Po atsakymu paspauskite du lapelius ir įklijuokite tekstą į dokumentą ar laišką. Ten perskaitykite kiekvieną eilutę: ko nedarėte, ištrinkite. Tada įrašykite vardą ir telefoną.
    image:
      src: media/shared/chatgpt/copy.svg
      alt: '„ChatGPT“ kompiuterio naršyklėje, viršuje – chatgpt.com. Po atsakymu – eilė mažų ženklų. Apibrėžtas pirmasis, du lapeliai.'
    tip: Dokumento neturite? Įklijuokite tekstą į laišką sau – taip jis neprapuls. Patogiau taisyti pokalbyje? Parašykite DI, ką ištrinti, pavyzdžiui, „Ištrink eilutę apie komandą“. Tada nukopijuokite naują atsakymą. Siunčiate kitam darbdaviui? Įklijuokite skelbimą ir paprašykite pritaikyti, bet nieko nepridėti.
---
Ką dirbote, žinote jūs. DI iš jūsų užrašų padaro tvarkingą tekstą.

Kiekvieną eilutę perskaitykite: DI gali pridėti darbų ar įgūdžių, kurių neturite, o darbdavys apie juos paklaus.
