---
# Facts checked 2026-12-14 (not learner text):
# - "On mobile web, you can also attach photos before signing in"
#   (https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq, read 2026-12-15). The app and
#   a computer may ask to log in.
# - chatgpt.com in a phone's browser, signed out, from the EU, read live 2026-12-19 (clarity round 2):
#   a cookie window first, „Naudojame slapukus“, keys "Atmesti nebūtinus" / "Priimti visus" (the Open key names it).
# - Read live again 2026-12-24 (Chromium set up as a phone, 360 x 640, not a real phone): the + („Pridėti failus
#   ir dar daugiau“) opens three rows, „Kamera“, „Nuotraukos“, „Failai“; a photo attached without an account. The
#   page still says „Prisijunkite, kad … galėtumėte … įkelti failus“: hence „paskyros nereikia“ in step 2.
#   Without an account only a few pictures a day pass (step 2 tip).
# - The iPhone's own chooser: „Nuotraukų biblioteka“, „Fotografuoti“ (iOS 26, applelocalization.com, read
#   2026-12-20 for lesson 08); its confirm key „Naudoti nuotrauką“, on Android a tick.
# - Asked live 2026-12-24 on chatgpt.com, signed out, in Lithuanian, at 360 x 640: a made-up notice (step 1's
#   letter, drawn as a printed sheet, sender „UAB „Pavyzdinės paslaugos““, sent as a photo) with „Paaiškink
#   paprastais žodžiais. Ką turiu padaryti ir iki kada?“, then „Kas yra delspinigiai?“ in the same chat. Step 1
#   shows both answers, shortened: the first cut after its point 3, the second without its middle (the debt and
#   the rate again) and its last line. ChatGPT answered with „tu“: kept. Read off the page's screenshots (the
#   script's text capture missed the new page layout); 0,02 % of 18,40 € for 10 days = 0,04 €, right.
# - 2026-12-24, rewritten (See, Do, Your own, Test). A do step cannot carry an example, so the „delspinigiai“
#   turn of step 3 is shown in step 1 (as lesson 05 does). Step 2 is lesson 12's photo Do block: the photo is
#   taken first (lesson 24), then **+** and **Nuotraukos**.
# - 2026-12-28, after a walk as a newcomer: step 1's answers say „jūs“ (ChatGPT wrote „tu“; the site addresses the
#   learner formally everywhere, example answers included; nothing else in them changed). Step 2 and the short
#   version name what stays out of the photo: the personal code, the bank account number, the signature. Line 3 of
#   step 2 is lesson 40's (paste the question, **+**, **Nuotraukos**, the photo, the arrow): under 90 characters.
#   help.openai.com could not be read again, so the button names stay as read live on 2026-12-24.
# Pictures: drawings of ChatGPT in a phone's browser (public/media/shared/chatgpt/), shared by every language.
id: 06-letter-photo
status: published
order: 6
group: life
reviewed: 2026-12-24
title: Nufotografuokite laišką ir paklauskite DI
summary: Neaiškus laiškas ar sąskaita? Nufotografuokite ir paklauskite DI, ką daryti ir iki kada.
minutes: 5
recipe: how-to
level: advanced
ai-stage: ask
teaches: [ai-photo, ai-explain]
platforms: [android, iphone]
uses: [take-photo, ask-ai]
short:
  - Nufotografuokite tik neaiškią lapo dalį – be asmens kodo, banko sąskaitos numerio ir parašo.
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Ten paspauskite **+**, **Nuotraukos** („iPhone“ – **Nuotraukų biblioteka**) ir pasirinkite nuotrauką.
  - 'Paklauskite: „Paaiškink paprastais žodžiais. Ką turiu padaryti ir iki kada?“'
  - Nesuprantate žodžio? Paklauskite tame pačiame pokalbyje.
  - Datą ir sumą palyginkite su lapu. DI gali suklysti.
open: https://chatgpt.com
explain:
  image: media/shared/explain/plain-words.svg
  alt: Prie langelio žmogus paduoda ilgą laišką. Pagalbininkas grąžina trumpą geltoną raštelį su trimis aiškiomis eilutėmis.
  lines:
    - Tai tarsi paduoti laišką langelyje dirbančiam žmogui, kuris kasdien skaito oficialius raštus.
    - Jis paprastais žodžiais paaiškina, ko iš jūsų norima, kiek ir iki kada.
    - Jis skaito greitai ir gali supainioti skaičių. Galioja tai, kas parašyta pačiame lape.
steps:
  - title: 'Pažiūrėkite: laiškas ir paaiškinimas'
    kind: read
    text: Štai ką DI atsakė, gavęs laiško nuotrauką. Nesuprantate žodžio? Paklauskite tame pačiame pokalbyje.
    example:
      app: ChatGPT
      got:
        from: Laiškas
        text: Informuojame, kad už lapkričio mėn. paslaugas susidarė 18,40 Eur įsiskolinimas. Prašome jį padengti iki 2027 m. sausio 15 d. Nesumokėjus laiku, skaičiuojami 0,02 proc. delspinigiai už kiekvieną dieną.
      turns:
        - me: Paaiškink paprastais žodžiais. Ką turiu padaryti ir iki kada?
        - ai: |
            Paprastai tariant, šiame pranešime jums pranešama, kad turite **18,40 € skolą** už lapkričio mėnesio paslaugas.

            Ką reikia padaryti:

            1. **Sumokėti 18,40 €.**
            2. Sumokėti reikia **iki 2027 m. sausio 15 d. (imtinai)**.
            3. Jei iki šios datos nesumokėsite, už kiekvieną uždelstą dieną bus skaičiuojami **0,02 % delspinigiai**.
        - me: Kas yra delspinigiai?
        - ai: |
            **Delspinigiai – tai papildomi pinigai, kuriuos turite sumokėti, jei pavėluojate apmokėti skolą.**

            Pavyzdžiui, jei pavėluotumėte 10 dienų, delspinigiai būtų apie **0,04 €**.
  - title: Parodykite „ChatGPT“ savo lapą
    kind: do
    only: [android]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Nufotografuokite tik neaiškią dalį, be asmens kodo, banko duomenų ir parašo.
    prompt: Paaiškink paprastais žodžiais. Ką turiu padaryti ir iki kada?
    there: Ten įklijuokite klausimą, spauskite **+** (1), **Nuotraukos** (2), nuotrauką ir rodyklę.
    image:
      src: media/shared/chatgpt/phone-plus-android.svg
      alt: '„ChatGPT“ „Android“ telefone, viršuje – chatgpt.com. Dešinėje padidinta: 1 – pliusas teksto laukelio kairėje, 2 – virš jo atsidariusio meniu antroji eilutė su paveikslėliu.'
      marked: [+, Nuotraukos]
    tip: „ChatGPT“ praneša, kad pasiekėte ribą? Tęskite rytoj arba prisijunkite. Dar nenufotografavote? Vietoj eilutės **Nuotraukos** paspauskite **Kamera**.
  - title: Parodykite „ChatGPT“ savo lapą
    kind: do
    only: [iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Nufotografuokite tik neaiškią dalį, be asmens kodo, banko duomenų ir parašo.
    prompt: Paaiškink paprastais žodžiais. Ką turiu padaryti ir iki kada?
    there: Ten įklijuokite klausimą, spauskite **+** (1), **Nuotraukų biblioteka** (2), nuotrauką ir rodyklę.
    image:
      src: media/shared/chatgpt/phone-plus-iphone.svg
      alt: '„ChatGPT“ „iPhone“ telefone, apačioje – chatgpt.com. Dešinėje padidinta: 1 – pliusas teksto laukelio kairėje, 2 – virš jo atsidariusio meniu pirmoji eilutė su paveikslėliu.'
      marked: [+, Nuotraukų biblioteka]
    tip: „ChatGPT“ praneša, kad pasiekėte ribą? Tęskite rytoj arba prisijunkite. Dar nenufotografavote? Vietoj eilutės **Nuotraukų biblioteka** paspauskite **Fotografuoti**.
  - title: Paklauskite apie neaiškų žodį
    kind: do
    text: |
      Tame pačiame pokalbyje paklauskite apie neaiškų žodį. Pavyzdžiui: **Kas yra delspinigiai?**
    image:
      src: media/shared/chatgpt/phone-ask-more.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com: jūsų nuotrauka ir klausimas, atsakymas, o apačioje – tuščias teksto laukelis. Dešinėje laukelis padidintas ir apibrėžtas.'
    tip: Lapo iš naujo siųsti nereikia – DI prisimena pokalbį. Atsakymas per sudėtingas? Parašykite „Paaiškink paprasčiau“.
    warning: Datą ir sumą palyginkite su lapu. DI gali suklysti.
---
Tinka bet koks spausdintas lapas: sąskaita, įstaigos pranešimas, instrukcija.

DI paaiškina, kas parašyta. Ką daryti – sprendžiate jūs.
