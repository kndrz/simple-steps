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
#   a computer may ask to log in; the photo is on the phone, so a computer reader does steps 3 to 6 there
#   (end of step 2, in sight on step 3).
# - chatgpt.com in a phone's browser, signed out, from the EU, read live 2026-12-19 (clarity round 2):
#   a cookie window first, „Naudojame slapukus“, keys "Atmesti nebūtinus" / "Priimti visus" (step 3,
#   rule first-visit). The + next to the text field opens a menu of three rows: "Kamera", "Nuotraukos",
#   "Failai" (no paper clip; "Pridėti nuotraukų" with a paper clip is the computer's menu). "Nuotraukos"
#   attached a photo without an account.
# - Steps 3 to 5 are drawings of ChatGPT in a phone's browser (public/media/shared/chatgpt/phone-*.svg),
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
  - Uždenkite vardą, adresą, asmens kodą ir sąskaitų, sutarčių ar bylų numerius. Tada ryškiai nufotografuokite laišką.
  - 'Nusiųskite nuotrauką DI ir paklauskite: „Paaiškink paprastais žodžiais. Ką turiu padaryti ir iki kada?“'
  - Klauskite tol, kol bus aišku. DI nuo klausimų nepavargsta.
  - Datas ir sumas pasitikrinkite pačiame lape. DI gali neteisingai perskaityti skaičių.
explain:
  image: media/shared/explain/plain-words.svg
  alt: Prie langelio žmogus paduoda ilgą laišką, kurio viena eilutė uždengta mėlynai. Pagalbininkas grąžina trumpą geltoną raštelį su trimis aiškiomis eilutėmis.
  lines:
    - Tai tarsi paduoti laišką žmogui prie langelio, kuris oficialius raštus skaito kasdien.
    - 'Atgal gaunate paprastais žodžiais: ko iš jūsų nori, kiek ir iki kada.'
    - Kas jūs, jam žinoti nereikia, todėl vardą ir numerius pirma uždengiate.
    - Jis skaito greitai ir gali supainioti skaičių. Galioja tai, kas parašyta pačiame lape.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 6 tip: 'where to report a scam in Lithuania: the police, 112, the cyber security centre''s 1843'
steps:
  - title: Uždenkite asmens duomenis
    kind: do
    covers: true
    away: none
    text: |
      Prieš fotografuodami uždenkite vardą, adresą, asmens kodą ir visus sąskaitų, kortelių, sutarčių ar bylų numerius. Užtenka popieriaus lapelių.

      Pirmas kartas? Užrašykite šį išgalvotą laišką ant lapo ir naudokite jį: „Sąskaita už vandenį. Mokėti 23,40 €. Iki balandžio 15 d.“
    image:
      src: media/shared/ai/cover-data.svg
      alt: Laiškas, kuriame dvi eilutės uždengtos tamsiomis juostelėmis.
    tip: 'Praktikai tinka ir reklaminis laiškas ar skrajutė iš pašto dėžutės: juose nėra nieko apie jus. Asmens kodo ir kortelės numerio nesiųskite niekam, ko nepažįstate, – nei žmogui, nei programai.'
  - title: Nufotografuokite laišką
    kind: do
    away: true
    text: |
      Padėkite lapą ant stalo, šviesioje vietoje. Telefoną laikykite tiesiai virš lapo.

      Į nuotrauką turi tilpti visas lapas, o raidės turi būti ryškios. Neryšku? Fotografuokite dar kartą.

      Skaitote kompiuteryje? Toliau – telefone: atsidarykite ten šią svetainę, šią pamoką ir 3 žingsnį.
    image:
      src: media/shared/ai/photo-document.svg
      alt: Telefonas laikomas tiesiai virš lapo, gulinčio ant stalo. Jo ekrane telpa visas lapas. Saulė rodo, kad vieta šviesi.
    tip: 'Nuotrauka yra telefone, todėl kitus žingsnius darykite ten. Savo vietą telefone rasite taip: atsidarykite šią svetainę taip pat, kaip čia. Paspauskite **Pamokos**, atverkite šią pamoką ir eikite į 3 žingsnį.'
  - title: Pridėkite nuotrauką prie klausimo
    kind: do
    shares: document
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Paspauskite **Atidaryti chatgpt.com**. Langas apie slapukus? Paspauskite **Atmesti nebūtinus**.

      Šalia teksto laukelio paspauskite pliuso ženklą (**+**) (1), tada **Nuotraukos** (2). Pasirinkite ką tik padarytą nuotrauką.

      Kompiuteryje? Telefone atsidarykite šią svetainę, šią pamoką ir 3 žingsnį.
    image:
      src: media/shared/chatgpt/phone-plus.svg
      alt: 'Telefonas, jo naršyklėje – „ChatGPT“, viršuje – chatgpt.com. Dešinėje padidinta ekrano apačia: 1 – pliuso ženklas prie teksto laukelio, 2 – antroji meniu eilutė su paveikslėliu.'
      marked: [+, Nuotraukos]
    tip: |
      Telefono naršyklėje nuotrauką galima pridėti ir be paskyros. Nuotraukos dar nepadarėte? Vietoj **Nuotraukos** paspauskite **Kamera**.

      Galite atidaryti ir savo DI programėlę, kaip [pirmojo klausimo pamokoje](lesson:05-first-ai-question). „ChatGPT“ programėlė gali paprašyti prisijungti. Tam reikia [el. pašto adreso](lesson:01-email).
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
    tip: DI nuo klausimų nepavargsta. Klauskite tiek kartų, kiek reikia.
  - title: Pasitikrinkite datas ir sumas
    kind: do
    text: |
      DI gali neteisingai perskaityti skaičių. Datą, sumą ir banko sąskaitą, į kurią reikia mokėti, visada palyginkite su pačiu lapu.

      Abejojate? Paskambinkite įstaigai numeriu iš jos oficialios svetainės, ne iš laiško.
    image:
      src: media/shared/ai/check-source.svg
      alt: Kairėje – DI atsakymas su paryškinta eilute. Dešinėje – laiškas, kuriame ta pati eilutė surasta per didinamąjį stiklą.
    tip: Laiškas ragina skubiai mokėti arba prašo kodų? Tai gali būti sukčiai. Praneškite policijai ([epolicija.lt](https://www.epolicija.lt) arba 112) arba Nacionaliniam kibernetinio saugumo centrui trumpuoju numeriu 1843.
---
Pirmiausia pasipraktikuokite su išgalvotu 1 žingsnio laišku. Paskui tinka bet koks spausdintas laiškas, uždengus jūsų duomenis: sąskaita, įstaigos pranešimas, draudimo bendrovės laiškas.

Paveikslėliuose – „ChatGPT“ telefono naršyklėje, nupieštas be užrašų. Kitų DI programėlių mygtukai tie patys ir beveik tose pačiose vietose.

DI paaiškina, kas parašyta. Ką daryti – sprendžiate jūs.
