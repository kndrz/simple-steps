---
# Facts checked 2026-12-14 (not learner text):
# - Do not publish or send your personal code, also not in photos of documents: VDAI guidelines for data
#   subjects (vdai.lrv.lt, "SolPriPa Asmens duomenų apsaugos gairės duomenų subjektams", 2019-10-16).
# - Never disclose payment login data, PIN or card codes: https://www.lb.lt/lt/kaip-atpazinti-sukcius (2025-12-11).
# - Where to report a scam in Lithuania: police, epolicija.lt or 112
#   (https://policija.lrv.lt/lt/naujienos/pranesk-apie-sukciavima/, 2026-04-23); attempts: NKSC form
#   https://www.nksc.lt/pranesti.html or short number 1843 (https://www.nksc.lt/kontaktai.html).
# - "On mobile web, you can also attach photos before signing in"
#   (https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq, read 2026-12-15). The app and
#   a computer may ask to log in; the photo is on the phone, so a computer reader does the lesson there from
#   its start, step 1 ticked on the phone too (end of step 1, in sight on step 2).
# - chatgpt.com in a phone's browser, signed out, from the EU, read live 2026-12-19 (clarity round 2):
#   a cookie window first, „Naudojame slapukus“, keys "Atmesti nebūtinus" / "Priimti visus" (step 2,
#   rule first-visit). The + next to the text field opens a menu of three rows: "Kamera", "Nuotraukos",
#   "Failai" (no paper clip; "Pridėti nuotraukų" with a paper clip is the computer's menu). "Nuotraukos"
#   attached a photo without an account.
# - Steps 2 to 4 are drawings of ChatGPT in a phone's browser (public/media/shared/chatgpt/phone-*.svg),
#   the others wordless drawings (public/media/shared/ai/); real pictures are an option: capture/manual/06-letter-photo.md.
id: 06-letter-photo
status: published
order: 6
group: life
reviewed: 2026-12-19
title: Laiško nuotrauka – paklauskite DI
summary: Nufotografuokite laišką ar sąskaitą ir paprašykite DI paprastais žodžiais paaiškinti, ko iš jūsų norima.
minutes: 15
recipe: how-to
level: advanced
ai-stage: ask
teaches: [ai-photo, ai-explain]
uses: [take-photo, ask-ai]
short:
  - Ryškiai nufotografuokite laišką.
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Langas apie slapukus? Paspauskite **Atmesti nebūtinus**. Tada paspauskite pliuso ženklą ir pridėkite nuotrauką. Skaitote kompiuteryje, o nuotrauka telefone? Šią pamoką atsidarykite telefone.
  - 'Paklauskite: „Paaiškink paprastais žodžiais. Ką turiu padaryti ir iki kada?“'
  - Klauskite tol, kol bus aišku. DI nuo klausimų nepavargsta.
  - Datas ir sumas pasitikrinkite pačiame lape. DI gali neteisingai perskaityti skaičių.
open: https://chatgpt.com
explain:
  image: media/shared/explain/plain-words.svg
  alt: Prie langelio žmogus paduoda ilgą laišką. Pagalbininkas grąžina trumpą geltoną raštelį su trimis aiškiomis eilutėmis.
  lines:
    - Tai tarsi paduoti laišką žmogui prie langelio, kuris oficialius raštus skaito kasdien.
    - 'Atgal gaunate paprastais žodžiais: ko iš jūsų nori, kiek ir iki kada.'
    - Jis skaito greitai ir gali supainioti skaičių. Galioja tai, kas parašyta pačiame lape.
steps:
  - title: Nufotografuokite laišką
    kind: do
    away: true
    text: |
      Padėkite lapą šviesioje vietoje. Telefoną laikykite tiesiai virš lapo.

      Fotografuokite tik reikalingas eilutes – be savo vardo, adreso ir asmens kodo. Neryšku? Fotografuokite dar kartą.

      Kompiuteryje? Toliau – telefone: atsidarykite ten „{{site.name}}“ taip pat, kaip čia, ir šią pamoką nuo pradžios.
    image:
      src: media/shared/ai/photo-document.svg
      alt: Telefonas laikomas tiesiai virš lapo, gulinčio ant stalo. Jo ekrane – lapo tekstas. Saulė rodo, kad vieta šviesi.
    tip: 'Savo vietą telefone rasite taip: atsidarykite šią svetainę taip pat, kaip čia. Paspauskite **Pamokos** ir atverkite šią pamoką.'
  - title: Pridėkite nuotrauką prie klausimo
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Paspauskite **Atidaryti chatgpt.com**. Langas apie slapukus? Paspauskite **Atmesti nebūtinus**.

      Paspauskite pliusą (**+**) (1), tada **Nuotraukos** (2). „iPhone“ telefone – **Nuotraukų biblioteka** (3). Pasirinkite ką tik padarytą nuotrauką.

      Kompiuteryje? Telefone atsidarykite šią svetainę ir šią pamoką nuo pradžios.
    image:
      src: media/shared/chatgpt/phone-plus.svg
      alt: 'Du telefonai su „ChatGPT“. Kairėje „Android“: 1 – pliusas, 2 – antroji meniu eilutė su paveikslėliu. Dešinėje „iPhone“: 1 – jo pliusas, 3 – pirmoji jo meniu eilutė su paveikslėliu.'
      marked: [+, Nuotraukos, Nuotraukų biblioteka]
    tip: |
      Telefono naršyklėje nuotrauką galima pridėti ir be paskyros. Nuotraukos dar nepadarėte? Vietoj **Nuotraukos** paspauskite **Kamera** („iPhone“ – **Fotografuoti**), nufotografuokite ir patvirtinkite: ✓ („iPhone“ – **Naudoti nuotrauką**).

      Slaptažodžių ir kortelės PIN kodų DI siųsti nereikia.
  - title: Paklauskite, ko iš jūsų norima
    kind: do
    text: |
      Teksto laukelyje parašykite klausimą (1):

      **Paaiškink paprastais žodžiais. Ką turiu padaryti ir iki kada?**

      Paspauskite mygtuką su rodykle (2) ir palaukite atsakymo.
    image:
      src: media/shared/chatgpt/phone-photo-question.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje padidinta: nuotrauka teksto laukelyje, po ja klausimas (1) ir apvalus siuntimo mygtukas su rodykle (2).'
  - title: Klauskite, kol bus aišku
    kind: do
    text: |
      Ko nors nesupratote? Klauskite toliau. Pavyzdžiui:

      - Ką reiškia žodis „delspinigiai“?
      - Kas bus, jei nieko nedarysiu?
      - Kam turiu skambinti?
    image:
      src: media/shared/chatgpt/phone-ask-more.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com: jūsų nuotrauka ir klausimas, atsakymas, o apačioje – tuščias teksto laukelis. Dešinėje laukelis padidintas ir apibrėžtas.'
  - title: Pasitikrinkite datas ir sumas
    kind: do
    text: |
      DI gali neteisingai perskaityti skaičių. Datą, sumą ir sąskaitą, į kurią reikia mokėti, palyginkite su pačiu lapu.

      Abejojate? Paskambinkite įstaigai.
    image:
      src: media/shared/ai/check-source.svg
      alt: Kairėje – DI atsakymas su paryškinta eilute. Dešinėje – laiškas, kuriame ta pati eilutė surasta per didinamąjį stiklą.
---
Tinka bet koks spausdintas laiškas: sąskaita, įstaigos pranešimas, draudimo bendrovės laiškas.

Paveikslėliuose – „ChatGPT“ telefono naršyklėje, nupieštas be užrašų. Kitų DI programėlių mygtukai tie patys ir beveik tose pačiose vietose.

DI paaiškina, kas parašyta. Ką daryti – sprendžiate jūs.
