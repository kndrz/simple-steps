---
id: 09-quote-invoice
status: published
order: 9
group: work
reviewed: 2026-12-24
title: Kainos pasiūlymas iš jūsų užrašų
summary: Darbą ir kainą žinote. DI iš jūsų užrašų per minutę padaro aiškų pasiūlymą klientui.
minutes: 5
recipe: how-to
level: advanced
ai-stage: create
teaches: [ai-draft]
uses: [copy-paste, ask-ai]
platforms: [android, iphone, windows, mac, chromebook]
# Facts checked (not learner text):
# - "Output may not always be accurate": https://openai.com/policies/eu-terms-of-use/
# - Lithuania: the tax office's phone, read live on vmi.lt › Kontaktai 2026-12-24: „Konsultacijos mokesčių klausimais
#   ir paslaugos gyventojams: +370 5 260 5060“, „Kreipkitės telefonu +370 5 260 5060“ (https://www.vmi.lt/evmi/kontaktai).
#   The old short number 1882 is no longer on vmi.lt (phone directories say it ran until 2024-10-01).
#   Read again 2026-12-28: the same number, no 1882.
# - chatgpt.com, signed out, from the EU, read live 2026-12-19 (clarity round 2): a cookie window first,
#   „Naudojame slapukus“, keys "Atmesti nebūtinus" / "Priimti visus" (the Open key names it).
# - Step 2's prompt asked live 2026-12-24 on chatgpt.com, signed out, in Lithuanian, at 360 x 640 (Chromium set up as
#   a phone, not a real phone), word for word. ChatGPT wrote „KAINOS PASIŪLYMAS – VONIOS PLYTELIŲ KLIJAVIMAS“, the five
#   facts as a list, „Į darbų kainą įskaičiuotas plytelių klijavimo darbas.“ and „Lauksiu jūsų patvirtinimo!“: it
#   promised nothing new. So step 1's added sentence (a guarantee) is made up, and that answer stands under
#   „DI programėlė“, never under a product's name (builder rule 6). Its words follow ChatGPT's answer and closing line.
# - 2026-12-24, rewritten (See, Do, Your own, Test): 8 entries (the last step written per device) → 3 steps for every
#   device: read, do, do. Step 2 is lesson 12's paste Do block; step 3 goes on in the same chat. Copying and sending
#   are taught in lessons 25 and 07; the invoice step is one line in step 3's tip.
# - 2026-12-24, after the pre-merge walk: step 3 asks for the request sentence too and ends with the quote pasted
#   into a letter to the client; step 2 draws pasting on a phone and on a computer side by side (paste-devices.svg);
#   question 2 of the check is about a changed term, which step 1 teaches, not a gap in brackets.
# - 2026-12-26, 320 px check: step 2 is split by device. Phones get phone-paste.svg (the paste menu enlarged), computers
#   paste-computer.svg (the computer half of paste-devices.svg, Ctrl and V ringed).
# Pictures: drawings of ChatGPT in a phone's browser, and on step 2 beside a computer's (public/media/shared/chatgpt/),
#   shared by every language; step 3 draws the phone beside a computer's window (shorter-devices.svg).
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros nereikia.
  - 'Parašykite užrašus: koks darbas, kokio dydžio, kada ir už kiek. Pridėkite: „Parašyk trumpą ir aiškų kainos pasiūlymą klientui.“'
  - Kiekvieną skaičių palyginkite su užrašais. Ko nežadėjote, ištrinkite.
  - Tinka? Po atsakymu spauskite du lapelius ir įklijuokite tekstą laiške klientui.
open: https://chatgpt.com
explain:
  image: media/shared/explain/clean-copy.svg
  alt: Dirbtuvėse žmogus padėjo ant stalo lapelį su pakeverzotais užrašais. Pagalbininkas grąžina švarų lapą. Trys jo eilutės pažymėtos žalia varnele, viena – raudonu kryželiu.
  lines:
    - 'Atnešate lapelį su savo užrašais: darbas, medžiagos, dienos, kaina.'
    - DI – tarsi žmogus kontoroje, kuris iš to padaro tvarkingą lapą klientui.
    - Jūsų kainų jis nežino. Klaidingas skaičius atrodo taip pat tvarkingai kaip teisingas.
    - Todėl kiekvieną skaičių patikrinate patys, kol lapas dar neišėjo iš dirbtuvių.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 3 tip: VMI, the Lithuanian tax office, and its phone number
steps:
  - title: 'Pažiūrėkite: iš užrašų – pasiūlymas'
    kind: read
    text: 'Paryškinto sakinio užrašuose nebuvo: jį pridėjo DI. Tokį ištrinkite.'
    example:
      app: DI programėlė
      turns:
        - me: Vonios plytelės, 12 kv. m. Darbas 960 €, 4 dienos. Plyteles perka klientas. Pradžia kovo 3 d. Parašyk trumpą ir aiškų kainos pasiūlymą klientui.
        - ai: |
            Kainos pasiūlymas – vonios plytelių klijavimas

            - Darbų plotas: 12 kv. m.
            - Darbų kaina: 960 €.
            - Darbų trukmė: 4 dienos.
            - Plyteles perka klientas.
            - Darbų pradžia: kovo 3 d.

            **Darbui suteikiu 2 metų garantiją.**

            Lauksiu jūsų patvirtinimo!
  - title: Pabandykite tą patį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Gavę „ChatGPT“ atsakymą, palyginkite jį su užrašais: ar DI ko nors nepridėjo?
    prompt: |
      Vonios plytelės, 12 kv. m. Darbas 960 €, 4 dienos. Plyteles perka klientas. Pradžia kovo 3 d.
      Parašyk trumpą ir aiškų kainos pasiūlymą klientui.
    there: Ten palaikykite pirštą ant laukelio, spauskite **Įklijuoti**, tada rodyklę.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pirštas laikomas ant teksto laukelio. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
    tip: 'Meniu neatsirado? Paspauskite laukelį vieną kartą, tada vėl palaikykite pirštą.'
  - title: Pabandykite tą patį
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Gavę „ChatGPT“ atsakymą, palyginkite jį su užrašais: ar DI ko nors nepridėjo?
    prompt: |
      Vonios plytelės, 12 kv. m. Darbas 960 €, 4 dienos. Plyteles perka klientas. Pradžia kovo 3 d.
      Parašyk trumpą ir aiškų kainos pasiūlymą klientui.
    there: Ten spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – ⌘ Cmd), paspauskite V, tada – rodyklę.
    image:
      src: media/shared/chatgpt/paste-computer.svg
      alt: '„ChatGPT“ kompiuteryje, adreso eilutėje – chatgpt.com. Pelės žymeklis – teksto laukelyje, apačioje klaviatūroje apibrėžti klavišai Ctrl ir V.'
      marked: [Ctrl, V]
    tip: 'Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir, laikydami nuspaustą Ctrl („Mac“ – ⌘ Cmd), paspauskite V.'
  - title: Dabar – jūsų pasiūlymas
    kind: do
    text: |
      Tame pačiame pokalbyje, laukelyje (1), parašykite užrašus: koks darbas, kokio dydžio, kada ir už kiek. Pridėkite: „Parašyk trumpą ir aiškų kainos pasiūlymą klientui.“ Spauskite rodyklę (2).

      Skaičius palyginkite su užrašais. Po atsakymu spauskite du lapelius ir įklijuokite tekstą laiške klientui.
    image:
      src: media/shared/chatgpt/shorter-devices.svg
      alt: '„ChatGPT“ telefone ir kompiuteryje, viršuje – chatgpt.com. Abiejuose po atsakymu 1 žymi laukelyje įrašytą, dar neišsiųstą prašymą, 2 – apvalų mygtuką su rodykle.'
      marked: [rodyklę]
    tip: Rašysite ir sąskaitą? Kas joje privaloma, pasakys buhalteris arba Valstybinė mokesčių inspekcija (VMI), telefonas +370 5 260 5060.
---
Kainą skaičiuojate jūs. DI iš jūsų užrašų padaro tvarkingą tekstą.

Kiekvieną skaičių patikrinkite: DI gali suklysti arba pridėti to, ko nežadėjote.
