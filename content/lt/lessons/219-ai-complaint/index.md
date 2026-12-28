---
# Facts checked 2026-12-26 (not learner text):
# - Why this lesson: a faulty product, a late repair or a wrong bill. An angry or vague complaint gets nowhere; a short,
#   polite one with the facts and what you want gets an answer. AI drafts it from the learner's facts, the learner
#   checks every fact and sends it. Lessons 07 and 10 write a message with AI, lesson 13 says what not to tell AI: this
#   one adds what a complaint needs.
# - What a complaint holds: "State the date and place you bought the product", the account or "transaction number",
#   "Explain the problem", "Tell the business what you want, like a refund, repair, exchange"; "Be polite and
#   reasonable in your letter" (https://consumer.ftc.gov/articles/sample-customer-complaint-letter, read 2026-12-26).
#   "describe your problem and the outcome you want", "include key dates, such as when you purchased"
#   (https://www.accc.gov.au/consumers/problem-with-a-product-or-service-you-bought/contacting-a-business-to-fix-a-problem/help-writing-a-complaint-letter-to-business-tool,
#   read 2026-12-26).
# - The word: the EU's own page in Lithuanian says „skundas“, „Pirma, pabandykite ginčą su prekiautoju išspręsti
#   tiesiogiai“ and „Susiraskite prekiautojo klientų aptarnavimo skyriaus duomenis jų interneto svetainėje“ (step 5
#   tip; https://europa.eu/youreurope/citizens/consumers/consumers-dispute-resolution/informal-dispute-resolution/index_lt.htm,
#   read 2026-12-26). Rights, deadlines and authorities differ by country, so the lesson names none (no country: places).
# - "Output may not always be accurate"; "You must evaluate Output for accuracy" before using or sharing it (step 5:
#   check every date, amount and number): https://openai.com/policies/eu-terms-of-use/ (read 2026-12-26).
# - New conversations are used to train the models unless "Improve the model for everyone" is off, so no personal code,
#   card number or password goes into the chat (step 4, short 3, question 3):
#   https://help.openai.com/en/articles/7730893-data-controls-faq (read 2026-12-26).
# - The Do block is lesson 12's: open: chatgpt.com with name ChatGPT; its cookie window is named by the Open key
#   (meta.cookieWindows). „Kopijuoti“ · „Įklijuoti“: system strings (docs/ui-labels.md). The two sheets under the answer
#   copy it: read live on chatgpt.com 2026-12-24 (lesson 07). Step 2's line 3 is lesson 12's with docs/style/lt.md's
#   fixes: „ant laukelio“; on a computer the keys in brackets after „įklijuokite“, so the line stays under 90 characters.
# - No prompt of this lesson was sent to ChatGPT (builders send no forms). Step 1's answer is made up, so it stands under
#   „DI programėlė“, never under a product's name (builder rule 6); its letter only repeats the facts. A walker asks
#   step 2's prompt once on chatgpt.com, signed out, and notes what ChatGPT adds.
# - 2026-12-28, after a walk as a newcomer: step 4's tip lets the learner practise on an old case, so step 5's tip says
#   not to send a letter written only to try; the computer's tip names the key as the page shows it, **1. Kopijuoti**;
#   its line 3 is under 90 characters. Read again 2026-12-28: the FTC page (the four quoted lines unchanged) and the
#   EU page in Lithuanian (a copy of 2026-10-31, last checked by its authors 2026-09-21; if the trader does not help, it names an alternative
#   dispute resolution body or the European Consumer Centre of one's country). The lesson still quotes no deadline and
#   no authority.
# Pictures: lesson 12's, 10's and 07's drawings of ChatGPT in a phone's and a computer's browser
#   (public/media/shared/chatgpt/), shared by every language; no new drawing.
# Translating: the kettle, the date, the order number, the washing machine and the bill are made up; write the date as
#   your language does.
id: 219-ai-complaint
status: published
order: 489
group: life
reviewed: 2026-12-26
title: Aiškus skundas – padės DI
summary: Sugedo prekė, vėluoja remontas ar neteisinga sąskaita? Faktus pateikite DI – jis parašys trumpą, mandagų skundą.
minutes: 5
recipe: how-to
level: advanced
ai-stage: create
teaches: [ai-complaint]
uses: [copy-paste, ask-ai, ai-draft, ai-limits, ai-private-data]
skills: {ai-complaint: Parašyti aiškų skundą padedant DI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**.
  - 'Parašykite faktus ir ko norite: kad pataisytų, pakeistų ar grąžintų pinigus. Pridėkite: „Parašyk trumpą, mandagų skundą.“'
  - Asmens kodo, kortelės numerio ir slaptažodžių DI nerašykite.
  - Po atsakymu spauskite du lapelius ir įklijuokite tekstą į el. laišką įmonei.
  - Patikrinkite kiekvieną datą, sumą ir numerį – kas netiesa, pakeiskite. Tada išsiųskite.
open: https://chatgpt.com
explain:
  diagram: compare
  left: {parts: [you, message-square], mark: cross}
  right: {parts: [you, {show: list-checks, look: amber}], mark: tick}
  alt: 'Kairėje – jūs ir tuščias kalbos burbulas, raudonas kryžiukas. Dešinėje – jūs ir geltonas sąrašas su varnelėmis, žalia varnelė.'
  lines:
    - Skundas – tarsi gedimo aprašymas meistrui.
    - „Kažkas negerai“ – meistras nežino, nuo ko pradėti.
    - „Nuo antradienio nebeįsijungia“ – jis iškart žino, ką daryti.
    - Aprašymą DI parašo tvarkingai, bet faktus žinote tik jūs.
steps:
  - title: 'Pažiūrėkite: iš faktų – skundas'
    kind: read
    text: Piktas ar miglotas skundas dažnai lieka be atsakymo. Atsakymo sulaukia trumpas ir mandagus, su faktais ir aiškiu prašymu. Faktus pateikiate jūs, o laišką parašo DI.
    example:
      app: DI programėlė
      turns:
        - me: 'Parašyk trumpą, mandagų skundą parduotuvei. Nieko neišgalvok. Faktai: lapkričio 3 d. pirkau virdulį, užsakymo Nr. 4821. Po dviejų savaičių jis nebeįsijungia. Noriu naujo virdulio arba pinigų atgal.'
        - ai: |
            Laba diena!

            Lapkričio 3 d. pirkau virdulį (užsakymo Nr. 4821). Po dviejų savaičių jis nebeįsijungia.

            Prašau pakeisti jį nauju arba grąžinti pinigus. Lauksiu jūsų atsakymo.

            Pagarbiai\
            [Jūsų vardas]
  - title: Pabandykite tą patį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ parašys skundą. Palyginkite jį su faktais: ar nieko nepridėjo?
    there: Ten palaikykite pirštą ant laukelio, spauskite **Įklijuoti**, tada paspauskite rodyklę.
    prompt: |
      Parašyk trumpą, mandagų skundą parduotuvei. Nieko neišgalvok. Faktai: lapkričio 3 d. pirkau virdulį, užsakymo Nr. 4821. Po dviejų savaičių jis nebeįsijungia. Noriu naujo virdulio arba pinigų atgal.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pirštas laikomas ant teksto laukelio. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
    tip: Meniu neatsirado? Paspauskite laukelį vieną kartą, tada vėl palaikykite pirštą ant jo. Rodyklė dešinėje atsiranda tik įklijavus tekstą.
  - title: Pabandykite tą patį
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ parašys skundą. Palyginkite jį su faktais: ar nieko nepridėjo?
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada rodyklę.
    prompt: |
      Parašyk trumpą, mandagų skundą parduotuvei. Nieko neišgalvok. Faktai: lapkričio 3 d. pirkau virdulį, užsakymo Nr. 4821. Po dviejų savaičių jis nebeįsijungia. Noriu naujo virdulio arba pinigų atgal.
    image:
      src: media/shared/chatgpt/send.svg
      alt: „ChatGPT“ kompiuterio naršyklėje, viršuje – chatgpt.com. Teksto laukelyje – įklijuotas tekstas, dešiniajame jo krašte apibrėžtas apvalus mygtukas su rodykle.
    tip: Nieko neatsirado? Pirmiausia šiame puslapyje paspauskite **1. Kopijuoti**. Prašoma prisijungti? Tinka nemokama paskyra.
  - title: Dabar – jūsų skundas
    kind: do
    sensitive: false
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Rašykite tik tai, ko reikia skundui. Asmens kodo, kortelės numerio ir slaptažodžių nerašykite.
    prompt: 'Parašyk trumpą, mandagų skundą. Nieko neišgalvok. Kas, kada, kas negerai ir ko noriu:'
    there: Ten įklijuokite tekstą, prirašykite savo faktus ir spauskite rodyklę.
    image:
      src: media/shared/chatgpt/paste-devices.svg
      alt: '„ChatGPT“ telefone ir kompiuteryje. Telefone pirštas laikomas ant laukelio, meniu apibrėžtas pirmasis pasirinkimas – įklijuoti. Kompiuteryje pelės žymeklis – laukelyje, apibrėžti klavišai Ctrl ir V.'
      marked: [Įklijuoti, Ctrl, V]
    tip: Datą ir užsakymo numerį rasite kvite, sąskaitoje ar patvirtinimo laiške. Šiuo metu nėra kuo skųstis? Prisiminkite seną atvejį.
  - title: Patikrinkite ir išsiųskite
    kind: do
    away: true
    text: Po atsakymu paspauskite du lapelius ir įklijuokite tekstą į laišką įmonei. Patikrinkite datas, sumas ir numerius – kas netiesa, pakeiskite. Įrašykite vardą ir išsiųskite.
    image:
      src: media/shared/chatgpt/phone-copy.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje padidinta: po atsakymu – eilė mažų ženklų. Apibrėžtas pirmasis, du lapeliai.'
    tip: Įmonės el. pašto adresas dažnai būna sąskaitoje ar svetainės kontaktuose. Svetainėje yra forma? Įklijuokite tekstą į ją. Rašėte tik pabandyti? Laiško nesiųskite.
---
Skundas be faktų dažnai lieka be atsakymo. DI iš jūsų faktų per minutę parašo trumpą, mandagų laišką.

Laišką siunčiate jūs, ne DI. Todėl prieš siųsdami patikrinkite kiekvieną datą, sumą ir numerį.
